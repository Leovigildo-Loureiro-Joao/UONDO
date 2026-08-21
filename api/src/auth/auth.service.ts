import { All, ForbiddenException, Injectable } from '@nestjs/common';

import { AuthSingInDto, AuthSingUpDto } from './dto';
import * as  argon from "argon2";
import { ConfigService } from '@nestjs/config';
import { JsonWebTokenError, JwtService } from "@nestjs/jwt";
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';
import { PerfilService } from 'src/perfil/perfil.service';

@Injectable()
export class AuthService {

    constructor(
        private prismaService:PrismaService,
        private config:ConfigService,
        private jwtService:JwtService,
        private papelService:PapeisUsuarioService,
        private perfilService:PerfilService
    ) 
    {}

    public async sing_in(dto:AuthSingInDto){
        
        const user= await this.prismaService.perfil.findFirst({
            where:{
                email:dto.email
            }
        })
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
            const papelId=await this.papelService.findByCodigo(dto.papel);
            const hash = await argon.hash(dto.password)
            const user = await this.prismaService.perfil.create(
                {
                    data:{
                        nome:dto.nome,
                        email:dto.email,
                        hash:hash,
                        telefone:dto.telefone,
                        cargo:dto.cargo,
                        ativo:true,
                        papelId:papelId.id
                    }

                }
            )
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
        const perfil=await this.perfilService.findByEmail(result.email)
        const papel=await this.papelService.findById(perfil.papelId)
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
