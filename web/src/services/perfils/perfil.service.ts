import type { UserPerfil, UserPerfilAcess } from "@/features/auth/api/types"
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
    },
    async perfilAllbyPapel(papel:string) :Promise<Omit<UserPerfil,"ativo">[]> {
       return await apiWithAuth<Omit<UserPerfil,"ativo">[]>("/perfil/all-users/"+papel,{
            method:"GET"
        })
    }
}