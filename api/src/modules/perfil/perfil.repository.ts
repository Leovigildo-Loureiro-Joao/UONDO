import { Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as argon   from 'argon2';
import { PerfilCreateInput } from 'generated/prisma/models';
import { AuthSingUpDto } from 'src/modules/auth/dto';
import { PapeisUsuarioRepository } from 'src/modules/papeis_usuario/papeis_usuario.repository';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { EditPassword, EditPerfilBussinessDto, EditPerfilClientDto } from './dto';

@Injectable()
export class PerfilRepository {

    constructor(
        public prismaService:PrismaService,
        public config:ConfigService,
        public papelUsuarioRepository:PapeisUsuarioRepository,
    ) { }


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

    public async delete(id: string) {
        const perfil= await this.prismaService.perfil.delete(
            {
                where:{
                    id
                },
                include:{
                    audit_logs:true
                }
            }
        )

        return perfil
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

    public async DontCanUsePerfilSystem(){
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
        return  perfil.length>0
        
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

    public async findByPapelId(id:string,papel:string){
         const perfil= await this.prismaService.perfil.findFirst(
            {
                where:{
                    papel:{
                        codigo:papel
                    },
                    id
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public async findByPapelRestrict(papel:string){
         const perfil= await this.prismaService.perfil.findMany(
            {
                where:{
                    papel:{
                        codigo:papel
                    },
                    ativo:true,
                    NOT:{
                        papel:{
                            codigo:"system"
                        }
                    },
                },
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

    public async findById(id:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    id
                },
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

     public async findAllUsers(){
        const perfils= await this.prismaService.perfil.findMany(
            {
                where:{
                    NOT:{
                        papel:{
                            codigo:"system"
                        }
                    },
                },
                include:{
                    audit_logs:true,
                    papel:true
                }
            }
        )
        return perfils
    }

    public async confidential(email:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    email
                },
                select:{
                    id:true,
                    nome:true,
                    ativo:true,
                    email:true,
                    telefone:true,
                    papel:{
                        select:{
                            codigo:true
                        }
                    }
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }


    public async createPerfil(dto:AuthSingUpDto){
        const hash = await argon.hash(dto.password)
        if(dto.papel=="system")
            throw new UnauthorizedException("Athack of craker. Only can exists one user system ") 
        const cargo=dto.papel=="cliente"?null:dto.cargo
        const user = await this.prismaService.perfil.create(
            {
                data:{
                    nome:dto.nome,
                    email:dto.email,
                    hash:hash,
                    telefone:dto.telefone,
                    cargo,
                    ativo:dto.ativo??true,
                    papel:{
                        connect:{
                            codigo:dto.papel
                        }
                    }
                },
                include:{
                    papel:true
                }
            }
        )
      
        return user;
    }

    public async editPerfilBussiness(dto:EditPerfilBussinessDto){
        if(dto.papel=="system")
            throw new UnauthorizedException("Athack of craker. Only can exists one user system ") 

        const user = await this.prismaService.perfil.update(
            {
                where:{
                    id:dto.id
                },
                data:{
                    nome:dto.nome,
                    email:dto.email,
                    telefone:dto.telefone,
                    cargo:dto.cargo,
                    ativo:dto.ativo,
                    papel:{
                        connect:{
                            codigo:dto.papel
                        }
                    }
                },
                include:{
                    papel:true
                }

            }
        )
        
        return user;
    }

    public async editPerfilClient(dto:EditPerfilClientDto){
        const user = await this.prismaService.perfil.update(
            {
                where:{
                    id:dto.id
                },
                data:{
                    nome:dto.nome,
                    email:dto.email,
                    telefone:dto.telefone,
                    ativo:true
                }

            }
        )
        
        return user;
    }

    public async editPassword(dto:EditPassword){
        const hash=await argon.hash(dto.new_hash)
        const user = await this.prismaService.perfil.update(
            {
                where:{
                    id:dto.id
                },
                data:{
                    hash
                }
            }
        )
        
        return user;
    }

    public async findByEmailSafe(email:string){
        return await this.prismaService.perfil.findUnique({
            where:{ email },
            include:{ papel:true }
        })
    }

    public async findByGoogleId(googleId:string){
        return await this.prismaService.perfil.findUnique({
            where:{ googleId },
            include:{ papel:true }
        })
    }

    public async findByGoogleIdSafe(googleId:string){
        return await this.prismaService.perfil.findUnique({
            where:{ googleId },
            include:{ papel:true }
        })
    }

    public async createGooglePerfil(dto:{email:string,nome:string,googleId:string}){
        const papel = await this.papelUsuarioRepository.findByCodigo('cliente')
        return await this.prismaService.perfil.create({
            data:{
                nome:dto.nome,
                email:dto.email,
                googleId:dto.googleId,
                provider:'google',
                hash:null,
                telefone:null,
                cargo:null,
                ativo:true,
                papel:{ connect:{ id:papel.id } }
            },
            include:{ papel:true }
        })
    }

    public async linkGoogle(dto:{id:string,googleId:string}){
        return await this.prismaService.perfil.update({
            where:{ id:dto.id },
            data:{
                googleId:dto.googleId,
                provider:'google'
            },
            include:{ papel:true }
        })
    }
}
