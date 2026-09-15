import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { chamadoService } from '@/features/chamados/api/chamado.service'

const solicitanteFields = [
  { name: 'nome' },
  { name: 'email' },
  { name: 'empresa' },
  { name: 'localizacao' },
] as const

type UseAbrirChamadoParams = {
  telefone: string
  files: File[]
  saveCache: (data: Record<string, string>) => void
}

/**
 * Caso de uso: abrir chamado.
 * - Monta FormData (telefone, categoria, anexos)
 * - Persiste cache do solicitante
 * - Chama infra (chamadoService)
 * - Persiste sessão e navega
 *
 * View apenas chama submit(formElement).
 */
export function useAbrirChamado({ telefone, files, saveCache }: UseAbrirChamadoParams) {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = useCallback(
    async (form: HTMLFormElement) => {
      setIsSubmitting(true)
      setError(null)
      try {
        const data = new FormData(form as never)

        data.set('telefone', telefone || (data.get('telefone') as string) || '')

        const solicitante: Record<string, string> = {}
        solicitanteFields.forEach((f) => {
          const val = data.get(f.name) as string
          if (val) solicitante[f.name] = val
        })
        const tel = data.get('telefone') as string
        if (tel) solicitante['telefone'] = tel

        data.set('categoriaProblema', 'cliente')
        data.delete('anexos')
        files.forEach((f) => data.append('anexos', f))

        saveCache(solicitante)

        const result: { acessToken?: string; codigo?: string } = await chamadoService.abrirChamado(data)

        if (result?.acessToken && result?.codigo) {
          sessionStorage.setItem(`uondo:chamado:${result.codigo}`, JSON.stringify({ acessToken: result.acessToken }))
        }

        navigate(`/sucesso?codigo=${result?.codigo ?? ''}`, {
          state: { codigo: result?.codigo, acessToken: result?.acessToken },
        })

        return result
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'Falha ao abrir chamado'
        setError(msg)
        throw e
      } finally {
        setIsSubmitting(false)
      }
    },
    [telefone, files, saveCache, navigate],
  )

  return { submit, isSubmitting, error }
}
