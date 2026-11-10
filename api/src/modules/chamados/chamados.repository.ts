import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/modules/prisma/prisma.service";
import { AbrirChamadoDto } from "./dto";
import { ProvisoryAcessViewDto } from './dto/provisoryAcessView.dto';
import { ChamadoCreateResult, ChamadoFindAll, ChamadoProvisory, ChamadoRelationAll } from "./chamados.types";
import { ConfigService } from "@nestjs/config";
import { TriarChamadoDto } from "./dto/triarChamado.dto";
import { UpdateChamadoDto } from "./dto/updateChamado.dto";
import { Pageble } from "src/shared/pageble";

@Injectable()
export class ChamadosRepository {
    constructor(
        private prismaService:PrismaService,
        private config:ConfigService,
    ) {}

    public async findByCodigo(codigo:string){
        
        const chamado= await this.prismaService.chamado.findUnique(
            {
                where:{
                    codigo
                },
                
            }
        )
        if(!chamado){
            throw new NotFoundException("chamado dont exists")
        }
        return chamado
    }

    public async findById(id:string){
        
        const chamado= await this.prismaService.chamado.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!chamado){
            throw new NotFoundException("chamado dont exists")
        }
        return chamado
    }

    public async findByIdRelationAll(id: string): Promise<ChamadoRelationAll> {
        const chamado = await this.prismaService.chamado.findUnique({
                where: { id },
                include: {
                    cliente: true,
                    tipoServico: true,
                    categoriaProblema: true,
                    prioridade: true,
                    estado: true,
                    preferenciaAtendimento: true,
                    tecnicoResponsavel: true,
                    atendimento: true,
                    orcamento: true,
                    abertoPorPerfil: true,
                    triadoPorPerfil: true,
                    ordemServico: true,
                    anexos:true,
                    historico:true,
                    relatorio:true
                }
            }
        )
        if (!chamado) {
            throw new NotFoundException("chamado dont exists")
        }
        return chamado
    }

    public async findByProvisory(provisory: ProvisoryAcessViewDto): Promise<ChamadoProvisory> {
        const chamado = await this.prismaService.chamado.findUnique({
                where: { id: provisory.id, codigo: provisory.codigo },
                include: {
                    cliente: true,
                    preferenciaAtendimento: true,
                    prioridade: true,
                    tipoServico: true,
                    estado: true,
                    categoriaProblema: true
                }

            }
        )
        if (!chamado) {
            throw new NotFoundException("chamado dont exists")
        }
        return chamado
    }



    public async findAll(page = 1, limit = 20,user: any): Promise<Pageble> {
        const take = Math.min(limit, 100)
        const skip = (page - 1) * take
        if(user.papel.codigo=="tecnico"){
            return this.findByAtribuidosResponsavelId(page,skip, take,user.id)
        }if(user.papel.codigo=="cliente"){
            return this.findByClienteId(page,skip, take,user.id)
        }else{
            return this.findByManager(skip, take, page)
        }
        
    }

     public async findByClienteEmail(email: string) {
        const cliente = await this.prismaService.cliente.findUnique({ where: { email } })
        if (!cliente) return []
        const chamados = await this.prismaService.chamado.findMany({
            where: { clienteId: cliente.id },
            orderBy: { createdAt: 'desc' },
            take: 20,
            select: {
                id: true,
                codigo: true,
                descricaoProblema: true,
                createdAt: true,
                estado: { select: { nome: true, codigo: true } },
                categoriaProblema: { select: { nome: true } },
            }
        })
        return chamados
    }

    public async findByClienteId(page = 1, skip:number, take:number,id: string) : Promise<any> {
     
        const [items, total] = await this.prismaService.chamado.findMany({
            skip,take,
            where: { clienteId: id },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                codigo: true,
                descricaoProblema: true,
                createdAt: true,
                estado: { select: { nome: true, codigo: true } },
                categoriaProblema: { select: { nome: true } },
            }
        }).then(async (items) => [items,
                await this.prismaService.chamado.count({
                    where:{ clienteId: id },
                })] as const)

        return { items, total, page, limit: take }
    }

    public async findByManager(skip:number,take:number,page:number) {
        const [items, total] = await this.prismaService.chamado.findMany({
            skip, take,
            orderBy: { createdAt: 'desc' },
            include: {
                cliente: true,
                tipoServico: true,
                categoriaProblema: true,
                prioridade: true,
                estado: true,
                triadoPorPerfil:true,
                preferenciaAtendimento: true,
                tecnicoResponsavel: true,
                orcamento: true,
            }
        }).then(async (items) => [items,
            await this.prismaService.chamado.count()] as const)
        
        return { items, total, page, limit: take }
    }

    public async findByAtribuidosResponsavelId(page = 1, skip:number, take:number,id: string) : Promise<any> {
        const [items,total] = await this.prismaService.chamado.findMany({
            skip, take,
            where: { tecnicoResponsavelId: id },
            orderBy: { createdAt: 'asc' },
            include: {
                cliente: true,
                tipoServico: true,
                categoriaProblema: true,
                prioridade: true,
                estado: true,
                preferenciaAtendimento: true,
                tecnicoResponsavel: true,
                triadoPorPerfil:true,
                orcamento: true,
            }
        }).then(async (items) => [items,
                await this.prismaService.chamado.count({
                    where:{ tecnicoResponsavelId: id },
                })] as const)
        return  { items, total, page, limit: take }
    }

    public async create(dto: AbrirChamadoDto){
        return await this.prismaService.chamado.create({
                data: {
                    cliente: { connect: { email: dto.email } },
                    descricaoProblema: dto.descricaoProblema,
                    estado: { connect: { ordem:1 } },
                    preferenciaAtendimento: { connect: { codigo: dto.preferenciaAtendimento } },
                    abertoPorPerfil:{
                        connect:{email:this.config.get("EMAIL_SYSTEM_HELPER"),
                            papel:{
                            codigo:"system"
                        }}
                    },
                    urgenciaRelatada: dto.urgenciaRelatada,
                },
                select: { id: true, codigo: true }
            }
        )
    }

    public async triarChamado(dto:TriarChamadoDto,id:string){
        return await this.prismaService.chamado.update({
                where:{
                    id
                },
                data: {
                    estado: { connect: { ordem: 2} },
                    triadoPorPerfil:{connect: {id:dto.triadoPor}},
                    prioridade:{connect:{codigo:dto.prioridade}},
                    tipoServico:{connect:{codigo:dto.tipoServico}},
                    categoriaProblema:{connect:{codigo:dto.categoriaProblema}},
                    dataAgendamentoDiagnostico:dto.dataAgendamentoDiagnostico,
                    observacoesInternas:dto.observacoesInternas,
                    tecnicoResponsavel:{
                        connect:{
                            id:dto.tecnicoResponsavel
                        }
                    }
                },
                select: { id: true, codigo: true,estado:{
                    select:{
                        nome:true,
                        descricao:true
                    }
                }}
            }
        )
    }

    public async updateState(id: string, ordem: number) {
      const chamado=this.prismaService.chamado.update({
            where:{
                id
            },
            data:{
               estado:{
                connect:{
                    ordem
                }
               }
            }
        })

        return chamado
    }

    public async atenderChamado(id:string,perfil:any){
        if (!id) throw new BadRequestException('Id do chamado inválido')
        if (!perfil?.id) throw new BadRequestException('Perfil do técnico inválido')

        const chamado = await this.prismaService.chamado.findUnique({
            where: { id },
            include: { estado: true }
        })
        if (!chamado) throw new NotFoundException('Chamado não encontrado')

        // Só o técnico responsável pode iniciar o atendimento.
        // Se ainda não há responsável, o técnico que atende assume a responsabilidade.
        if (chamado.tecnicoResponsavelId && chamado.tecnicoResponsavelId !== perfil.id) {
            throw new ForbiddenException('Apenas o técnico responsável pode atender este chamado')
        }

        // Transição válida: só sai de triado (ordem 2) para em atendimento (ordem 3)
        const ordemAtual = chamado.estado?.ordem ?? 0
        if (ordemAtual >= 3) throw new ConflictException('Chamado já está em atendimento')
        if (ordemAtual !== 2) throw new BadRequestException('Chamado precisa ser triado antes de atender')

        try {
            return await this.prismaService.chamado.update({
                where: {
                    id
                },
                data: {
                    estado: { connect: { ordem: 3} },
                    // Se a triagem não definiu responsável, assume quem está a atender
                    ...(chamado.tecnicoResponsavelId ? {} : { tecnicoResponsavel: { connect: { id: perfil.id } } }),
                    atendimento:{
                        upsert:{
                            where:{
                                chamadoId:id
                            },
                            update:{
                                tecnicoResponsavel:{
                                    connect:{
                                        id:perfil.id
                                    }
                                }
                            },
                            create:{
                                diagnostico:"por definir",
                                modalidadeExecucao:{
                                    connect:{
                                        id:chamado.preferenciaAtendimentoId
                                    }
                                },
                                dataInicio: new Date(),
                                tecnicoResponsavel:{
                                    connect:{
                                        id:perfil.id
                                    }
                                }
                            }
                        }
                    }
                },
                select: { id: true, codigo: true,estado:{
                    select:{
                        nome:true,
                        descricao:true
                    }
                }}
            })
        } catch (error: any) {
            if (error instanceof NotFoundException || error instanceof ForbiddenException || error instanceof ConflictException || error instanceof BadRequestException) throw error
            if (error?.code === 'P2025') throw new NotFoundException('Chamado não encontrado')
            if (error?.code === 'P2003') throw new BadRequestException('Referência inválida (estado/técnico)')
            throw new BadRequestException(error?.message ?? 'Erro ao atender chamado')
        }
    }

    public async update(id: string, dto: UpdateChamadoDto){
        try {
            const data: any = {}
            if (dto.descricaoProblema !== undefined) data.descricaoProblema = dto.descricaoProblema
            if (dto.urgenciaRelatada !== undefined) data.urgenciaRelatada = dto.urgenciaRelatada
            if (dto.observacoesInternas !== undefined) data.observacoesInternas = dto.observacoesInternas
            if (dto.dataAgendamentoDiagnostico !== undefined) data.dataAgendamentoDiagnostico = new Date(dto.dataAgendamentoDiagnostico)
            if (dto.dataConclusao !== undefined) data.dataConclusao = new Date(dto.dataConclusao)
            if (dto.tecnicoResponsavelId !== undefined) data.tecnicoResponsavel = dto.tecnicoResponsavelId ? { connect: { id: dto.tecnicoResponsavelId } } : { disconnect: true }
            if (dto.preferenciaAtendimento) data.preferenciaAtendimento = { connect: { codigo: dto.preferenciaAtendimento } }
            if (dto.tipoServico) data.tipoServico = { connect: { codigo: dto.tipoServico } }
            if (dto.categoriaProblema) data.categoriaProblema = { connect: { codigo: dto.categoriaProblema } }
            if (dto.prioridade) data.prioridade = { connect: { codigo: dto.prioridade } }
            if (dto.estado) data.estado = { connect: { codigo: dto.estado } }

            return await this.prismaService.chamado.update({
                where: { id },
                data,
                include: {
                    cliente: true,
                    tipoServico: true,
                    categoriaProblema: true,
                    prioridade: true,
                    estado: true,
                    preferenciaAtendimento: true,
                    tecnicoResponsavel: true,
                }
            })
        } catch (error: any) {
            if (error.code === 'P2025') throw new NotFoundException('Chamado não encontrado')
            if (error.code === 'P2003') throw new BadRequestException('Código de referência inválido (tipoServico/categoria/prioridade/estado/preferencia)')
            throw new BadRequestException(error.message ?? 'Erro ao atualizar chamado')
        }
    }

    public async delete(id: string){
        try {
            // verifica existência
            await this.findById(id)
            return await this.prismaService.chamado.delete({
                where: { id }
            })
        } catch (error: any) {
            if (error instanceof NotFoundException) throw error
            if (error.code === 'P2025') throw new NotFoundException('Chamado não encontrado')
            if (error.code === 'P2003') throw new ConflictException('Não é possível deletar: chamado possui vínculos')
            throw new BadRequestException(error.message ?? 'Erro ao deletar chamado')
        }
    }

    public async calculoQuantiaByChamadoId(chamadoId:string){
        const r = await this.prismaService.orcamento.aggregate({
            where: { chamadoId }, _sum: { valorTotal: true },
        })
        return r._sum.valorTotal?.toNumber() ?? 0
    }
}