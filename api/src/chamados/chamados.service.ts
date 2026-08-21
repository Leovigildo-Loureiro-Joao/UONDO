import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { AbrtChamadoDto, ChamadoCliente } from './dto';
import { ClientesService } from 'src/clientes/clientes.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PerfilService } from 'src/perfil/perfil.service';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';
import { ProvisoryAcessDto } from './dto/provisoryAcess.dto';
import { ChamadosPersistence } from './chamados.persistence';
import { ChamadosSecurity } from './chamados.security';
import { ChamadoFormatterDto } from './chamados.formatter.dto';

@Injectable()
export class ChamadosService {

    constructor(
        private clientesService:ClientesService,
        private perfilService:PerfilService,
        private persistence:ChamadosPersistence,
        private formatterDto:ChamadoFormatterDto,
        private security:ChamadosSecurity,
        private papeisUsuarioService:PapeisUsuarioService,

    ) {}

    public async getChamadoClienteView(req) {
        try {
            const chamado= await this.verifyClientCallProvisoryAuth(req)
            if (!chamado) {
                throw new NotFoundException("Call dont exists")
            }
            return await this.formatterDto.formattedChamadoCliente(chamado)
        } catch (error) {
            throw new BadRequestException(error)
        }
    }

    public async abrirChamado(dto:AbrtChamadoDto){
        try {
            await this.verificarCategoriaProblemaUser(dto)
            
            const chamado = await this.persistence.create(dto)  

            const token=await this.security.gerarTokenProvisorio({email:dto.email,subCod:chamado.codigo!})
            const body={
                "acessToken":token,
                "codigo":chamado.codigo
            }
            return body
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                throw new BadRequestException("Error in field from "+error.meta?.model)    
            }
            throw new BadRequestException(error)
        }
        
    }

    public async getAllChamados():Promise<ChamadoCliente[]>{

        const chamadoList= await this.persistence.findAll()
        const results:ChamadoCliente[]=[] 
        for (const res of chamadoList) {
              results.push(await this.formatterDto.formattedChamadoCliente(res))
        }

       return results
    }

    public async authenticChamado(dto:ProvisoryAcessDto){
        const token=await this.security.gerarTokenProvisorio({email:dto.email,subCod:dto.codigo!})
        const body={
            "acessToken":token,
            "codigo":dto.codigo
        }
        return body
    }

    public async getByIdChamado(id:string):Promise<ChamadoCliente>{
        const chamado= await this.persistence.findById(id);
        const result= await this.formatterDto.formattedChamadoCliente(chamado);
       return result
    }

    /*
    ******************************************************************* 
     Auxiliary methods
    ********************************************************************
    */

    public async verificarCategoriaProblemaUser(dto:AbrtChamadoDto){
        if (dto.categoriaProblema=="cliente") {
            await this.clientesService.processClientLeadId(dto)    
        }else{
            await this.verifyInternProblemUser(dto.email,dto.categoriaProblema)
        }
    }

    public async verifyInternProblemUser(email:string,categoriaProblema:string){
        const perfil=await this.perfilService.findByEmail(email);
        const paper=await this.papeisUsuarioService.findByCodigo(perfil.papelId)
        if (paper.codigo!=categoriaProblema) {
            throw new BadRequestException("The categoriaProblema is incorret because perfil have different of categoriaProblema")    
        }
    }
    
    public async verifyClientCallProvisoryAuth(req) {
        const acess:string=req.params.codigo.includes("#")?"":"#"
        acess.concat(req.params.codigo)
        const auth=await this.security.verifyToken(req.headers.authorization)
       
        if(auth.sub!=acess)
            throw new ForbiddenException("token error")

        return await this.persistence.findByCodigo(acess) 
    }

}
