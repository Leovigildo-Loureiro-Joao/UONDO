import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreateOrcamentoDto, UpdateOrcamentoDto } from './dto';
import { Pageble } from 'src/shared/pageble';

@Injectable()
export class OrcamentoRepository {



    constructor(
        public prismaService:PrismaService,
    ) {}

    public async updateState(id: string, ordem: number, user: any) {
      const atual = await this.prismaService.orcamento.findUnique({
        where: { id },
        include: { status: true },
      })
      if (!atual) throw new NotFoundException('Orcamento dont exists')

      const orcamento = await this.prismaService.orcamento.update({
            where:{
                id
            },
            data:{
               status:{
                connect:{
                    ordem
                }
               },
               dataEnvio: new Date(),
            },
            include:{
                chamado:true
            }
        })

        return orcamento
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

    public async create(dto: CreateOrcamentoDto,user:any) {
    
        const status= await this.prismaService.statusOrcamento.findUnique({
            where :{
                ordem:1
            }
        })

        const orcamento=this.prismaService.orcamento.create({
            data:{
                atendimentoId:dto.atendimentoId,
                chamadoId:dto.chamadoId,
                statusId:status?.id!,
                descricao:dto.descricao,
                criadoPorPerfilId:user.id,
                moeda:dto.moeda,
                valorTotal:dto.valorTotal,
                dataEnvio:dto.dataValidade
            }
        })

        return orcamento
    }

    async findAll(page:number,limit:number,status?:string):Promise<Pageble> {
        const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
        const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 20
        const take = safeLimit
        const skip = (safePage - 1) * take

        // Sem status => lista tudo. Com status => filtra por codigo.
        // Antes quebrava quando status vinha undefined (Param duplicado no controller).
        const where = status
          ? { status: { codigo: status } }
          : {}

        const [items, total] = await Promise.all([
          this.prismaService.orcamento.findMany({ take, skip, where }),
          this.prismaService.orcamento.count({ where }),
        ])

        return { items, limit: safeLimit, page: safePage, total }
    }

    async findOne(id: string) {
        const orcamento= await this.prismaService.orcamento.findUnique({
            where:{
                id
            }
        })
        return orcamento;
    }

    public async update(id: string, dto: UpdateOrcamentoDto) {
        const atual = await this.prismaService.orcamento.findUnique({
          where: { id },
          include: { status: true },
        })
        if (!atual) throw new NotFoundException('Orcamento dont exists')
        // Bloqueia qualquer mudança após o envio (enviado/aprovado/...)
        if (atual.status.ordem !== 1) {
          throw new ConflictException('Orçamento já foi enviado — edição bloqueada')
        }

        const orcamento = await this.prismaService.orcamento.update({
            where:{
                id,
            },
            data:{
                descricao:dto.descricao,
                moeda:dto.moeda,
                valorTotal:dto.valorTotal,
                dataEnvio:dto.dataValidade
            }
        })

        return orcamento
    }

    remove(id: number) {
        return `This action removes a #id `;
    }
    
}
