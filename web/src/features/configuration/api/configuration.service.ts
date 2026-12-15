import { authService } from "@/features/auth/api/auth.service"
import type { UondoCreateAccountMember, UserPerfil, UserPerfilAcess } from "@/features/auth/api/types"
import { apiWithAuth } from "@/services/connerct"

export const configurationService = {
    
    async addUser(data: UondoCreateAccountMember):Promise<UserPerfilAcess> {
        const res=await authService.singUpAuth(data)
        //Enviar email de verificacao para poder ativar a conta
        return {
            id:res.id,
            ativo:res.ativo?"ativo":"inativo",
            cargo:res.cargo,
            createdAt:res.createdAt,
            email:res.email,
            nome:res.nome,
            papel:res.papel,
            telefone:res.telefone,
            ultimoAcesso:res.ultimoAcesso
        }
    },
    async editUser(data: UserPerfilAcess){
        const res =await apiWithAuth<UserPerfilAcess>("/perfil/bussiness",{
            method:"PATCH",
            body:JSON.stringify({...data,ativo:data.ativo=="ativo"})
        })

        return {
            id:res.id,
            ativo:res.ativo?"ativo":"inativo",
            cargo:res.cargo,
            createdAt:res.createdAt,
            email:res.email,
            nome:res.nome,
            papel:res.papel,
            telefone:res.telefone,
            ultimoAcesso:res.ultimoAcesso
        }
    },
    async removeUser(data: string){
        const res =await apiWithAuth("/perfil/"+data,{
            method:"DELETE"
        })

        return res
    }
}