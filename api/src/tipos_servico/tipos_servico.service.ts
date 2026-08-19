import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_TIPOS_SERVICO } from './tipos_servico.data';

@Injectable()
export class TiposServicoService {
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
}
