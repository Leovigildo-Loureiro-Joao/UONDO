import { catalogoService } from "@/services/catalogos/catalogos.service"
import type { Type } from "@/services/catalogos/type"
import { useCallback, useState } from "react"

// Cache partilhado entre montagens: evita 4x GET /default/* por cada
// montagem de TableChamados e elimina o loop infinito anterior
// (defaults recriado a cada setState porque os estados estavam nas deps).
type DefaultsCache = {
    statuses: Type[]
    prioridades: Type[]
    servicos: Type[]
    categorias: Type[]
}

let defaultsCache: DefaultsCache | null = null
let defaultsInflight: Promise<DefaultsCache> | null = null

async function fetchDefaults(): Promise<DefaultsCache> {
    if (defaultsCache) return defaultsCache
    if (!defaultsInflight) {
        defaultsInflight = Promise.all([
            catalogoService.getDefaultChamadoEstado(),
            catalogoService.getDefaultChamadoPrioridade(),
            catalogoService.getDefaultTiposServico(),
            catalogoService.getDefaultCategoriaProblema(),
        ])
            .then(([statuses, prioridades, servicos, categorias]) => {
                defaultsCache = { statuses, prioridades, servicos, categorias }
                return defaultsCache
            })
            .finally(() => {
                defaultsInflight = null
            })
    }
    return defaultsInflight
}

export function useDefaults(){
    const [statuses,setStatusUses] = useState<Type[]>(() => defaultsCache?.statuses ?? [])
    const [prioridades,setPrioridades] = useState<Type[]>(() => defaultsCache?.prioridades ?? [])
    const [servicos,setServicos] = useState<Type[]>(() => defaultsCache?.servicos ?? [])
    const [categorias,setCategorias] = useState<Type[]>(() => defaultsCache?.categorias ?? [])

    // Estável: deps [] — já não muda a cada setState, logo
    // useEffect(()=>defaults(),[defaults]) corre UMA vez e não em loop.
    const defaults = useCallback(async (): Promise<void>=> {
        const cached = await fetchDefaults()
        setStatusUses(cached.statuses)
        setPrioridades(cached.prioridades)
        setServicos(cached.servicos)
        setCategorias(cached.categorias)
    },[])

    return {
        defaults,
        statuses,
        prioridades,
        servicos,
        categorias
    }
}
