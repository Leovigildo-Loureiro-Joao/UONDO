import { apiWithOutAuth } from '../../../services/connerct';
import { chamadoMapper } from './chamado.mapper';
import type { ResponseAbrirChamado } from './type';

export const chamadoService={
    async abrirChamado(data:FormData) {
        const object=chamadoMapper.abriChamado(data)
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
    }
}