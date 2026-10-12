// Badge do tipo de atendimento (modalidadeExecucao do seed preferencias_atendimento):
// Remoto = atendimento à distância | Presencial = no local do cliente
const MODALIDADE_STYLES: Record<string, string> = {
  Remoto: 'bg-blue-500/15 text-blue-800 ring-1 ring-blue-500/20',
  Presencial: 'bg-green-500/15 text-green-800 ring-1 ring-green-500/20',
}

export const ModalidadeBadge = ({ modalidade }: { modalidade?: string | null }) => {
  if (!modalidade) return <p className="text-sm text-muted">—</p>
  const styles = MODALIDADE_STYLES[modalidade] ?? 'bg-gray-500/15 text-gray-800 ring-1 ring-gray-500/20'
  return (
    <span className={`inline-flex items-center text-nowrap rounded-full px-2 py-1 text-xs font-semibold ${styles}`}>
      {modalidade}
    </span>
  )
}
