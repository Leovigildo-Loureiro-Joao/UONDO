import { apiWithAuth } from '@/services/connerct';
import { atendimentoMapper } from './atendimento.mapper';
import type { AtendimentoAll } from './type';

export const atendimentoService = {
    async listar(): Promise<AtendimentoAll[]> {
        return apiWithAuth<AtendimentoAll[]>('/atendimentos/all', { method: 'GET' })
    },
    async getById(id: string): Promise<AtendimentoAll> {
        if (!id) throw new Error('Id do atendimento inválido')
        return apiWithAuth<AtendimentoAll>(`/atendimentos/${encodeURIComponent(id)}`, { method: 'GET' })
    },
    async diagnosticar({ id, data }: { id: string, data: FormData }) {
        if (!id) throw new Error('Id do atendimento inválido')
        const object = atendimentoMapper.diagnostico(data)
        const result = await apiWithAuth(`/atendimentos/${encodeURIComponent(id)}`, {
            body: JSON.stringify(object),
            method: 'PATCH',
        })
        return result
    },
    async deleteAtendimento(id: string) {
        if (!id) throw new Error('Id do atendimento inválido')
        const result = await apiWithAuth(`/atendimentos/${encodeURIComponent(id)}`, {
            method: 'DELETE',
        })
        return result
    },
}
