import {ForbiddenException, Injectable } from '@nestjs/common';

import { AuthSingInDto, AuthSingUpDto } from './dto';
import * as  argon from "argon2";
import { ConfigService } from '@nestjs/config';
import { JsonWebTokenError, JwtService } from "@nestjs/jwt";
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PapeisUsuarioRepository } from 'src/papeis_usuario/papeis_usuario,repository';
import { PerfilRepository } from 'src/perfil/perfil.repository';

@Injectable()
export class AuthService {

    constructor(
        private config:ConfigService,
        private jwtService:JwtService,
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

        const token = await this.singToken({email:user.email,userId:user.id})
        const acessToken={
            "acessToken":token
        }
        return acessToken
    }

    public async AllowSingUp(dto:AuthSingUpDto){
        if (dto.papel=="cliente") {
            return true
        }else{
           await this.AllowOtherAccounts(dto);
        }
    }

    public async AllowOtherAccounts(dto:AuthSingUpDto){
        if (!dto.auth_token) {
            throw new ForbiddenException(
                "Dont have permissions for create account"
            )
        }
        const permission=await this.AllowTokenByPaper(dto) 
        if (!permission) {
            throw new ForbiddenException(
                "Dont have permissions for create account"
            )
        }
    }

    public async sing_up(dto:AuthSingUpDto){
        try{
            await this.AllowSingUp(dto)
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

    private async AllowTokenByPaper(token:AuthSingUpDto):Promise<boolean>{
      
        const result= await this.jwtService.verifyAsync(token.auth_token,{
            secret:this.config.get("JWT_SECRET"),
        })
        const papel=await this.papelRepository.findById(result.email)
        return papel.codigo=="administrador";
    }

    private async singToken(dto:{
        userId:string,
        email:string
    }):Promise<string>{
        const payload={
            "sub":dto.userId,
            "email":dto.email,
            "table":"perfil"
        }
          
        return this.jwtService.signAsync(
            payload,
            {
                secret:this.config.get("JWT_SECRET"),
                expiresIn:"15m"
            }
        )
    }

}
