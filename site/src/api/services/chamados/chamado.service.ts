import { apiWithOutAuth } from '../../connerct';
import type { AbrirChamadoType } from './type';
import { chamadoMapper } from './chamado.mapper';

export const chamadoService={
    async abrirChamado(data:FormData) {
        const object=chamadoMapper.abriChamado(data)
        const response= JSON.stringify(object)
        const result: any = await apiWithOutAuth("/chamados/abrir_chamado",{
            body:response,
            method:"POST"
        })
        // 2º passo: se houver ficheiros em FormData, envia para Supabase Storage local
        const files = data.getAll('anexos') as File[]
        const hasFiles = files && files.length > 0 && files[0] instanceof File
        if (hasFiles && result?.codigo) {
            // precisa do id real do chamado — busca pelo código via backend ou usa result.id se disponível
            // fallback: tenta usar result.id, senão ignora anexos (mantém compatível com MVP sem id)
            const chamadoId = (result as any).id
            if (chamadoId) {
                const fd = new FormData()
                files.forEach((f) => fd.append('anexos', f))
                try {
                    await fetch(`${import.meta.env.VITE_API_URL}/chamado-anexos/${chamadoId}/upload`, {
                        method: 'POST',
                        body: fd,
                    })
                } catch (e) {
                    console.warn('Falha no upload de anexos (Supabase local):', e)
                }
            }
        }
        return result
    }
}