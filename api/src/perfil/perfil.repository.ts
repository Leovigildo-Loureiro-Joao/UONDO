import { ForbiddenException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as argon   from 'argon2';
import { PerfilCreateInput } from 'generated/prisma/models';
import { AuthSingUpDto } from 'src/auth/dto';
import { JWTGuards } from 'src/auth/guard';
import { PapeisUsuarioRepository } from 'src/papeis_usuario/papeis_usuario,repository';
import { PrismaService } from 'src/prisma/prisma.service';
import { EditPerfilDto } from './dto';


@Injectable()
export class PerfilRepository {
    constructor(
        public prismaService:PrismaService,
        public config:ConfigService,
        public papelUsuarioRepository:PapeisUsuarioRepository,
    ) {
        
    }


    public async createSystemUser(){
        const count = await this.prismaService.perfil.count()
        if(count>0)
            return
        const hash = await argon.hash(this.config.getOrThrow("HASH_SYSTEM_INIT"));
        if(!hash)
            throw new InternalServerErrorException("Perfil dont exists") 
        const SYSTEM_USER:PerfilCreateInput={
            nome: "System",
            hash,
            email:this.config.getOrThrow("EMAIL_SYSTEM_HELPER"),
            papel: {
                connect: {
                    codigo:"system"
                }
            }
        }

        return await this.prismaService.perfil.create({
            data:SYSTEM_USER
        })

    }

    public async findByEmail(email:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    email
                }
                ,
                include:{
                    papel:true
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public async CanUsePerfilSystem(){
        const perfil= await this.prismaService.perfil.findMany(
            {
                where:{
                    papel:{
                        codigo:"administrador"
                    }
                }
                ,
                include:{
                    papel:true
                }
            }
        )
        if(perfil.length>0){
            throw new UnauthorizedException("Dont can create or use user system")
        }
    
    }

    public async findByPapel(papel:string){
        const perfil= await this.prismaService.perfil.findFirst(
            {
                where:{
                    papel:{
                        codigo:papel
                    }
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }


    public async findById(id:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public async createPerfil(dto:AuthSingUpDto){
        const papelId=await this.papelUsuarioRepository.findByCodigo(dto.papel);
        const hash = await argon.hash(dto.password)
        if(papelId.codigo=="system")
            throw new UnauthorizedException("Athack of craker. Only can exists one user system ") 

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

        return user;
    }


    public async editPerfil(dto:EditPerfilDto){
        const papelId=await this.papelUsuarioRepository.findByCodigo(dto.papel);
        const perfil=await this.findById(dto.id);
        var hash =dto.hash;
        if(!dto.password)
             hash = await argon.hash(dto.hash)
        if(papelId.codigo=="system")
            throw new UnauthorizedException("Athack of craker. Only can exists one user system ") 

        const user = await this.prismaService.perfil.update(
            {
                where:{
                    id:dto.id
                },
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

        return user;
    }
    
}
