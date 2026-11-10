import { Injectable } from "@nestjs/common";
import { ChamadoCliente, ChamadoTech, ChamadoTechAll } from "./dto";
import { OrcamentoService } from "src/modules/orcamento/orcamento.service";
import { ChamadoFindAll, ChamadoProvisory, ChamadoRelationAll } from "./chamados.types";
import { TiposClienteRepository } from "../tipos_clientes/tipos_cliente.repository";
import { SupabaseService } from "../supabase/supabase.service";
import { ConfigService } from "@nestjs/config";
import { OrcamentoRepository } from "../orcamento/orcamento.repository";
import { ChamadosRepository } from "./chamados.repository";


@Injectable()
export class ChamadoMapper {

    private readonly bucket = 'chamado-anexos';

    constructor(
        public tiposClienteRepo:TiposClienteRepository,
        public chamadoRepository:ChamadosRepository,
        private supabase: SupabaseService,
        private config: ConfigService
    ) {}

    public async formattedChamadoCliente(chamado: ChamadoProvisory): Promise<ChamadoCliente> {
        const cliente = chamado.cliente;
        const preferencia = chamado.preferenciaAtendimento;
        const estado = chamado.estado;

        return {
            nome:cliente.nomeResponsavel,
            email:cliente.email!,
            empresa:cliente.empresa,
            telefone:cliente.contacto,
            localizacao:cliente.localizacao,
            descricaoProblema:chamado.descricaoProblema,
            preferenciaAtendimento:preferencia.nome,
            estado:estado.nome,
            codigo:chamado.codigo!,
            dataEnvio:chamado.createdAt,
            dataConclusao:chamado.dataConclusao,
            dataAgendada:chamado.dataAgendamentoDiagnostico,
            urgenciaRelatada:chamado.urgenciaRelatada,
        }
    }

   

    public async formattedChamadoTechAll(chamado: ChamadoRelationAll): Promise<ChamadoTechAll> {
        const tecnicoResponsavel=this.nullPerfil(chamado.tecnicoResponsavel)
        const abertutaPerfil=this.nullPerfil(chamado.abertoPorPerfil)
        const triadoPerfil=this.nullPerfil(chamado.triadoPorPerfil)
        const cliente=chamado.cliente
        const orcamento=await this.chamadoRepository.calculoQuantiaByChamadoId(chamado.id)
        const preferencia=chamado.preferenciaAtendimento
        const prioridade=chamado.prioridade
        const tipoServico=chamado.tipoServico
        const estado=chamado.estado
        const tipoCliente = await this.tiposClienteRepo.findById(cliente.tipoClienteId)
        const categoria=chamado.categoriaProblema
        await this.supabase.ensureBucket(this.bucket);
        const client = this.supabase.getClient();
        const files:{caminho:string,file:string,mimeType:string}[]=[]
        for (const anexo of chamado.anexos) {
            const { error,data } = await client.storage.from(this.bucket).createSignedUrl(anexo.caminhoArquivo.replace(this.bucket+"/",""),1440) 
            if (data) {
                files.push({caminho:data?.signedUrl,mimeType:anexo.mimeType!,file:anexo.nomeArquivo!})    
            }
        }
        
        return {
            id:chamado.id,
            nome:cliente!.nomeResponsavel,
            tipoCliente:tipoCliente.codigo,
            email:cliente!.email!,
            empresa:cliente!.empresa,
            telefone:cliente!.contacto,
            localizacao:cliente!.localizacao,
            descricaoProblema:chamado.descricaoProblema,
            preferenciaAtendimeto:preferencia!.codigo,
            prioridade:prioridade?.codigo??null,
            tipoServico:tipoServico?.codigo??null,
            estado:estado?.codigo??null,
            codigo:chamado.codigo!,
            dataEnvio:chamado.createdAt,
            dataConclusao:chamado.dataConclusao??null,
            dataAgendada:chamado.dataAgendamentoDiagnostico!,
            categoriaProblema:categoria?.codigo??null,
            urgenciaRelatada:chamado.urgenciaRelatada,
            tecnicoResponsavel:tecnicoResponsavel??null,
            abertoPor:abertutaPerfil!??null,
            triadoPor:triadoPerfil!??null,
            observacoesInternas:chamado.observacoesInternas??null,
            orcamento:orcamento??null,
            anexos:files,

        }
    }

        public nullPerfil(perfil: { id: string } | null): string {
            if (perfil == null) {
                return "vazio";
            }
            return perfil.id;
        }

       public async formattedChamadoTech(chamado: ChamadoFindAll): Promise<ChamadoTech> {
        const tecnicoResponsavel=this.nullPerfil(chamado.tecnicoResponsavel)
        const cliente=chamado.cliente
        const orcamento=await this.chamadoRepository.calculoQuantiaByChamadoId(chamado.id)
        const prioridade=chamado.prioridade
        const tipoServico=chamado.tipoServico
        const estado=chamado.estado
        const categoria=chamado.categoriaProblema
        const triadoPerfil=this.nullPerfil(chamado.triadoPorPerfil)
        return {
            id: chamado.id,
            preferenciaAtendimeto:chamado.preferenciaAtendimento.codigo,
            nome:cliente!.nomeResponsavel,
            descricaoProblema:chamado.descricaoProblema,
            codigo:chamado.codigo!,
            dataAgendada:chamado.dataAgendamentoDiagnostico!,
            tecnicoResponsavel:tecnicoResponsavel!,
            orcamento:orcamento,
            dataEnvio:chamado.createdAt,
            categoriaProblema:categoria?.codigo||"",
            triadoPor:triadoPerfil!??null,
            estado:estado?.codigo||"",
            prioridade:prioridade?.codigo||"",
            tipoServico:tipoServico?.codigo||""
        }
    }

}
