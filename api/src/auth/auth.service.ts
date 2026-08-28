import {BadRequestException, ForbiddenException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';

import { AuthSingInDto, AuthSingUpDto } from './dto';
import * as  argon from "argon2";
import { ConfigService } from '@nestjs/config';
import { JsonWebTokenError, JwtService } from "@nestjs/jwt";
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PerfilRepository } from 'src/perfil/perfil.repository';
import { SeccaoSecurity } from 'src/seccao/seccao.security';
import { SeccaoRepository } from 'src/seccao/seccao.repository';
import { AuditLogsService } from 'src/audit_logs/audit_logs.service';
import { Perfil } from 'generated/prisma/browser';
import { AuditLogsEnum } from 'src/audit_logs/audit_logs.enum';

@Injectable()
export class AuthService {


    constructor(
        private config:ConfigService,
        private jwtService:JwtService,
        private seccaoSecurity:SeccaoSecurity,
        private seccaoRepository:SeccaoRepository,
        private auditRepo:AuditLogsService,
        private perfilRepository:PerfilRepository
    ) 
    {}

    public async sing_in(dto:AuthSingInDto){
        
        const user= await this.perfilRepository.findByEmail(dto.email)
        if (!user.hash) {
            throw new ForbiddenException("Credential invalid");
        }

        const hash=await argon.verify(user.hash,dto.password)

         if (!hash) {
            throw new ForbiddenException("Credential invalid");
        }

        if (user.papel.codigo=="system") {
            throw new InternalServerErrorException("Error this user dont can login");
        }

        const token = await this.seccaoSecurity.singToken({userId:user.id,email:user.email!})
        const refreshToken = await this.seccaoRepository.createAuthSeccao(user.id)
        const acessToken={
            "acessToken":token,
            "refreshToken":refreshToken
        }
        return acessToken
    }

    public async sing_up({dto,auth_token}:{dto:AuthSingUpDto,auth_token:string}){
        try{
            const secret=await this.AllowSingUp({papel:dto.papel,auth_token})
            try{
                const user = await this.perfilRepository.createPerfil(dto)
                await this.auditRepo.CreateAuditLog({
                    secret,
                    log:"Account for field"+dto.papel+" no cargo "+dto.cargo +" was inserted in database with clean credential",
                    state:"SUCESS",
                    operation:AuditLogsEnum.CREATE_ACCOUNT
                })
                
                return user
            }catch(error:any){
                
                await this.auditRepo.CreateAuditLog({
                    secret,
                    log:"Error in created account for field "+dto.papel+" no cargo "+dto.cargo,
                    state:"FAILED",
                    operation:AuditLogsEnum.CREATE_ACCOUNT
                })
                if (error instanceof PrismaClientKnownRequestError) {
                    if (error.code=="P2002") {
                        throw new ForbiddenException(
                            "Credentials taken"
                        )
                    }
                }
                
                throw error
            }
         }catch(error:any){
            if (error instanceof JsonWebTokenError) {
                throw new ForbiddenException(
                    error.message
                )
            }
            throw error
        }
    }

    public async master_sing_up(auth:{key:string}){
        try{
            if (!auth) {
                throw new UnauthorizedException("Credential invalid");
            }
           await  this.perfilRepository.DontCanUsePerfilSystem();
            const user = await this.perfilRepository.findByPapel("system")
            if (!user) {
                throw new UnauthorizedException("Credential invalid");
            }
            const credential=await argon.verify(user.hash!,auth.key)
            if (!credential) {
                throw new UnauthorizedException("Credential invalid");
            }
            const token=await this.seccaoSecurity.singMasterToken({
                email:this.config.getOrThrow("EMAIL_SYSTEM_HELPER"),
                userId:user.id
            })
            const body={
                "acessToken":token
            }    
            return body
        }catch(error){
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code=="P2002") {
                    throw new ForbiddenException(
                        "Credentials taken"
                    )
                }
            }
            if (error instanceof JsonWebTokenError) {
                throw new ForbiddenException(
                    error.message
                )
            }
            throw error
        }
    }

    public async refreshSing(authorization: string) {
        const refreshToken:string=authorization.replace("Bearer ","")
        const data =await this.seccaoSecurity.verifyAsync({token:refreshToken,key:"JWT_SECRET"})
       return this.refresh({ refreshToken:refreshToken,data})
    }

    public async refresh({refreshToken,data}:{refreshToken: string,data: any}) {
        const perfil=await this.perfilRepository.findById(data.sub)
        if(!perfil)
            throw new UnauthorizedException("Dont have Account")

        const session =await this.seccaoRepository.verifySeccao({refreshToken,key:data.key});
            
        const token=await this.seccaoSecurity.singToken({ email: perfil.email!, userId: perfil.id });
        const newRefreshToken=await this.seccaoRepository.regenerarRefreshToken(session.id)
        
        const body={
            "acessToken":token,
            "refreshToken":newRefreshToken,
        }    
        return body
    }

    public async AllowSingUp({auth_token,papel}:{papel:string,auth_token:string}){
        if (papel!="cliente") {
            if (!auth_token) {
                throw new ForbiddenException("Verify token ")
            }
            const tok=auth_token.replace("Bearer ","")
            const user=await this.verifySystemOperatio({auth_token:tok,papel});
            return await this.AllowOtherAccounts(user);   
        }
    }

    public async verifySystemOperatio({auth_token,papel}:{auth_token:string,papel:string}){
         const result= await this.jwtService.verifyAsync(auth_token,{
            secret:this.config.get("JWT_SECRET"),
        })
        if(!result.email) throw new UnauthorizedException("Your token is invalid for use to sing up insert access token")
        const user=await this.perfilRepository.findByEmail(result.email)
        if (user.papel.codigo=="system") {
            const dontcan=await this.perfilRepository.DontCanUsePerfilSystem()
            if (dontcan) 
                throw new UnauthorizedException("Dont can use system acess token")
            if (papel!="administrador") 
                throw new UnauthorizedException("Dont have permissions for create account")
        }
        return user
    }

    public async AllowOtherAccounts(user: ({ papel: { id: string; nome: string; createdAt: Date; updatedAt: Date; codigo: string; descricao: string | null; }; } & { id: string; email: string | null; papelId: string; nome: string; hash: string | null; telefone: string | null; cargo: string | null; ativo: boolean; createdAt: Date; updatedAt: Date; }) | null){
       
        if (!user) {
             throw new UnauthorizedException(
                "Dont have permissions for create account"
            )
        }

        if ( user.papel.codigo=="system") {
            return user
        }

        if (user.papel.codigo!="administrador") {
            throw new UnauthorizedException(
                "Dont have permissions for create account"
            )
        }
        return {sub:user.id,email:user.email}
    }


}
