import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_CALL_PRIORIDADE } from './chamado_prioridades.data';

@Injectable()
export class ChamadoPrioridadesService {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.chamadoPrioridade.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_CALL_PRIORIDADE) {
            await this.prismaService.chamadoPrioridade.create({
                data:element
            })    
        }
    }
}
