import { apiWithOutAuth } from "@/services/connerct"
import type { Type } from "./type"

export const catalogoService={
    async getDefaultTiposCliente() :Promise<Type[]> {
       return await apiWithOutAuth<Type[]>("/tipos-clientes/default/",{
            method:"GET",
        })
    },

    async getDefaultTiposServico() :Promise<Type[]> {
       return await apiWithOutAuth<Type[]>("/tipos-servico/default/",{
            method:"GET",
        })
    },

    async  getDefaultChamadoEstado() :Promise<Type[]> {
       return await apiWithOutAuth<Type[]>("/chamado-estados/default/",{
            method:"GET",
        })
    },

    async getDefaultStatusOrcamento() :Promise<Type[]> {
       return await apiWithOutAuth<Type[]>("/status-orcamentos/default/",{
            method:"GET",
        })
    },

    async getDefaultStatusOrdensServico() :Promise<Type[]> {
       return await apiWithOutAuth<Type[]>("/status-ordens-servico/default/",{
            method:"GET",
        })
    },

     async getDefaultChamadoPrioridade() :Promise<Type[]> {
       return await apiWithOutAuth<Type[]>("/chamado-prioridades/default/",{
            method:"GET",
        })
    },

     async getDefaultCategoriaProblema() :Promise<Type[]> {
       return await apiWithOutAuth<Type[]>("/categoria-problema/default/",{
            method:"GET",
        })
    }
}