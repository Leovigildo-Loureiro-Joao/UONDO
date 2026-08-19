import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_STATUS_ORCAMENTO } from './status_orcamentos.data';

@Injectable()
export class StatusOrcamentosService {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.statusOrcamento.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_STATUS_ORCAMENTO) {
            await this.prismaService.statusOrcamento.create({
                data:element
            })    
        }
    }
}
