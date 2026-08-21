import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_PREF } from './preferencias_atendimento.data';

@Injectable()
export class PreferenciasAtendimentoPersistence {
    constructor(public prismaService:PrismaService){
    }
    
    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.preferenciaAtendimento.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_PREF) {
            await this.prismaService.preferenciaAtendimento.create({
                data:element
            })    
        }
    }

    public async findById(id:string){
        const preferenciaAtendimento= await this.prismaService.preferenciaAtendimento.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!preferenciaAtendimento){
            throw new NotFoundException("Preferencia Atendimento dont exists")
        }
        return preferenciaAtendimento
    }
    
}
