import { apiWithOutAuth } from "@/services/connerct"

export const tipoClienteService={
    async getAll() :Promise<any[]> {
       return await apiWithOutAuth("/tipos-clientes/all/uondo_interno",{
            method:"GET",
        })
    }
}