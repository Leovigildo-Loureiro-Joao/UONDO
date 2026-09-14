import { apiWithAuth, apiWithOutAuth } from "../connerct"

export const perfilService={
    async confidential() :Promise<any[]> {
       return await apiWithAuth("/perfil",{
            method:"GET",

        })
    }
}