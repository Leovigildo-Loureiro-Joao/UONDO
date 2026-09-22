import type { UserPerfilAcess } from "@/features/auth/api/types"
import type { Usuario } from "@/features/configuration/api/types"
import { apiWithAuth, apiWithOutAuth } from "@/services/connerct"

export const perfilService={
    async confidential() :Promise<any[]> {
       return await apiWithAuth("/perfil",{
            method:"GET",

        })
    },
    async perfilAll() :Promise<UserPerfilAcess[]> {
       return await apiWithAuth<UserPerfilAcess[]>("/perfil/all",{
            method:"GET"
        })
    }
}