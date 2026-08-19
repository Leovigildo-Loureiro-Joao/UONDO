import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_PREF } from './preferencias_atendimento.data';

@Injectable()
export class PreferenciasAtendimentoService {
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
}
