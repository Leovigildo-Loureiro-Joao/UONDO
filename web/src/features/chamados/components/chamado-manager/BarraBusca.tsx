import { MagnifyingGlassIcon, FunnelIcon, ChevronDownIcon } from "@heroicons/react/24/outline"
import { FilterAdvanced } from "./FiltroAdvanced"
import { useState } from "react"
import type { BarraBuscaFilterProps } from "./props.type"



export const BarraBuscaFilter=({filtros,setFiltros,chamados,mapaTecnicos}:BarraBuscaFilterProps)=>{
    const [filtrosAbertos, setFiltrosAbertos] = useState(false)
    return <>
            {/* Barra de Busca e Filtros */}
            <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-[200px]">
                <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                    type="text"
                    placeholder="Buscar por código, cliente ou descrição..."
                    className="w-full rounded-lg border border-line pl-9 pr-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                    value={filtros.busca}
                    onChange={(e) => setFiltros({ ...filtros, busca: e.target.value })}
                    />
                </div>
                </div>
                <button
                onClick={() => setFiltrosAbertos(!filtrosAbertos)}
                className="flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
                >
                <FunnelIcon className="h-4 w-4" />
                Filtros
                <ChevronDownIcon className={`h-4 w-4 transition-transform ${filtrosAbertos ? 'rotate-180' : ''}`} />
                </button>
                <button
                onClick={() => setFiltros({
                    status: [],
                    prioridade: [],
                    servico: [],
                    categoria: [],
                    responsavel: [],
                    busca: ''
                })}
                className="rounded-lg px-4 py-2 text-sm text-muted hover:text-ink"
                >
                Limpar
                </button>
            </div>
    
            {/* Filtros Avançados */}
            <FilterAdvanced chamados={chamados} filtros={filtros} setFiltros={setFiltros} filtrosAbertos={filtrosAbertos} mapaTecnicos={mapaTecnicos} />
            </div>
        </>
}