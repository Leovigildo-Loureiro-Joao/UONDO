import {BadRequestException, ForbiddenException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';

import { AuthSingInDto, AuthSingUpDto } from './dto';
import * as  argon from "argon2";
import { ConfigService } from '@nestjs/config';
import { JsonWebTokenError, JwtService } from "@nestjs/jwt";
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PapeisUsuarioRepository } from 'src/papeis_usuario/papeis_usuario,repository';
import { PerfilRepository } from 'src/perfil/perfil.repository';
import { SeccaoSecurity } from 'src/seccao/seccao.security';
import { SeccaoRepository } from 'src/seccao/seccao.repository';
import { Perfil } from 'generated/prisma/browser';

@Injectable()
export class AuthService {


    constructor(
        private config:ConfigService,
        private jwtService:JwtService,
        private seccaoSecurity:SeccaoSecurity,
        private seccaoRepository:SeccaoRepository,
        private papelRepository:PapeisUsuarioRepository,
        private perfilRepository:PerfilRepository
    ) 
    {}

    public async sing_in(dto:AuthSingInDto){
        
        const user= await this.perfilRepository.findByEmail(dto.email)
        if (!user||!user.hash||!user.email) {
            throw new ForbiddenException("Credential invalid");
        }

        const hash=await argon.verify(user.hash,dto.password)

         if (!hash) {
            throw new ForbiddenException("Credential invalid");
        }

        if (user.papel.codigo=="system") {
            throw new InternalServerErrorException("Error this user dont can login");
        }

        const token = await this.seccaoSecurity.singToken({email:user.email,userId:user.id})
        const refreshToken = await this.seccaoRepository.createAuthSeccao(user.id)
        const acessToken={
            "acessToken":token,
            "refreshToken":refreshToken
        }
        return acessToken
    }

    public async sing_up({dto,auth_token}:{dto:AuthSingUpDto,auth_token:string}){
        try{
            
            await this.AllowSingUp({papel:dto.papel,auth_token})
            const user = await this.perfilRepository.createPerfil(dto)
            return user
        }catch(error:any){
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

    public async master_sing_up(auth:{key:string}){
        try{
            if (!auth) {
                throw new UnauthorizedException("Credential invalid");
            }
           await  this.perfilRepository.CanUsePerfilSystem();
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

    public async refreshSing(authorization) {
        const refreshToken:string=authorization.replace("Bearer ","")
        const data =await this.seccaoSecurity.verifyAsync({token:refreshToken,key:"JWT_SECRET"})
       return this.refresh({ refreshToken:refreshToken,data})
    }

    public async refresh({refreshToken,data}:{refreshToken: string,data}) {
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
        if (papel=="cliente") {
            return true
        }else{
            if (!auth_token) {
                throw new ForbiddenException(
                    "Dont have permissions for create account"
                )
            }
            const tok=auth_token.replace("Bearer ","")
            await this.AllowOtherAccounts(tok);   
        }
    }

    public async AllowOtherAccounts(auth_token:string){

        const result= await this.jwtService.verifyAsync(auth_token,{
            secret:this.config.get("JWT_SECRET"),
        })
        if(!result.email)
            throw new UnauthorizedException(
                "Dont have permissions for create account"
            )
        const papel=await this.perfilRepository.findByEmail(result.email)
        if (papel.papel.codigo=="system") {
            await this.perfilRepository.CanUsePerfilSystem()
            return 
        }
        if (papel.papel.codigo!="administrador") {
            throw new UnauthorizedException(
                "Dont have permissions for create account"
            )
        }
       
    }


}
