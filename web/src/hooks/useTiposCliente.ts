import { useState, useCallback } from 'react'
import { catalogoService } from '@/services/catalogos/catalogos.service'
import type { Type } from '@/services/catalogos/type'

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
      const tipos = await catalogoService.getDefaultTiposCliente()
      if (Array.isArray(tipos) && tipos.length > 0) {
        setTiposCliente(tipos.map((tipo) => ({ codigo: tipo.codigo, nome: tipo.nome })))
        return
      }
      throw new Error('empty')
    } catch {
      setTiposCliente([
        { codigo: 'empresa', nome: 'Empresa' },
        { codigo: 'clinica', nome: 'Clínica' },
        { codigo: 'escola', nome: 'Escola' },
        { codigo: 'centro_formacao', nome: 'Centro de Formação' },
        { codigo: 'escritorio', nome: 'Escritório' },
        { codigo: 'loja', nome: 'Loja' },
        { codigo: 'espaco_comercial', nome: 'Espaço Comercial' },
        { codigo: 'instituicao', nome: 'Instituição' },
        { codigo: 'outro', nome: 'Outro' },
      ])
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { tiposCliente, isLoading, carregarTipos }
}
