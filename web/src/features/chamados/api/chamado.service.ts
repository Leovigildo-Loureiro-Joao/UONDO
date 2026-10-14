import { apiWithAuth, apiWithOutAuth, getAccessToken } from '@/services/connerct';
import { chamadoMapper } from './chamado.mapper';
import type { ChamadoAll, ChamadoResumo, ResponseAbrirChamado } from './type';

export interface AnexoChamado {
    caminho: string
    mimeType: string
    file: string
}

export interface FalhaUpload {
    arquivo: string
    motivo: string
}

export interface UploadResumo {
    uploaded: AnexoChamado[]
    failed: FalhaUpload[]
}

export interface ResultadoAbrirChamado extends ResponseAbrirChamado {
    upload?: { enviados: number; falhas: FalhaUpload[]; anexos: AnexoChamado[] }
}

const MAX_ANEXOS = 5
const MAX_MB = 5



export const chamadoService={
    async listarPorEmail(email: string): Promise<ChamadoResumo[]> {
        return apiWithOutAuth<ChamadoResumo[]>('/chamados/listar-por-email', {
            method: 'POST',
            body: JSON.stringify({ email }),
        })
    },
   
    async authProvisorio(data: { email: string; codigo: string }): Promise<{ acessToken: string; codigo: string }> {
        return apiWithOutAuth('/chamados/call_cliente/auth', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    },
    async abrirChamado(data:FormData): Promise<ResultadoAbrirChamado> {
        const object=chamadoMapper.abrirChamado(data)
        const response= JSON.stringify(object)

        // Só ficheiros reais (o FormData pode trazer strings vazias do input).
        const files = (data.getAll('anexos') as unknown[]).filter(
            (f): f is File => f instanceof File && f.size > 0,
        )
        // Valida ANTES de criar o chamado — antes, 6 ficheiros ou >5MB
        // batiam no multer e morriam em silêncio (fetch sem response.ok).
        if (files.length > MAX_ANEXOS) throw new Error(`Máximo ${MAX_ANEXOS} ficheiros de cada vez`)
        for (const f of files) {
            if (f.size > MAX_MB * 1024 * 1024) throw new Error(`"${f.name}" excede ${MAX_MB}MB`)
        }

        const result = await apiWithOutAuth<ResponseAbrirChamado>("/chamados/abrir_chamado",{
            body:response,
            method:"POST"
        })

        let upload: ResultadoAbrirChamado['upload']
        if (files.length > 0 && result.id) {
            const fd = new FormData()
            files.forEach((f) => fd.append('anexos', f))

            try {
                // Com Authorization: sem isto o upload cai em 401.
                const token = getAccessToken()
                const upRes = await fetch(`${import.meta.env.VITE_API_URL}/chamado-anexos/${result.id}/upload`, {
                    method: 'POST',
                    body: fd,
                    credentials: 'include',
                    ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
                })
                if (!upRes.ok) {
                    const body = await upRes.text().catch(() => '')
                    upload = { enviados: 0, falhas: [{ arquivo: `${files.length} ficheiro(s)`, motivo: body || `HTTP ${upRes.status}` }], anexos: [] }
                } else {
                    const resumo = (await upRes.json()) as UploadResumo
                    upload = { enviados: resumo.uploaded.length, falhas: resumo.failed ?? [], anexos: resumo.uploaded ?? [] }
                }
            } catch (e) {
                console.warn('Falha no upload de anexos:', e)
                upload = { enviados: 0, falhas: [{ arquivo: `${files.length} ficheiro(s)`, motivo: 'Falha de rede no upload' }], anexos: [] }
            }

        }
        return { ...result, upload }
    },
    async triarChamado({id,data}:{id:string,data:FormData}) {
        const object=chamadoMapper.triarChamado(data)
        const response= JSON.stringify(object)
        const result = await apiWithAuth(`/chamados/${id}/triar`,{
            body:response,
            method:"PATCH"
        })
        
        return result
    },
    async atenderChamado(id:string) {
        if (!id || typeof id !== 'string') throw new Error('Id do chamado inválido')
        const result = await apiWithAuth(`/chamados/${encodeURIComponent(id)}/atender`,{
            method:"PATCH"
        })
        
        return result
    },
    async updateChamado({id,data}:{id:string,data:FormData}) {
        if (!id) throw new Error('Id do chamado inválido')
        const object = chamadoMapper.editarChamado(data)
        const result = await apiWithAuth(`/chamados/${encodeURIComponent(id)}`,{
            body: JSON.stringify(object),
            method:"PATCH"
        })
        return result
    },
    async deleteChamado(id:string) {
        if (!id) throw new Error('Id do chamado inválido')
        const result = await apiWithAuth(`/chamados/${encodeURIComponent(id)}`,{
            method:"DELETE"
        })
        return result
    },
    async getAll(page=1,limit=10):Promise<{chamados:ChamadoAll[],total:number}>{
        return apiWithAuth<{chamados:ChamadoAll[],total:number}>(`/chamados/all/${page}&${limit}`, { method: 'GET' })
    },
    async listarAtribuidos(page=1,limit=10):Promise<{chamados:ChamadoAll[],total:number}>{
        return apiWithAuth<{chamados:ChamadoAll[],total:number}>(`/chamados/atribuidos/${page}&${limit}`, { method: 'GET' })
    },
    async listarMeus(page=1,limit=10):Promise<{chamados:ChamadoAll[],total:number}>{
        return apiWithAuth<{chamados:ChamadoAll[],total:number}>(`/chamados/meus/${page}&${limit}`, { method: 'GET' })
    },
    async getById(id:string):Promise<ChamadoAll>{
        return apiWithAuth<ChamadoAll>(`/chamados/${id}`, { method: 'GET' })
    },
    

    // Upload a partir do PC (modal de anexos). Valida limites do backend
    // (FilesInterceptor: 5 ficheiros, 5MB cada) antes de enviar.
    // Devolve o resumo { uploaded, failed }: sucessos parciais NÃO lançam —
    // o chamador junta os uploaded e avisa dos failed.
    async uploadAnexos(chamadoId: string, files: File[]): Promise<UploadResumo> {
        if (!chamadoId) throw new Error('Chamado sem id')
        if (files.length === 0) throw new Error('Escolha pelo menos 1 ficheiro')
        if (files.length > MAX_ANEXOS) throw new Error(`Máximo ${MAX_ANEXOS} ficheiros de cada vez`)
        for (const f of files) {
            if (f.size > MAX_MB * 1024 * 1024) throw new Error(`"${f.name}" excede ${MAX_MB}MB`)
        }
        const fd = new FormData()
        files.forEach((f) => fd.append('anexos', f))
        const token = getAccessToken()
        const response = await fetch(`${import.meta.env.VITE_API_URL}/chamado-anexos/${chamadoId}/upload`, {
            method: 'POST',
            body: fd,
            credentials: 'include',
            ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
        })
        if (!response.ok) {
            const body = await response.text().catch(() => '')
            throw new Error(body || `HTTP ${response.status}`)
        }
        const resumo = (await response.json()) as UploadResumo
        // Backend antigo devolvia array direto — normaliza para o novo formato
        if (Array.isArray(resumo)) return { uploaded: resumo as AnexoChamado[], failed: [] }
        return { uploaded: resumo.uploaded ?? [], failed: resumo.failed ?? [] }
    },

    async listarAnexos(chamadoId: string): Promise<AnexoChamado[]> {
        return apiWithAuth<AnexoChamado[]>(`/chamado-anexos/${chamadoId}`, { method: 'GET' })
    },
}