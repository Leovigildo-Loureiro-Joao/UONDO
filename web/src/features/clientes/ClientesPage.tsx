import { useState } from 'react'
import { motion } from 'motion/react'
import { LuPlus, LuSearch } from 'react-icons/lu'
import { ModalLayout } from '@/layouts/public/ModalLayout'
import { clientesIniciais } from './cliente.mock'
import type { ClienteNewFormState } from '@/components/clientes/cliente.type'
import NovoClienteForm from '@/components/clientes/NovoClienteForm'
import { ClientTable } from '@/components/clientes/ClienteTable'
import { ClienteStats } from '@/components/clientes/ClienteStats'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

const EMPTY_FORM: ClienteNewFormState = { nome: '', contacto: '', email: '', telefone: '', localizacao: '' }

export default function ClientesPage() {
  const [clientes, setClientes] = useState(clientesIniciais)
  const [search, setSearch] = useState('')
  const [modalCli, setModalCli] = useState(false)
  const [form, setForm] = useState<ClienteNewFormState>(EMPTY_FORM)



  const handleChange = (field: keyof ClienteNewFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleAdd = () => {
    if (!form.nome.trim()) return
    setClientes((prev) => [...prev, { id: Date.now(), ...form }])
    setForm(EMPTY_FORM)
    setModalCli(false)
  }

  return (
    <div className="space-y-4">
       {/* Cabeçalho */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Clientes e Leads
          </h1>
          <p className="mt-1 text-muted">
            Registro detalhado de clientes e analises de oportunidades
          </p>
        </div>
        <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setModalCli(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-lift transition hover:bg-brand-600"
            >
            <LuPlus size={16} />
            Novo cliente
          </motion.button>
        </div>
      </header>
      <ClienteStats/>
      {/* Barra de Busca e Filtros */}
      <div className="rounded-lg border border-line bg-white/75 p-4 shadow-soft">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Buscar por código, cliente, diagnóstico..."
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
              tecnico: [],
              status: [],
              tipoServico: [],
              prioridade: [],
              busca: ''
            })}
            className="rounded-lg px-4 py-2 text-sm text-muted hover:text-ink"
          >
            Limpar
          </button>
        </div>

        {/* Filtros Avançados */}
        {filtrosAbertos && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</label>
              <div className="mt-2 space-y-1">
                {opcoesTecnicos.map(tecnico => (
                  <label key={tecnico} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.tecnico.includes(tecnico)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, tecnico: [...filtros.tecnico, tecnico] })
                        } else {
                          setFiltros({ ...filtros, tecnico: filtros.tecnico.filter(t => t !== tecnico) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {tecnico}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Status</label>
              <div className="mt-2 space-y-1">
                {opcoesStatus.map(status => (
                  <label key={status} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.status.includes(status)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, status: [...filtros.status, status] })
                        } else {
                          setFiltros({ ...filtros, status: filtros.status.filter(s => s !== status) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {status === 'em_andamento' ? 'Em Andamento' :
                     status === 'pausado' ? 'Pausado' :
                     status === 'concluido' ? 'Concluído' : 'Cancelado'}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</label>
              <div className="mt-2 space-y-1">
                {opcoesServicos.map(servico => (
                  <label key={servico} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.tipoServico.includes(servico)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, tipoServico: [...filtros.tipoServico, servico] })
                        } else {
                          setFiltros({ ...filtros, tipoServico: filtros.tipoServico.filter(s => s !== servico) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {servico}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</label>
              <div className="mt-2 space-y-1">
                {opcoesPrioridades.map(prioridade => (
                  <label key={prioridade} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.prioridade.includes(prioridade)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFiltros({ ...filtros, prioridade: [...filtros.prioridade, prioridade] })
                        } else {
                          setFiltros({ ...filtros, prioridade: filtros.prioridade.filter(p => p !== prioridade) })
                        }
                      }}
                      className="rounded border-line text-brand-500 focus:ring-brand-500"
                    />
                    {prioridade}
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
      

      <ModalLayout show={modalCli} onClose={() => setModalCli(false)} title="Novo cliente">
        <NovoClienteForm form={form} onChange={handleChange} onSubmit={handleAdd} />
      </ModalLayout>
     
      <ClientTable clientes={clientes} search={search}/>
      
    </div>
  )
}
