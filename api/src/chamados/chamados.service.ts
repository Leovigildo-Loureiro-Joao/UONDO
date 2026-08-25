import { BadRequestException, ForbiddenException, Injectable, NotFoundException, Body } from '@nestjs/common';
import { AbrirChamadoDto, ChamadoTech, ChamadoTechAll, ProvisoryAcessDto, ProvisoryAcessViewDto } from './dto';
import { ClientesService } from 'src/clientes/clientes.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';
import { ChamadosRepository } from './chamados.repository';
import { ChamadosSecurity } from './chamados.security';
import { ChamadoMapper } from './chamados.mapper';
import { PerfilRepository } from 'src/perfil/perfil.repository';
import { ClientesRepository } from 'src/clientes/clientes.repository';
import { PapeisUsuarioRepository } from 'src/papeis_usuario/papeis_usuario,repository';


@Injectable()
export class ChamadosService {

    constructor(
        private clienteRepository:ClientesRepository,
        private perfilRepository:PerfilRepository,
        private repository:ChamadosRepository,
        private mapper:ChamadoMapper,
        private security:ChamadosSecurity,
        private papeisUsuarioRepository:PapeisUsuarioRepository,

    ) {}

    public async getChamadoClienteView(req) {
        try {
            if(!req.body.id||!req.body.codigo){
                throw new BadRequestException("Send in body the code and email")
            }else{
                const chamado= await this.verifyClientCallProvisoryAuth(req)
                if (!chamado) {
                    throw new NotFoundException("Call dont exists")
                }
                console.log(chamado)
                return await this.mapper.formattedChamadoCliente(chamado)
            }
            
        } catch (error) {
            throw new BadRequestException(error)
        }
    }

    public async abrirChamado(dto:AbrirChamadoDto){
        try {
            await this.verificarCategoriaProblemaUser(dto)
            const chamado = await this.repository.create(dto)  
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

    public async getAllChamados():Promise<ChamadoTech[]>{

        const chamadoList= await this.repository.findAll()
        const results:ChamadoTech[]=[] 
        for (const res of chamadoList) {
              results.push(await this.mapper.formattedChamadoTech(res))
        }

       return results
    }

    public async authenticChamado(dto: ProvisoryAcessDto) {
        const chamado = await this.repository.findByCodigo(dto.codigo);
        const cliente = await this.clienteRepository.findByEmail(dto.email);
        if (!cliente || chamado.clienteId !== cliente.id) {
            throw new ForbiddenException("Credenciais inválidas");
        }
        const token=await this.security.gerarTokenProvisorio({ email: dto.email, subCod: chamado.codigo! });
        const body={
                "acessToken":token
            }

        return body
    }

    public async getByIdChamado(id:string):Promise<ChamadoTechAll>{
        const chamado= await this.repository.findByIdRelationAll(id);
        const result= await this.mapper.formattedChamadoTechAll(chamado);
       return result
    }

    /*
    ******************************************************************* 
     Auxiliary methods
    ********************************************************************
    */

    private async verificarCategoriaProblemaUser(dto:AbrirChamadoDto){
        if (dto.categoriaProblema=="cliente") {
            await this.clienteRepository.processClientLeadId(dto)    
        }else{
            await this.verifyInternProblemUser(dto.email,dto.categoriaProblema)
        }
    }

    private async verifyInternProblemUser(email:string,categoriaProblema:string){
        const perfil=await this.perfilRepository.findByEmail(email);
        const paper=await this.papeisUsuarioRepository.findByCodigo(perfil.papelId)
        if (paper.codigo!=categoriaProblema) {
            throw new BadRequestException("The categoriaProblema is incorret because perfil have different of categoriaProblema")    
        }
    }
    
    private async verifyClientCallProvisoryAuth(req) {
        const acess:ProvisoryAcessViewDto=req.body
        const auth=await this.security.verifyToken(req.headers.authorization)
       
        if(auth.sub!=acess.codigo)
            throw new ForbiddenException("token error")

        return await this.repository.findByProvisory(acess) 
    }

}
