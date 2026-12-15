import { useEffect, useState } from 'react'
import { perfilService, type TecnicoSugerido } from '@/services/perfils/perfil.service'

const paraSugerido = (id: string, nome: string): TecnicoSugerido => ({
  id,
  nome,
  pontos: 0,
  emCurso: 0,
  capacidadeMax: 5,
  lotado: false,
  motivo: 'lista simples (sugestão indisponível)',
  sugerido: false,
})

/**
 * Sugestão ordenada de técnicos para a triagem (passo 5 do matching).
 * Re-busca quando serviço/categoria mudam. Divide em Sugeridos (match)
 * e Outros (generalistas ou sem match) — nunca esconde ninguém.
 * Fallback: se o endpoint novo falhar (API desatualizada), usa a lista
 * simples para a triagem não ficar bloqueada — e expõe `erro` para avisar.
 */
export function useTecnicosSugeridos(tipoServico?: string, categoria?: string) {
  const [tecnicos, setTecnicos] = useState<TecnicoSugerido[]>([])
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setErro(null)
    perfilService
      .sugerirTecnicos(tipoServico || undefined, categoria || undefined)
      .then((r) => { if (!cancelled) setTecnicos(Array.isArray(r) ? r : []) })
      .catch(async () => {
        // Endpoint novo pode não existir na API a correr → fallback simples
        try {
          const simples = await perfilService.perfilAllbyPapel('tecnico')
          if (!cancelled) {
            setTecnicos((Array.isArray(simples) ? simples : []).map((t: { id: string; nome: string }) => paraSugerido(t.id, t.nome)))
            setErro('Sugestão indisponível (atualize a API) — lista simples')
          }
        } catch {
          if (!cancelled) {
            setTecnicos([])
            setErro('Sem técnicos — verifique a API e a sessão')
          }
        }
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [tipoServico, categoria])

  return {
    tecnicos,
    sugeridos: tecnicos.filter((t) => t.sugerido),
    outros: tecnicos.filter((t) => !t.sugerido),
    loading,
    erro,
  }
}
