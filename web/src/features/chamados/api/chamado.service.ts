import { apiWithAuth, apiWithOutAuth } from '@/services/connerct';
import { chamadoMapper } from './chamado.mapper';
import type { ChamadoAll, ChamadoResumo, ResponseAbrirChamado, TriarChamado } from './type';



export const chamadoService={
    async listarPorEmail(email: string): Promise<ChamadoResumo[]> {
        return apiWithOutAuth<ChamadoResumo[]>('/chamados/listar-por-email', {
            method: 'POST',
            body: JSON.stringify({ email }),
        })
    },
    async listarMeus(): Promise<ChamadoResumo[]> {
        return apiWithAuth<ChamadoResumo[]>('/chamados/meus', { method: 'GET' })
    },
    async authProvisorio(data: { email: string; codigo: string }): Promise<{ acessToken: string; codigo: string }> {
        return apiWithOutAuth('/chamados/call_cliente/auth', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    },
    async abrirChamado(data:FormData) {
        const object=chamadoMapper.abrirChamado(data)
        const response= JSON.stringify(object)
        const result = await apiWithOutAuth<ResponseAbrirChamado>("/chamados/abrir_chamado",{
            body:response,
            method:"POST"
        })

        const files = data.getAll('anexos') as File[]
        const hasFiles = files && files.length > 0 && files[0] instanceof File
        if (hasFiles && result.id) {
            const fd = new FormData()
            files.forEach((f) => fd.append('anexos', f))
            
            try {
                await fetch(`${import.meta.env.VITE_API_URL}/chamado-anexos/${result.id}/upload`, {
                    method: 'POST',
                    body: fd,
                })
            } catch (e) {
                console.warn('Falha no upload de anexos (Supabase local):', e)
            }
        
        }
        return result
    },
    async triarChamado({id,data}:{id:string,data:FormData}) {
        const object=chamadoMapper.triarChamado(data)
        const response= JSON.stringify(object)
        const result = await apiWithAuth(`/chamados/${id}/triar`,{
            body:response,
            method:"PUT"
        })
        
        return result
    },
    async getAll():Promise<ChamadoAll[]>{
        return apiWithAuth<ChamadoAll[]>('/chamados/all', { method: 'GET' })
    }
}