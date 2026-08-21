
import type {  StatsCliente } from "./cliente.type"



export const ClienteStats=()=>{
    const stats :StatsCliente= {
        total:0,
        clienteComConta:0,
        clientSemConta:0,
        mediaSatisfacao:0.5
    }

    
    return <>
        {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Total</p>
          <strong className="mt-1 block text-2xl text-ink">{stats.total}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Não Cadastrados</p>
          <strong className="mt-1 block text-2xl text-blue-600">{stats.clientSemConta}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Cadastrados</p>
          <strong className="mt-1 block text-2xl text-green-600">{stats.clienteComConta}</strong>
        </div>
        <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Satisfação</p>
          <strong className="mt-1 block text-2xl text-ink">
            {stats.mediaSatisfacao> 0 ? "Boa": "Pessima"}
          </strong>
        </div>
      </section>
    </>
}