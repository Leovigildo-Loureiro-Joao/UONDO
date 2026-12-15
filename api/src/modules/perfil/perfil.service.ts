import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';

import { PerfilRepository } from './perfil.repository';
import { SeccaoSecurity } from 'src/modules/seccao/seccao.security';
import { AuditLogsEnum } from 'src/modules/audit_logs/audit_logs.enum';
import { AuditLogsService } from 'src/modules/audit_logs/audit_logs.service';
import { JsonWebTokenError } from '@nestjs/jwt';
import { EditPassword, EditPerfilBussinessDto, EditPerfilClientDto } from './dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import * as argon from 'argon2';
import { SeccaoRepository } from '../seccao/seccao.repository';
import { PerfilMapper } from './perfil.mapper';


@Injectable()
export class PerfilService {

    constructor(
        private repository:PerfilRepository,
        private seccaoSecurity:SeccaoSecurity,
        private mapper:PerfilMapper,
        private sessaRepo:SeccaoRepository,
        private auditRepo:AuditLogsService,
    ) {
         
    }

    public async verifyAccountDontExistsByEmail(email:string){
        const user= await this.repository.findByEmail(email)
        return !user 
    }

    public async getPessoalData(token: string) {
        const secret= await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"!})
        const user=await this.repository.confidential(secret.email)
        return {
            ...user,
            papel:user.papel.codigo
        }
    }

    // Especialidades de um perfil para o modal de edição (só admin).
    public async getEspecialidades(perfilId: string, token: string) {
        await this.verifyTokenWhetherPermission({ token, tipo: 'bussiness' })
        return this.repository.getEspecialidades(perfilId)
    }

    // Sugestão de técnicos para a triagem (passo 5 do matching).
    // Pontos: +2 cobre o serviço, +1 cobre a categoria; sem ligações =
    // generalista (0 pts, incluído). Desempate: carga atual (em curso /
    // capacidade). Nunca bloqueia — só ordena e explica (motivo).
    public async sugerirTecnicos(tipoServico: string | undefined, categoria: string | undefined, token: string) {
        // Triagem é do operador: basta sessão interna válida (não system).
        const secret = await this.seccaoSecurity.verifyAsync({ token, key: 'JWT_SECRET'! })
        const me = await this.repository.confidential(secret.email)
        if (me.papel.codigo !== 'administrador' && me.papel.codigo !== 'operador') {
            throw new UnauthorizedException("Dont have permission.'Only team'")
        }
        const tecnicos = await this.repository.findTecnicosComEspecialidades()
        const emCursoRows = await this.repository.contarEmCurso(tecnicos.map((t) => t.id))
        const emCurso = new Map(emCursoRows.map((r) => [r.tecnicoResponsavelId as string, r._count._all]))

        const ranked = tecnicos.map((t) => {
            const servs = t.servicos.map((s) => s.tipoServico)
            const cats = t.categorias.map((c) => c.categoriaProblema)
            const matchServ = tipoServico ? servs.find((s) => s.codigo === tipoServico) : undefined
            const matchCat = categoria ? cats.find((c) => c.codigo === categoria) : undefined
            // Sem ligações = generalista (0 pts, incluído para não travar)
            const pontos = (matchServ ? 2 : 0) + (matchCat ? 1 : 0)
            const curso = emCurso.get(t.id) ?? 0
            const cap = t.capacidadeMax || 5
            const lotado = curso >= cap
            const motivo = matchServ
                ? `especialista em ${matchServ.nome} · ${curso}/${cap} em curso${lotado ? ' (lotado)' : ''}`
                : matchCat
                    ? `cobre ${matchCat.nome} · ${curso}/${cap} em curso${lotado ? ' (lotado)' : ''}`
                    : `generalista · ${curso}/${cap} em curso${lotado ? ' (lotado)' : ''}`
            return { id: t.id, nome: t.nome, pontos, emCurso: curso, capacidadeMax: cap, lotado, motivo, sugerido: pontos > 0 }
        })

        ranked.sort((a, b) => b.pontos - a.pontos || (a.emCurso / a.capacidadeMax) - (b.emCurso / b.capacidadeMax))
        return ranked
    }

