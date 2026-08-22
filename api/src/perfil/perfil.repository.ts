import { ForbiddenException, Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import * as argon   from 'argon2';
import { AuthSingUpDto } from 'src/auth/dto';
import { JWTGuards } from 'src/auth/guard';
import { PapeisUsuarioRepository } from 'src/papeis_usuario/papeis_usuario,repository';
import { PrismaService } from 'src/prisma/prisma.service';


@Injectable()
export class PerfilRepository {
    constructor(
        public prismaService:PrismaService,
        public papelUsuarioRepository:PapeisUsuarioRepository,
    ) {
    }



    public async findByEmail(email:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    email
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
    }

    
}
