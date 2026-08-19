import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_CALL_STATUS } from './chamado_estados.data';

@Injectable()
export class ChamadoEstadosService {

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
}
