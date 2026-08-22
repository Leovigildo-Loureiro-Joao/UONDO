import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { RxPerson } from 'react-icons/rx'
import { LuBriefcase, LuMessageSquare, LuPaperclip } from 'react-icons/lu'
import { FiSend, FiRotateCcw, FiDownload } from 'react-icons/fi'
import { LuHistory } from 'react-icons/lu'
import TicketBlock from './TicketBlock'
import FormField from './FormField'
import ClientTypeSelector from './ClientTypeSelector'

const CACHE_KEY = 'uondo_solicitante_cache'

const solicitanteFields = [
  { name: 'nome', label: 'Nome completo', type: 'text', placeholder: 'Digite seu nome completo' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'exemplo@empresa.com' },
  { name: 'telefone', label: 'Telefone', type: 'tel', placeholder: '+244 900 000 000' },
  { name: 'empresa', label: 'Empresa', type: 'text', placeholder: 'Nome da empresa' },
]

function loadCache(): Record<string, string> {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveCache(data: Record<string, string>) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(data))
}

export default function TicketForm() {
  const navigate = useNavigate()
  const [cached, setCached] = useState<Record<string, string>>({})
  const [hasCache, setHasCache] = useState(false)

  useEffect(() => {
    const data = loadCache()
    if (Object.keys(data).length > 0) {
      setCached(data)
      setHasCache(true)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const solicitante: Record<string, string> = {}
    solicitanteFields.forEach((f) => {
      const val = data.get(f.name) as string
      if (val) solicitante[f.name] = val
    })
    saveCache(solicitante)
    navigate('/sucesso')
  }

  const handleReset = () => {
    localStorage.removeItem(CACHE_KEY)
    setCached({})
    setHasCache(false)
  }

  return (
    <motion.form
      id="ticketForm"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex-1 min-w-0 bg-white rounded-2xl shadow-soft p-8 flex flex-col gap-8"
    >
      <div className="flex items-center gap-3 pb-2 border-b border-line">
        <div className="w-1.5 h-6 rounded-full bg-carbonlight" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          Dados do chamado
        </span>
        {hasCache && (
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[0.7rem] font-semibold text-brand-700">
            <LuHistory size={12} />
            Últimos dados recuperados
          </span>
        )}
      </div>

      <TicketBlock stepNumber={1} title="Dados do solicitante" icon={RxPerson}>
        <div className="grid grid-cols-2 gap-x-8 gap-y-5">
          {solicitanteFields.map((field) => (
            <FormField
              key={field.name}
              labelText={field.label}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              defaultValue={cached[field.name] || ''}
              required
            />
          ))}
        </div>
      </TicketBlock>

      <TicketBlock stepNumber={2} title="Dados do atendimento" icon={LuBriefcase}>
        <div className="flex flex-col gap-6">
          <ClientTypeSelector />

          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            <FormField as="select" labelText="Categoria do problema" name="categoria" required>
              <option value="">Selecione a categoria</option>
              <option value="Rede">Rede</option>
              <option value="Computador">Computador</option>
              <option value="Impressão">Impressão</option>
              <option value="CCTV">CCTV</option>
              <option value="Software">Software</option>
              <option value="Email corporativo">Email corporativo</option>
            </FormField>

            <FormField as="select" labelText="Prioridade" name="prioridade" required>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
              <option value="Baixa">Baixa</option>
            </FormField>

            <FormField
              labelText="Equipamento / Setor afetado"
              type="text"
              name="equipamento"
              placeholder="Ex.: Computador, impressora, rede, sala técnica"
              required
            />

            <FormField
              labelText="Localização"
              type="text"
              name="localizacao"
              placeholder="Ex.: Escritório principal, sala TI, filial Luanda"
              required
            />
          </div>
        </div>
      </TicketBlock>

      <TicketBlock stepNumber={3} title="Descrição do problema" icon={LuMessageSquare}>
        <FormField
          labelText="Descreva o problema com o máximo de detalhes possível"
          as="textarea"
          name="descricao"
          rows={7}
          placeholder="Explique o que aconteceu, quando começou e como podemos reproduzir o problema..."
          required
        />
      </TicketBlock>

      <TicketBlock stepNumber={4} title="Anexos" icon={LuPaperclip}>
        <motion.label
          whileHover={{ scale: 1.005 }}
          className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-line rounded-xl py-10 px-6 cursor-pointer hover:border-brand-500 hover:bg-brand-50/30 transition-all duration-200"
        >
          <input type="file" multiple className="sr-only" />
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-brand-50 text-brand-500">
            <FiDownload/>
          </div>
          <div className="text-center">
            <strong className="text-base text-ink block">
              Arraste ficheiros ou clique para anexar imagens/documentos
            </strong>
            <small className="text-sm text-muted">Formatos suportados: JPG, PNG, PDF, DOC, DOCX</small>
          </div>
        </motion.label>
      </TicketBlock>

      <label className="flex items-center gap-3 text-base  text-muted cursor-pointer">
        <input type="checkbox" required className="mt-0.5 w-4 h-4 rounded border-line text-carbonlight accent-carbonlight" />
        <span className="leading-relaxed text-sm">
          Confirmo que as informações acima estão corretas e autorizo o
          tratamento dos dados para fins de atendimento.
        </span>
      </label>

      <div className="flex items-center gap-4 pt-2">
        <motion.button
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="inline-flex items-center gap-2.5 bg-carbonlight text-white px-7 py-3.5 rounded-xl text-sm font-bold shadow-lift hover:bg-carbon transition-all duration-200"
        >
          <FiSend size={16} />
          Enviar chamado
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="reset"
          onClick={handleReset}
          className="inline-flex items-center gap-2.5 border border-line bg-white text-ink px-7 py-3.5 rounded-xl text-sm font-bold hover:bg-offwhite hover:border-sage transition-all duration-200"
        >
          <FiRotateCcw size={16} />
          Limpar formulário
        </motion.button>
      </div>
    </motion.form>
  )
}
