export const atendimentoMapper = {
    diagnostico(data: FormData) {
        const get = (k: string) => {
            const v = data.get(k)
            return typeof v === 'string' ? v.trim() : ''
        }
        const body: Record<string, unknown> = {}
        const diagnostico = get("diagnostico")
        const observacoes = get("observacoesTecnicas")
        const dataFim = get("dataFim")
        if (diagnostico) body.diagnostico = diagnostico
        if (observacoes) body.observacoesTecnicas = observacoes
        if (dataFim) {
            const d = new Date(dataFim)
            if (!Number.isNaN(d.getTime())) body.dataFim = d.toISOString()
        }
        return body
    }
}
