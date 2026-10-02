import { BadRequestException, ForbiddenException, HttpException, Injectable, NotFoundException, Body } from '@nestjs/common';
import { AbrirChamadoDto, ChamadoTech, ChamadoTechAll, ProvisoryAcessDto, ProvisoryAcessViewDto, TriarChamadoDto, UpdateChamadoDto } from './dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { ChamadosRepository } from './chamados.repository';
import { ChamadosSecurity } from './chamados.security';
import { ChamadoMapper } from './chamados.mapper';
import { PerfilRepository } from 'src/modules/perfil/perfil.repository';
import { ClientesRepository } from 'src/modules/clientes/clientes.repository';
import { PapeisUsuarioRepository } from 'src/modules/papeis_usuario/papeis_usuario.repository';
import { SeccaoSecurity } from 'src/modules/seccao/seccao.security';


@Injectable()
export class ChamadosService {

    constructor(
        private clienteRepository:ClientesRepository,
        private perfilRepository:PerfilRepository,
        private repository:ChamadosRepository,
        private mapper:ChamadoMapper,
        private security:ChamadosSecurity,
        private seccaoSecurity:SeccaoSecurity,
        private papeisUsuarioRepository:PapeisUsuarioRepository,

    ) {}

    public async getChamadoClienteView(dto: ProvisoryAcessViewDto, authHeader: string) {
        try {
            if(!dto.id || !dto.codigo){
                throw new BadRequestException("Send in body the id and codigo")
            }
            const chamado= await this.verifyClientCallProvisoryAuth(dto, authHeader)
            if (!chamado) {
                throw new NotFoundException("Call dont exists")
            }
            return await this.mapper.formattedChamadoCliente(chamado)
        } catch (error: any) {
            if (error instanceof NotFoundException || error instanceof BadRequestException || error instanceof ForbiddenException) throw error
            throw new BadRequestException(error.message ?? error)
        }
    }



    public async triarChamadoById(id: string,dto:Omit<TriarChamadoDto,'triadoPor'>,auth:string) {
        try {
            const token=auth.replace("Bearer ","")    
            const result = await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByPapelId(result.sub,"operador")
            const triagem = await this.repository.triarChamado({
                "triadoPor":perfil.id,
                ...dto
            },id)
            return triagem;
        } catch (error) {
             // Não engolir o status real: 403/404 do fluxo (ex.: não-operador)
             // chegavam ao frontend como 400 opaco.
             if (error instanceof HttpException) throw error
             throw new BadRequestException(error instanceof Error ? error.message : error)
        }

    }

    public async abrirChamado(dto:AbrirChamadoDto){
        const lead = await this.IsLeadOrUser(dto)
        const chamado = await this.repository.create(dto)  
        if (lead) {
            const token=await this.security.gerarTokenProvisorio({email:dto.email,subCod:chamado.codigo!})
            const body={
                "acessToken":token,
                "codigo":chamado.codigo,
                "id":chamado.id,
                "solicitante":dto.nome,
                "empresa":dto.empresa,
                "tipoAtendimento":dto.preferenciaAtendimento,
                "localizacao":dto.localizacao,
                "dataEnvio":new Date()
            }    
            return body
        }
        return {
                "codigo":chamado.codigo,
                "id":chamado.id,
                "solicitante":dto.nome,
                "empresa":dto.empresa,
                "tipoAtendimento":dto.preferenciaAtendimento,
                "localizacao":dto.localizacao,
                "dataEnvio":new Date()
            }     
    }

    public async getAllChamados(page = 1, limit = 20,authHeader: string):Promise<ChamadoTech[]>{

         if (!authHeader) throw new BadRequestException('Missing Authorization')
        const token = authHeader.replace('Bearer ', '')
        const payload: any = await this.seccaoSecurity.verifyAsync({ token, key: 'JWT_SECRET' })
        const email = payload.email ?? payload.sub
        if (!email || !email.includes('@')) throw new BadRequestException('Token sem email')

        const chamadoList= await this.repository.findAll(page,limit,email)
        const results:ChamadoTech[]=[] 
        for (const res of chamadoList.items) {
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
        // Reemite novo acessToken provisório sem refresh - lead deve criar conta para acesso persistente
        const token = await this.security.gerarTokenProvisorio({ email: dto.email, subCod: dto.codigo });
        return {
            "acessToken": token,
            "codigo": dto.codigo,
        }
    }

    public async getByIdChamado(id:string):Promise<ChamadoTechAll>{
        const chamado= await this.repository.findByIdRelationAll(id);
        const result= await this.mapper.formattedChamadoTechAll(chamado);
       return result
    }

    public async listByEmail(email: string) {
        if (!email || !email.includes('@')) throw new BadRequestException('Email inválido')
        return this.repository.findByClienteEmail(email)
    }

    public async listMeus(authHeader: string) {
        if (!authHeader) throw new BadRequestException('Missing Authorization')
        const token = authHeader.replace('Bearer ', '')
        const payload: any = await this.seccaoSecurity.verifyAsync({ token, key: 'JWT_SECRET' })
        const email = payload.email ?? payload.sub
        if (!email || !email.includes('@')) throw new BadRequestException('Token sem email')
        return this.repository.findByClienteEmail(email)
    }

    public async updateChamado(id: string, dto: UpdateChamadoDto, auth: string){
        try {
            const token=auth.replace("Bearer ","")
            const result = await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByEmail(result.email)
            if(perfil.papel.codigo==="cliente")
                throw new ForbiddenException("Sem permissão")
            return await this.repository.update(id, dto)
        } catch (error: any) {
            if (error instanceof ForbiddenException || error instanceof NotFoundException) throw error
            throw new BadRequestException(error.message ?? error)
        }
    }

    public async deleteChamado(id: string, auth: string){
        try {
            const token=auth.replace("Bearer ","")
            const result = await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByEmail(result.email)
            if(perfil.papel.codigo==="cliente")
                throw new ForbiddenException("Sem permissão")
            return await this.repository.delete(id)
        } catch (error: any) {
            if (error instanceof ForbiddenException || error instanceof NotFoundException) throw error
            throw new BadRequestException(error.message ?? error)
        }
    }



    /*
    ******************************************************************* 
     Auxiliary methods
    ********************************************************************
    */

    // refresh para chamado removido - seccao agora é só para perfil autenticado
    // manter método privado caso precise reemitir token provisório já está em authenticChamado

    private async IsLeadOrUser(dto:AbrirChamadoDto){ 
        const perfil=await this.perfilRepository.findByEmailSafe(dto.email);    
        if (!perfil) {
            return await this.clienteRepository.processClientLeadId(dto)    
        }
        return true
    }
    
    private async verifyClientCallProvisoryAuth(dto: ProvisoryAcessViewDto, authHeader: string) {
        if (!authHeader) throw new BadRequestException("Missing Authorization header")
        const token = authHeader.replace("Bearer ", "")
        const auth=await this.security.verifyToken(token)
       
        if(auth.sub!=dto.codigo)
            throw new ForbiddenException("token error")

        return await this.repository.findByProvisory(dto) 
    }

}
