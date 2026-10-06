import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class OrcamentoRepository {
    constructor(
        public prismaService:PrismaService,
    ) {
    }
    

    public async findById(id:string){
        const perfil= await this.prismaService.orcamento.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Orcamento dont exists")
        }
        return perfil
    }

    public async calculoQuantiaByChamadoId(chamadoId:string){
        const r = await this.prismaService.orcamento.aggregate({
            where: { chamadoId }, _sum: { valorTotal: true },
        })
        return r._sum.valorTotal?.toNumber() ?? 0
    }
    
}
