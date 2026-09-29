import type { TriarChamado } from "./type"

export const chamadoMapper={
    abrirChamado(data:FormData){
        return {
            nome: data.get("nome") as string,
            empresa: data.get("empresa") as string,
            email: data.get("email") as string,
            telefone: data.get("telefone") as string,
            localizacao: data.get("localizacao") as string,
            tipoCliente: (data.get("tipoCliente") as string) || "outro",
            descricaoProblema:data.get("descricaoProblema") as string,
            preferenciaAtendimento:(data.get("preferenciaAtendimento") as string) || "remoto",
            urgenciaRelatada:(data.get("urgenciaRelatada") as string) || "Está a atrapalhar o meu trabalho",
        }
    },
    triarChamado(data:FormData):TriarChamado{
        return {
            tecnicoResponsavel: data.get("tecnico") as string,
            prioridade: data.get("prioridade") as string,
            observacoesInternas: data.get("observacoes") as string,
            tipoServico: data.get("servico") as string,
            dataAgendamentoDiagnostico: new Date(data.get("dataAgendada") as string),
            categoriaProblema:data.get("categoria") as string,
        }
    }
}


