import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_STATUS_ORDENS_SERVJCO } from './status_ordens_servico.data';

@Injectable()
export class StatusOrdensServicoService {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.statusOrdemServico.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_STATUS_ORDENS_SERVJCO) {
            await this.prismaService.statusOrdemServico.create({
                data:element
            })    
        }
    }
}
