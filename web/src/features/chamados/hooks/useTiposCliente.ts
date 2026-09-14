import { useState, useCallback } from 'react'
import { tipoClienteService } from '../../../services/catalogos/tipoCliente.service'
import type { Type } from '../../../services/catalogos/type'

/**
 * Application layer - carrega catálogo de tipos de cliente.
 * Isola infra (tipoClienteService) da View.
 */
export function useTiposCliente() {
  const [tiposCliente, setTiposCliente] = useState<Type[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const carregarTipos = useCallback(async () => {
    setIsLoading(true)
    try {
      const tipos = await tipoClienteService.getAll()
      setTiposCliente(tipos.map((tipo) => ({ codigo: tipo.codigo, nome: tipo.nome })))
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { tiposCliente, isLoading, carregarTipos }
}
