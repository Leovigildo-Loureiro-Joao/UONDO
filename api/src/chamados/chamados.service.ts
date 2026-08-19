import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AbrtChamadoDto } from './dto';
import { ClientesService } from 'src/clientes/clientes.service';
import { connect } from 'net';
import { ChamadoEstadosService } from 'src/chamado_estados/chamado_estados.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { PerfilService } from 'src/perfil/perfil.service';
import { PapeisUsuarioService } from 'src/papeis_usuario/papeis_usuario.service';

@Injectable()
export class ChamadosService {

    constructor(
        public prismaService:PrismaService,
        public clientesService:ClientesService,
        public perfilService:PerfilService,
        public chamadosEstadoService:ChamadoEstadosService,
        public papeisUsuarioService:PapeisUsuarioService,
    ) {}

    public async verificarCategoriaProblemaUser(dto:AbrtChamadoDto){
        if (dto.categoriaProblema=="cliente") {
            await this.clientesService.processClientLeadId(dto)    
        }else{
            await this.verifyInternProblemUser(dto.email,dto.categoriaProblema)
        }
    }

    public async verifyInternProblemUser(email:string,categoriaProblema:string){
        const perfil=await this.perfilService.getPerfilbyEmail(email);
        const paper=await this.papeisUsuarioService.findById(perfil.papelId)
        if (paper.codigo!=categoriaProblema) {
            throw new BadRequestException("The categoriaProblema is incorret because perfil have different of categoriaProblema")    
        }
    }


    public async abrirChamado(dto:AbrtChamadoDto){
        try {
            await this.verificarCategoriaProblemaUser(dto)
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
                        prioridade: {
                            connect:{
                                codigo:dto.prioridade
                            }
                        },
                        urgenciaRelatada:dto.urgenciaRelatada,
                        
                    },
                    select:{
                        id:true
                    }

                }
            )
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                throw new BadRequestException("Error in field from "+error.meta?.model)    
            }
            throw new BadRequestException(error)
        }
        
    }
}
