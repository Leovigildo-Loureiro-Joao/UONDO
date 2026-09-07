import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_PAPERS } from './papeis_usuario.default';

@Injectable()
export class PapeisUsuarioRepository {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.papelUsuario.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_PAPERS) {
            await this.prismaService.papelUsuario.create({
                data:element
            })    
        }
    }

    public async findByCodigo(codigo:string){
        const id= await this.prismaService.papelUsuario.findUnique({
            where:{
                codigo
            }
        })

        if (!id) {
            throw new BadRequestException("This papel not exists");
        }

        return id;
    }

     public async findById(id:string){
        const perfil= await this.prismaService.papelUsuario.findFirst(
            {
                where:{
                    id
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Paper dont exists")
        }
        return perfil
    }

    public async findByEmailPerfil(email:string){
        const perfil= await this.prismaService.papelUsuario.findFirst(
            {
                where:{
                    perfis:{
                        every:{
                            email
                        }
                    }
                },
               
            }
        )
        if(!perfil){
            throw new NotFoundException("Paper dont exists")
        }
        return perfil
    }

}
