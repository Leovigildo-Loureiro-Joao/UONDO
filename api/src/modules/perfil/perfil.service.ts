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

    public async getUsersSystemData(token: string) {
        const secret= await this.seccaoSecurity.verifyAsync({token,key:"JWT_SECRET"!})
        const user=await this.repository.confidential(secret.email)
        if (user.papel.codigo!="administrador") {
            throw new UnauthorizedException("Dont have permission.'Only Administrator'")
        }
        const users =await this.repository.findAllUsers();
        const seccoes=await this.sessaRepo.findAll()

        return users.map((userB)=>{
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
