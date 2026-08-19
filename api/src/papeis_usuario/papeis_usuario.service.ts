import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_PAPERS } from './papeis_usuario.default';

@Injectable()
export class PapeisUsuarioService {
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

    public async findById(codigo:string){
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

     public async getPapelUsuariobyEmail(id:string){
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

}
