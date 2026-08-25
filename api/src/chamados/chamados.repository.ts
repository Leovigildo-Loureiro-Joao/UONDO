import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { AbrirChamadoDto } from "./dto";
import { ProvisoryAcessViewDto } from './dto/provisoryAcessView.dto';

@Injectable()
export class ChamadosRepository {
    constructor(
        private prismaService:PrismaService,
    ) {}

    public async findByCodigo(codigo:string){
        
        const chamado= await this.prismaService.chamado.findUnique(
            {
                where:{
                    codigo
                }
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


    public async findByIdRelationAll(id:string){
        
        const chamado= await this.prismaService.chamado.findUnique(
            {
                where:{
                    id
                },
                include:{
                    cliente: true,
                    tipoServico: true,
                    categoriaProblema: true,
                    prioridade: true,
                    estado: true,
                    preferenciaAtendimento: true,
                    tecnicoResponsavel: true,
                    atendimento:true,
                    orcamento:true,
                    abertoPorPerfil:true,
                    triadoPorPerfil:true,
                    ordemServico:true,

                }
            }
        )
        if(!chamado){
            throw new NotFoundException("chamado dont exists")
        }
        return chamado
    }
    
    public async findByProvisory(provisory:ProvisoryAcessViewDto){
        
        const chamado= await this.prismaService.chamado.findUnique(
            {
                where:{ 
                    id:provisory.id,
                    codigo:provisory.codigo
                },
                include:{
                    cliente:true,
                    preferenciaAtendimento:true,
                    prioridade:true,
                    tipoServico:true,
                    estado:true,
                    categoriaProblema:true
                }

            }
        )
        if(!chamado){
            throw new NotFoundException("chamado dont exists")
        }
        return chamado
    }

    async findAll() {
        const listchamado= await this.prismaService.chamado.findMany(
            {
                orderBy:{
                    createdAt:'asc'
                },
                include:{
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

    public async calculeCodigo(tipoServico:string){
        const count =await this.prismaService.chamado.count()
        const c = count+1000   
        const codigo="#"+tipoServico.replace("_","").toUpperCase()+c;
        return codigo;
    }

    async create(dto:AbrirChamadoDto){
        const codigo=await this.calculeCodigo(dto.tipoServico)
        return await this.prismaService.chamado.create(
            {
                data:{
                    cliente: {
                        connect:{
                            email:dto.email
                        }
                    },
                    descricaoProblema: dto.descricaoProblema,
                    estado:{
                        connect:{
                            codigo:"aguardando_aprovacao"
                        }
                    },
                    preferenciaAtendimento: {
                        connect:{
                            codigo:dto.preferenciaAtendimento
                        }
                    },
                    tipoServico:{
                        connect:{
                            codigo:dto.tipoServico
                        }
                    } ,
                    categoriaProblema: {
                        connect:{
                            codigo:dto.categoriaProblema
                        }
                    } 
                    ,
                    codigo,
                    prioridade: {
                        connect:{
                            codigo:dto.prioridade
                        }
                    },
                    urgenciaRelatada:dto.urgenciaRelatada,
                    
                },
                select:{
                    id:true,
                    codigo:true
                }
            }
        )
    }
}