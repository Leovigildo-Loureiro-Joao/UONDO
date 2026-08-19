import { ForbiddenException, Injectable } from '@nestjs/common';

import { AuthSingInDto, AuthSingUpDto } from './dto';
import * as  argon from "argon2";
import { ConfigService } from '@nestjs/config';
import { JwtService } from "@nestjs/jwt";
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';

@Injectable()
export class AuthService {

    constructor(
        private prismaService:PrismaService,
        private config:ConfigService,
        private jwtService:JwtService,
        private papelService:PapeisUsuarioService,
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

    public async sing_up(dto:AuthSingUpDto){
        
        const user= await this.prismaService.perfil.findFirst({
            where:{
                email:dto.email
            }
        })
        if (user) {
            throw new ForbiddenException("This Account exists");
        }
        const papelId=await this.papelService.findById(dto.papel);
        console.log(dto)
        const hash = await argon.hash(dto.password)
        console.log("Password-"+hash)
        try{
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
            throw error
        }
       
    }


    private async singToken(dto:{
        userId:string,
        email:string
    }):Promise<string>{
        const payload={
            "sub":dto.userId,
            "email":dto.email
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
