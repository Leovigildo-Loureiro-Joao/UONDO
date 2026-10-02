import type { SidebarContent } from '.'
import { adminSidebarContent } from './admin'
import { operadorSidebarContent } from './operador'
import { tecnicoSidebarContent } from './tecnico'

export type PapelSidebar = 'administrador' | 'operador' | 'tecnico'

export const SIDEBAR_CONTENTS: Record<PapelSidebar, SidebarContent> = {
  administrador: adminSidebarContent,
  operador: operadorSidebarContent,
  tecnico: tecnicoSidebarContent,
}

export function normalizePapelSidebar(papel?: string | null): PapelSidebar {
  switch ((papel ?? '').toLowerCase().trim()) {
    case 'administrador':
    case 'admin':
    case 'system':
      return 'administrador'
    case 'operador':
      return 'operador'
    case 'tecnico':
    case 'técnico':
      return 'tecnico'
    default:
      return 'operador'
  }
}

export function getSidebarContent(papel?: string | null): SidebarContent {
  return SIDEBAR_CONTENTS[normalizePapelSidebar(papel)]
}
