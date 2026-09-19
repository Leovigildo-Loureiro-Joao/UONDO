// Modal de Edição de Usuário
const ModalUsuario = ({
  isOpen,
  onClose,
  usuario,
  onSave
}: {
  isOpen: boolean
  onClose: () => void
  usuario?: ConfiguracaoUsuario
  onSave: (data: Partial<ConfiguracaoUsuario>) => void
}) => {
  const [formData, setFormData] = useState<Partial<ConfiguracaoUsuario>>({
    nome: '',
    email: '',
    papel: 'Técnico',
    permissoes: [],
    status: 'ativo'
  })

  useEffect(() => {
    if (usuario) {
      setFormData(usuario)
    }
  }, [usuario])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">
            {usuario ? 'Editar Usuário' : 'Novo Usuário'}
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
          <div>
            <label className="block text-sm font-semibold text-ink">Nome *</label>
            <input
              type="text"
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.nome || ''}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Email *</label>
            <input
              type="email"
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Papel *</label>
            <select
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.papel || 'Técnico'}
              onChange={(e) => setFormData({ ...formData, papel: e.target.value })}
              required
            >
              <option value="Administrador">Administrador</option>
              <option value="Técnico">Técnico</option>
              <option value="Operador">Operador</option>
              <option value="Cliente">Cliente</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-ink">Status</label>
            <select
              className="mt-1 w-full rounded-lg border border-line px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
              value={formData.status || 'ativo'}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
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
              {usuario ? 'Salvar' : 'Criar'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}