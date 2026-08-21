import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_TIPOS_SERVICO } from './tipos_servico.data';

@Injectable()
export class TiposServicoPersistence {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.tipoServico.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_TIPOS_SERVICO) {
            await this.prismaService.tipoServico.create({
                data:element
            })    
        }
    }

    public async findById(id:string){
        const tipoServico= await this.prismaService.tipoServico.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!tipoServico){
            throw new NotFoundException("Tipo Servico dont exists")
        }
        return tipoServico
    }
}
