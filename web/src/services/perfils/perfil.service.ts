import { apiWithAuth, apiWithOutAuth } from "@/services/connerct"

export const perfilService={
    async confidential() :Promise<any[]> {
       return await apiWithAuth("/perfil",{
            method:"GET",

        })
    }
}