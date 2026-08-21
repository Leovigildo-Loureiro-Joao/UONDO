import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_CALL_STATUS } from './chamado_estados.data';

@Injectable()
export class ChamadoEstadosPersistence {

    constructor(public prismaService:PrismaService){
    }
    
    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.chamadoEstado.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_CALL_STATUS) {
            await this.prismaService.chamadoEstado.create({
                data:element
            })    
        }
    }

    public async findByCodigo(codigo:string){
        const id= await this.prismaService.chamadoEstado.findUnique({
            where:{
                codigo
            },
            select:{
                id:true
            }
        })

        if (!id) {
            throw new BadRequestException("This call stats not exists");
        }

        return id.id;
    }

    public async findById(id:string){
        const chamadoEstado= await this.prismaService.chamadoEstado.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!chamadoEstado){
            throw new NotFoundException("This call stats dont exists")
        }
        return chamadoEstado
    }
}
