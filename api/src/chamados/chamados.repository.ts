import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { AbrirChamadoDto } from "./dto";
import { ProvisoryAcessViewDto } from './dto/provisoryAcessView.dto';
import { ChamadoCreateResult, ChamadoFindAll, ChamadoProvisory, ChamadoRelationAll } from "./chamados.types";
import { ConfigService } from "@nestjs/config";
import { TriarChamadoDto } from "./dto/triarChamado.dto";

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

    public async findAll(): Promise<ChamadoFindAll[]> {
        const listchamado = await this.prismaService.chamado.findMany({
                orderBy: { createdAt: 'asc' },
                include: {
                    cliente: true,
                    tipoServico: true,
                    categoriaProblema: true,
                    prioridade: true,
                    estado: true,
                    preferenciaAtendimento: true,
                    tecnicoResponsavel: true,
                }
            }
        )
        return listchamado;
    }

    public async create(dto: AbrirChamadoDto){
        return await this.prismaService.chamado.create({
                data: {

                    cliente: { connect: { email: dto.email } },
                    descricaoProblema: dto.descricaoProblema,
                    estado: { connect: { ordem:1 } },
                    preferenciaAtendimento: { connect: { codigo: dto.preferenciaAtendimento } },
                    tipoServico: { connect: { codigo: dto.tipoServico } },
                    categoriaProblema: { connect: { codigo: dto.categoriaProblema } },
                    prioridade: { connect: { codigo: dto.prioridade } },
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
                    dataAgendamentoDiagnostico:dto.dataAgendamentoDiagnostico,
                    observacoesInternas:dto.observacoesInternas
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
}