    public async getUsersSystemData(token: string,page=1,limit=20) {
        const secret= await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"!})
        const user=await this.repository.confidential(secret.email)
        if (user.papel.codigo!="administrador") {
            throw new UnauthorizedException("Dont have permission.'Only Administrator'")
        }
        const users =await this.repository.findAllUsers(page,limit);
        const seccoes=await this.sessaRepo.findAll()

        return users.items.map((userB)=>{
            const last=seccoes.filter((se)=> se.perfilId==userB.id)
            
            const data =last.length<=0?null:last[last.length-1].createdAt
            return {
                "id":userB.id,
                "nome":userB.nome,
                "cargo":userB.cargo,
                "email":userB.email,
                "telefone":userB.telefone,
                "ativo":userB.ativo?"ativo":"inativo",
                "papel":userB.papel.codigo,
                "criadoEm":userB.createdAt,
                "ultimoAcesso":data
            }
        })
    }

    
    public async getUsersSystemDatabyPapel(token: string,papel:string ) {
        const secret= await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"!})
        const user=await this.repository.confidential(secret.email)

        if (user.papel.codigo=="system"||papel=="system") {
            throw new UnauthorizedException("Dont have permission.'Only Administrator'")
        }
        const users =await this.repository.findByPapelRestrict(papel);
        return users.map((userB)=>{
            return {
                "id":userB.id,
                "nome":userB.nome,
                "cargo":userB.cargo,
                "email":userB.email,
                "telefone":userB.telefone,
                "papel":userB.papel.codigo,
            }
        })
    }
   
   

    public async verifyTokenWhetherPermission({token,tipo}:{token:string,tipo:string}){
        try {
            const secret= await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"!})
            const user=await this.repository.findByEmail(secret.email)
            if(tipo=="bussiness"&&user.papel.codigo!="administrador"){
                throw new UnauthorizedException("Error only admin can update data for users");
            }
            return secret
        } catch (error) {
            if (error instanceof JsonWebTokenError) {
                throw new ForbiddenException(
                    error.message
                )
            }
            throw error
        }
    }
    
    public async ChooseTypeEdit({dto,tipo}:{dto;tipo:string}) {
        if(tipo=="bussiness") {
            const perfil= await this.repository.editPerfilBussiness(dto)
            const format=this.mapper.mapperUserAcess(perfil)
            return format
        }
        else
            return await this.repository.editPerfilClient(dto)
    }

    

    public async updatePerfil({dto,token}:{dto; token: string}) {
        const user=await this.repository.findById(dto.id)
        const tipo=user.papel.codigo=="cliente"?"client":"bussiness"
        const secret =await this.verifyTokenWhetherPermission({token,tipo})

         try {
            const perfil = await this.ChooseTypeEdit({dto,tipo})

            await this.auditRepo.CreateAuditLog({secret,
                log:"Update data for account of email "+user.email+"was make with sucess",
                state:"SUCESS",
                operation:AuditLogsEnum.UPDATE_ACCOUNT
            })
            return perfil
        } catch (error) {
           await this.auditRepo.CreateAuditLog({secret,
                log:"Error for Update data for account of email "+user.email,
                state:"FAILED",
                operation:AuditLogsEnum.UPDATE_ACCOUNT
            })
             throw new ForbiddenException(
                "Credentials taken"
            )
        }
    }

    public async updatePassword(dto:EditPassword) {
        try {
            const user = await this.repository.findById(dto.id)
            const art = await argon.verify(user.hash!,dto.old_hash)
            if (!art) 
                throw new UnauthorizedException("Wrong Password")
            
            const perfil = await this.repository.editPassword(dto)    
            return perfil            
        } catch (error) {
             throw new ForbiddenException(
                "Credentials taken"
            )
        }
    }

    public async deletePerfil({id,token}:{id: string; token: string}) {
        const user=await this.repository.findById(id)
        const tipo=user.papel.codigo=="cliente"?"client":"bussiness"
        const secret =await this.verifyTokenWhetherPermission({token,tipo})

        try {
            const del=await this.repository.delete(id)
            await this.auditRepo.CreateAuditLog({secret,
                log:"Delete data account of email "+user.email!+"was make with sucess",
                state:"SUCESS",
                operation:AuditLogsEnum.REMOVE_ACCOUNT
            })
            return del
        } catch (error) {
           await this.auditRepo.CreateAuditLog({secret,
                log:"Error for Update data for account of email "+user.email,
                state:"FAILED",
                operation:AuditLogsEnum.UPDATE_ACCOUNT
            })
             throw new ForbiddenException(
                "Credentials taken"
            )
        }
    }


    
    
  
}
