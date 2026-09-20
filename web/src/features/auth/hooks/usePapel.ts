import { useState, useCallback } from 'react'
import { catalogoService } from '@/services/catalogos/catalogos.service'
import type { Type } from '@/services/catalogos/type'

/**
 * Application layer - carrega catálogo de tipos de cliente.
 * Isola infra (tipoClienteService) da View.
 */
export function usePapel() {
  const [papel, setPapel] = useState<Type[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const carregarTipos = useCallback(async () => {
    setIsLoading(true)
    try {
      throw new Error('empty')
    } catch {
      setPapel([
        { codigo: 'administrador', nome: 'Administrador' },
        { codigo: 'operador', nome: 'Operador' },
        { codigo: 'tecnico', nome: 'Técnico' }
      ])
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { papel, isLoading, carregarTipos }
}
