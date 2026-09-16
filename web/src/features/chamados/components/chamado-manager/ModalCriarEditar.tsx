import { scale, animate,motion } from "motion/react"
import { useState, useEffect } from "react"
import type { Chamado } from "../../api/type"
import { XMarkIcon } from "@heroicons/react/24/outline"

export const ModalChamado = ({ 
  isOpen, 
  onClose, 
  chamado,
  onSave 
}: { 
  isOpen: boolean
  onClose: () => void
  chamado?: Chamado
  onSave: (data: Partial<Chamado>) => void
}) => {
  const [formData, setFormData] = useState<Partial<Chamado>>({
    cliente: '',
    servico: '',
    categoria: '',
    prioridade: 'Média',
    descricao: '',
    responsavel: ''
  })

  useEffect(() => {
    if (chamado) {
      setFormData(chamado)
    }
  }, [chamado])

  if (!isOpen) return null

  return <>
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">
            {chamado ? 'Editar Chamado' : 'Novo Chamado'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted hover:bg-brand-50 hover:text-ink"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form className="mt-4 space-y-4" onSubmit={(e) => {
          e.preventDefault()
          onSave(formData)
        }}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-ink">Cliente *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.cliente}
                onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                required
              >
                <option value="">Selecione...</option>
                <option value="Escritório Central">Escritório Central</option>
                <option value="Clínica Esperança">Clínica Esperança</option>
                <option value="Colégio Futuro">Colégio Futuro</option>
                <option value="Loja Tech Center">Loja Tech Center</option>
                <option value="Escola Primária">Escola Primária</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Serviço *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.servico}
                onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                required
              >
                <option value="">Selecione...</option>
                <option value="UONDO Network">UONDO Network</option>
                <option value="UONDO Fix">UONDO Fix</option>
                <option value="UONDO Care">UONDO Care</option>
                <option value="UONDO Cloud">UONDO Cloud</option>
                <option value="UONDO Security">UONDO Security</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Categoria</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
              >
                <option value="">Selecione...</option>
                <option value="Rede">Rede</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Segurança">Segurança</option>
                <option value="Cloud">Cloud</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink">Prioridade *</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.prioridade}
                onChange={(e) => setFormData({ ...formData, prioridade: e.target.value })}
                required
              >
                <option value="Crítica">⚠️ Crítica</option>
                <option value="Alta">🔶 Alta</option>
                <option value="Média">🟡 Média</option>
                <option value="Baixa">🟢 Baixa</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Técnico Responsável</label>
              <select
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                value={formData.responsavel}
                onChange={(e) => setFormData({ ...formData, responsavel: e.target.value })}
              >
                <option value="">Não atribuído</option>
                <option value="Carlos">Carlos</option>
                <option value="Ana">Ana</option>
                <option value="Pedro">Pedro</option>
                <option value="Equipa 1">Equipa 1</option>
                <option value="Equipa 2">Equipa 2</option>
                <option value="Equipa 3">Equipa 3</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-ink">Descrição do Problema *</label>
              <textarea
                className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                rows={4}
                value={formData.descricao}
                onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                required
                placeholder="Descreva detalhadamente o problema..."
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
            >
              {chamado ? 'Salvar Alterações' : 'Criar Chamado'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  
  </>
}