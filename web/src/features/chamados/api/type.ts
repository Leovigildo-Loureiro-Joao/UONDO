
export interface AbrirChamadoType{
    nome: string;
    empresa: string;
    email: string;
    telefone: string;
    localizacao: string;
    preferenciaAtendimento: string;
    categoriaProblema: string;
    descricaoProblema: string;
    urgenciaRelatada: string;
}


export interface ResponseAbrirChamado{
    id: string;
    acessToken: string;
    codigo: string;
}