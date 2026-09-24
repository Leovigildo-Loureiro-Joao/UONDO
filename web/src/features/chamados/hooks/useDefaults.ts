import { catalogoService } from "@/services/catalogos/catalogos.service"
import type { Type } from "@/services/catalogos/type"
import { useCallback, useState } from "react"

export function useDefaults(){
    const [statuses,setStatusUses] = useState<Type[]>([])
    const [prioridades,setPrioridades] = useState<Type[]>([])
    const [servicos,setServicos] = useState<Type[]>([])
    const [categorias,setCategorias] = useState<Type[]>([])

    const defaults = useCallback(async (): Promise<void>=> {
        setStatusUses(await catalogoService.getDefaultChamadoEstado())
        setPrioridades( await catalogoService.getDefaultChamadoPrioridade())
        setServicos( await catalogoService.getDefaultTiposServico())
        setCategorias( await catalogoService.getDefaultCategoriaProblema())
    },[statuses,prioridades,servicos,categorias])

    return {
        defaults,
        statuses,
        prioridades,
        servicos,
        categorias
    }
}