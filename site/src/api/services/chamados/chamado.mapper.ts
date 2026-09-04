export const chamadoMapper={
    abriChamado(data:FormData){
        return {
            nome: data.get("nome") as string,
            empresa: data.get("empresa") as string,
            email: data.get("email") as string,
            telefone: data.get("telefone") as string,
            localizacao: data.get("localizacao") as string,
            tipoCliente: (data.get("tipoCliente") as string) || "outro",
            categoriaProblema:"cliente",
            descricaoProblema:data.get("descricaoProblema") as string,
            preferenciaAtendimento:(data.get("preferenciaAtendimento") as string) || "remoto",
            urgenciaRelatada:(data.get("urgenciaRelatada") as string) || "Está a atrapalhar o meu trabalho",
        }
    }
}