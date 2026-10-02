import { useCallback, useEffect, useState } from "react"
import { catalogoService } from "@/services/catalogos/catalogos.service"
import type { Type } from "@/services/catalogos/type"
import { perfilService } from "@/services/perfils/perfil.service"

/**
 * Estado das especialidades do técnico (passo 4 do matching).
 * Partilhado entre a página de criar/editar e (antes) o modal.
 * Trabalha com CODIGOS — o backend resolve para IDs.
 */
export function useTecnicoEspecialidades() {
  const [servicos, setServicos] = useState<Type[]>([])
  const [categorias, setCategorias] = useState<Type[]>([])
  const [servicosCodigos, setServicosCodigos] = useState<string[]>([])
  const [categoriasCodigos, setCategoriasCodigos] = useState<string[]>([])
  const [capacidadeMax, setCapacidadeMax] = useState(5)
  const [loading, setLoading] = useState(false)

  const carregarCatalogos = useCallback(async () => {
    setLoading(true)
    try {
      const [s, c] = await Promise.all([
        catalogoService.getDefaultTiposServico(),
        catalogoService.getDefaultCategoriaProblema(),
      ])
      setServicos(s)
      setCategorias(c)
    } catch {
      // listas vazias mostram "A carregar…" — sem crash
    } finally {
      setLoading(false)
    }
  }, [])

  // Ligações atuais de um técnico (pré-preencher na edição)
  const carregarLigacoes = useCallback(async (perfilId: string) => {
    try {
      const esp = await perfilService.getEspecialidades(perfilId)
      setServicosCodigos(esp.servicosCodigos)
      setCategoriasCodigos(esp.categoriasCodigos)
    } catch {
      // sem ligações = generalista; mantém vazio
    }
  }, [])

  const reset = useCallback((capacidade = 5) => {
    setServicosCodigos([])
    setCategoriasCodigos([])
    setCapacidadeMax(capacidade)
  }, [])

  const toggle = useCallback((codigo: string, lista: string[], set: (v: string[]) => void) => {
    set(lista.includes(codigo) ? lista.filter((x) => x !== codigo) : [...lista, codigo])
  }, [])

  useEffect(() => {
    void carregarCatalogos()
  }, [carregarCatalogos])

  return {
    servicos,
    categorias,
    loading,
    servicosCodigos,
    categoriasCodigos,
    capacidadeMax,
    setServicosCodigos,
    setCategoriasCodigos,
    setCapacidadeMax,
    carregarLigacoes,
    reset,
    toggle,
  }
}
