import type { Type } from "@/services/catalogos/type"

interface EspecialidadesTecnicoProps {
  servicos: Type[]
  categorias: Type[]
  servicosCodigos: string[]
  categoriasCodigos: string[]
  capacidadeMax: number
  onToggleServico: (codigo: string) => void
  onToggleCategoria: (codigo: string) => void
  onCapacidadeChange: (v: number) => void
  error?: string | null
}

function ListaChecks({
  titulo,
  obrigatorio,
  itens,
  selecionados,
  onToggle,
}: {
  titulo: string
  obrigatorio?: boolean
  itens: Type[]
  selecionados: string[]
  onToggle: (codigo: string) => void
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink">
        {titulo} {obrigatorio && <span className="text-red-500">*</span>}
      </label>
      <div className="mt-1 max-h-56 space-y-1 overflow-y-auto rounded-lg border border-line bg-white p-2">
        {itens.map((item) => (
          <label key={item.codigo} className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-brand-50">
            <input
              type="checkbox"
              checked={selecionados.includes(item.codigo)}
              onChange={() => onToggle(item.codigo)}
              className="h-4 w-4 accent-brand-500"
            />
            {item.nome}
          </label>
        ))}
        {itens.length === 0 && <p className="px-2 py-1 text-xs text-muted">A carregar…</p>}
      </div>
    </div>
  )
}

/**
 * Secção "Especialidades do técnico" — usada na página de criar/editar.
 * Espaço de página (não modal): listas altas + contador + capacidade.
 */
export const EspecialidadesTecnico = ({
  servicos,
  categorias,
  servicosCodigos,
  categoriasCodigos,
  capacidadeMax,
  onToggleServico,
  onToggleCategoria,
  onCapacidadeChange,
  error,
}: EspecialidadesTecnicoProps) => {
  return (
    <div className="space-y-4 overflow-y-scroll max-h-72">
      <div>
        <p className="text-base font-bold text-ink">O que este técnico resolve?</p>
        <p className="text-sm text-muted">
          A triagem usa isto para sugerir o técnico certo. Mínimo 1 serviço.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ListaChecks
          titulo="Tipos de serviço"
          obrigatorio
          itens={servicos}
          selecionados={servicosCodigos}
          onToggle={onToggleServico}
        />
        <ListaChecks
          titulo="Categorias de problema"
          itens={categorias}
          selecionados={categoriasCodigos}
          onToggle={onToggleCategoria}
        />
      </div>
      <div className="flex flex-wrap items-end gap-4">
        <div className="w-full md:w-64">
          <label className="block text-sm font-semibold text-ink">
            Capacidade máx. <span className="font-normal text-muted">(chamados em simultâneo)</span>
          </label>
          <input
            type="number"
            min={1}
            max={20}
            value={capacidadeMax}
            onChange={(e) => onCapacidadeChange(Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
            className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500"
          />
        </div>
        <p className="text-xs text-muted">
          {servicosCodigos.length} serviço(s) · {categoriasCodigos.length} categoria(s) selecionados
        </p>
      </div>
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>}
    </div>
  )
}
