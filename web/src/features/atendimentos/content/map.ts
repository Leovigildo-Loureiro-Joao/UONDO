import type { AtendimentoManagerContent } from '.'
import { adminContent } from './admin'
import { tecnicoContent } from './tecnico'

// ── Mapa central ────────────────────────────────────────────────
// Só tecnico e admin veem atendimentos. Qualquer outro papel cai
// no content do tecnico (a rota protege, isto é só fallback seguro).
export type PapelAtendimento = 'administrador' | 'tecnico'

export const ATENDIMENTO_MANAGER_CONTENTS: Record<PapelAtendimento, AtendimentoManagerContent> = {
  administrador: adminContent,
  tecnico: tecnicoContent,
}

/** Normaliza qualquer string vinda do storage/API para um papel válido. */
export function normalizePapelAtendimento(papel?: string | null): PapelAtendimento {
  switch ((papel ?? '').toLowerCase().trim()) {
    case 'administrador':
    case 'admin':
    case 'system':
      return 'administrador'
    default:
      return 'tecnico'
  }
}

/** Getter com fallback — nunca retorna undefined. */
export function getAtendimentoContent(papel?: string | null): AtendimentoManagerContent {
  return ATENDIMENTO_MANAGER_CONTENTS[normalizePapelAtendimento(papel)]
}
