import type { ChamdoManagerContent } from '.'
import { adminContent } from './admin'
import { clienteContent } from './cliente'
import { operadorContent } from './operador'
import { tecnicoContent } from './tecnico'

// ── Mapa central ────────────────────────────────────────────────
// Um único sítio que diz "para cada papel, qual content usar".
// Para criar outra página (ex.: Técnicos, Orçamentos) copia este padrão:
//   1. cria `features/<pagina>/content/<papel>.ts` com o mesmo tipo,
//   2. regista aqui num Record<Papel, Conteudo>,
//   3. expõe um getter com fallback (nunca retorna undefined).
export type PapelChamado = 'administrador' | 'operador' | 'tecnico' | 'cliente'

export const CHAMADO_MANAGER_CONTENTS: Record<PapelChamado, ChamdoManagerContent> = {
  administrador: adminContent,
  operador: operadorContent,
  tecnico: tecnicoContent,
  cliente: clienteContent,
}

/** Normaliza qualquer string vinda do storage/API para um papel válido. */
export function normalizePapelChamado(papel?: string | null): PapelChamado {
  switch ((papel ?? '').toLowerCase().trim()) {
    case 'administrador':
    case 'admin':
      return 'administrador'
    case 'operador':
      return 'operador'
    case 'tecnico':
    case 'técnico':
      return 'tecnico'
    case 'cliente':
      return 'cliente'
    case 'system':
      return 'administrador'
    default:
      return 'cliente'
  }
}

/** Getter com fallback — nunca retorna undefined (evita crash em p.content). */
export function getChamadoManagerContent(papel?: string | null): ChamdoManagerContent {
  return CHAMADO_MANAGER_CONTENTS[normalizePapelChamado(papel)]
}

// ── Helper genérico para as OUTRAS páginas ─────────────────────
// Exemplo de uso numa nova página:
//
//   // features/tecnicos/content/index.ts
//   export interface TecnicosContent { header: {...}; table: {...} }
//   export const TECNICos_CONTENTS: Record<PapelChamado, TecnicosContent> = {...}
//   export const getTecnicosContent = (papel) =>
//     TECNICos_CONTENTS[normalizePapelChamado(papel)]
//
// Ou, para páginas sem variação por papel, usa definePageContent para
// manter o mesmo formato (autocomplete + type-check):
export function definePageContent<T>(content: T): T {
  return content
}
