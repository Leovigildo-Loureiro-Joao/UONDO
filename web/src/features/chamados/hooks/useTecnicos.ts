import { useState, useCallback } from 'react'
import type { UserPerfil } from '@/features/auth/api/types'
import { perfilService } from '@/services/perfils/perfil.service'

/**
 * Application layer - carrega catálogo de tipos de cliente.
 * Isola infra (tipoClienteService) da View.
 */
export function useTecnicosDisponiveis() {
  const [tecnicos, setTenicos] = useState<Omit<UserPerfil,"ativo">[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const carregarTecnicos = useCallback(async () => {
    setIsLoading(true)
    try {
      const tipos = await perfilService.perfilAllbyPapel("tecnico")
      if (Array.isArray(tipos) && tipos.length > 0) {
        setTenicos(tipos.map((tipo) => (tipo)))
        return
      }
      throw new Error('empty')
    } catch {
      setTenicos([
       
      ])
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { tecnicos, isLoading, carregarTecnicos }
}
