import type { UserPerfil, UserPerfilAcess } from "@/features/auth/api/types"
import { apiWithAuth, apiWithOutAuth } from "@/services/connerct"

export interface TecnicoSugerido {
  id: string
  nome: string
  pontos: number
  emCurso: number
  capacidadeMax: number
  lotado: boolean
  motivo: string
  sugerido: boolean
}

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
    },
    // Especialidades de um técnico (CODIGOS das ligações) para o modal de edição.
    async getEspecialidades(id:string) :Promise<{ servicosCodigos: string[]; categoriasCodigos: string[] }> {
       return await apiWithAuth<{ servicosCodigos: string[]; categoriasCodigos: string[] }>(`/perfil/${id}/especialidades`,{
            method:"GET"
        })
    },
    // Sugestão ordenada para a triagem (passo 5 do matching).
    async sugerirTecnicos(tipoServico?: string, categoria?: string) :Promise<TecnicoSugerido[]> {
       const qs = new URLSearchParams()
       if (tipoServico) qs.set('tipoServico', tipoServico)
       if (categoria) qs.set('categoria', categoria)
       const q = qs.toString() ? `?${qs.toString()}` : ''
       return await apiWithAuth<TecnicoSugerido[]>(`/perfil/sugerir-tecnicos${q}`,{
            method:"GET"
        })
    }
}