import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { RxPerson } from 'react-icons/rx'
import { LuBriefcase, LuMessageCircleWarning, LuMessageSquare, LuPaperclip } from 'react-icons/lu'
import { FiSend, FiRotateCcw, FiDownload, FiX, FiFileText } from 'react-icons/fi'
import { LuHistory } from 'react-icons/lu'
import TicketBlock from './TicketBlock'
import FormField from './FormField'
import ClientTypeSelector from './ClientTypeSelector'
import UrgenciaSelector from './UrgenciaSelector'
import { chamadoService } from '../../api/services/chamados/chamado.service'
import { tipoClienteService } from '../../api/services/catalogos/tipoCliente.service'
import type { Type } from '../../api/services/catalogos/type'

const CACHE_KEY = 'uondo_solicitante_cache'

const solicitanteFields = [
  { name: 'nome', label: 'Nome completo', type: 'text', placeholder: 'Digite seu nome completo' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'exemplo@empresa.com' },
  { name: 'empresa', label: 'Empresa', type: 'text', placeholder: 'Nome da empresa' },
  { name: 'localizacao', label: 'Localização', type: 'text', placeholder: 'Escritório principal, sala TI, filial Luanda' },
]

// regex permissivo Angola: +244 opcional, 9 ou 2 + 8 dígitos, aceita espaços/traços — valida após limpar não-dígitos
const PHONE_REGEX_STRICT = /^(\+244)?[92]\d{8}$/
function isPhoneValid(v: string) {
  const digits = v.replace(/\D/g, '')
  const normalized = digits.startsWith('244') ? digits.slice(3) : digits
  if (normalized.length === 0) return true // vazio deixa required nativo cuidar
  return PHONE_REGEX_STRICT.test(normalized) || /^\+?[0-9\s\-\(\)]{9,20}$/.test(v)
}
function phoneHint(v: string) {
  if (!v) return ''
  const digits = v.replace(/\D/g, '')
  const normalized = digits.startsWith('244') ? digits.slice(3) : digits
  if (PHONE_REGEX_STRICT.test(normalized)) return ''
  if (normalized.length > 0 && normalized.length < 9) return 'Número curto — ex: +244 923 000 000'
  if (normalized.length === 9 && !/^[92]/.test(normalized)) return 'Em Angola móveis começam com 9 e fixos com 2'
  return 'Formato livre aceite — confirme se está correto'
}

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
  const [tipoCliente, setTiposCliente] = useState<Type[]>([])
  const [telefone, setTelefone] = useState('')
  const [telefoneTouched, setTelefoneTouched] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
    

  useEffect(() => {
    const data = loadCache()
    if (Object.keys(data).length > 0) {
      setCached(data)
      setHasCache(true)
      if (data.telefone) setTelefone(data.telefone)
    }
    CarregarDados()
  }, [])

  async function CarregarDados() {
    const tipos = await tipoClienteService.getAll();
    setTiposCliente( tipos.map((tipo) => ({
      codigo:tipo.codigo,
      nome:tipo.nome
    })))


  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form as any)
    // garante telefone controlado mesmo se user não tocou
    data.set('telefone', telefone || (data.get('telefone') as string) || '')
    const solicitante: Record<string, string> = {}
    solicitanteFields.forEach((f) => {
      const val = data.get(f.name) as string
      if (val) solicitante[f.name] = val
    })
    const tel = data.get('telefone') as string
    if (tel) solicitante['telefone'] = tel
    data.set("categoriaProblema","cliente")
    // anexos vêm do state (acumula a cada arraste)
    // limpa entradas antigas do input e adiciona do state
    data.delete('anexos')
    files.forEach((f) => data.append('anexos', f))
    saveCache(solicitante)
    const result: any = await chamadoService.abrirChamado(data)

    if (result?.acessToken && result?.codigo) {
      sessionStorage.setItem(`uondo:chamado:${result.codigo}`, JSON.stringify({ acessToken: result.acessToken }))
    }
    navigate(`/sucesso?codigo=${result?.codigo ?? ''}`,{
      state: { codigo: result?.codigo, acessToken: result?.acessToken }
    })
  }

  const addFiles = (newFiles: FileList | File[]) => {
    const arr = Array.from(newFiles)
    // evita duplicados por nome+tamanho e acumula a cada arraste
    setFiles((prev) => {
      const map = new Map(prev.map((f) => [`${f.name}-${f.size}`, f]))
      arr.forEach((f) => map.set(`${f.name}-${f.size}`, f))
      return Array.from(map.values())
    })
  }

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleReset = () => {
    localStorage.removeItem(CACHE_KEY)
    setCached({})
    setHasCache(false)
    setFiles([])
    setTelefone('')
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
          {/* Telefone com regex permissivo - permite falha mas avisa */}
          <div className="flex flex-col gap-2 flex-1 min-w-[180px]">
            <label className="text-sm font-semibold text-ink">
              Telefone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="telefone"
              placeholder="+244 900 000 000"
              required
              inputMode="tel"
              value={telefone || cached['telefone'] || ''}
              onChange={(e) => setTelefone(e.target.value)}
              onBlur={() => setTelefoneTouched(true)}
              pattern="^\+?[0-9\s\-\(\)]{9,20}$"
              title="Ex: +244 923 000 000 — aceita 9 dígitos (móvel 9xx / fixo 2xx)"
              className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${telefoneTouched && telefone && !isPhoneValid(telefone) ? 'border-amber-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20' : 'border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'}`}
            />
            {telefoneTouched && telefone && !isPhoneValid(telefone) ? (
              <span className="text-xs text-amber-600">{phoneHint(telefone)} — vamos aceitar, mas confirme.</span>
            ) : (
              <span className="text-xs text-muted">Aceita +244, espaços e traços. Ex: 923 000 000</span>
            )}
          </div>
          <FormField as="select" labelText="Que tipo de negócio você tem?" name="tipoCliente" required>
            <option value="">Selecione</option>
            {
              tipoCliente.map((tipo)=>(
                <option key={tipo.codigo} value={tipo.codigo}>{tipo.nome}</option>
              ))
            }
            </FormField>
        </div>
        <p className="text-xs text-muted mt-2">Ajuda a triagem a entender o contexto (ex.: clínica, escola, loja). Se não souber, escolha "Outro".</p>
      </TicketBlock>

      <TicketBlock stepNumber={2} title="Como prefere ser atendido?" icon={LuBriefcase}>
        <p className="text-sm text-muted -mt-2 mb-2">Escolha a forma mais cómoda. Pode ser alterado pela equipa na triagem.</p>
        <div className="flex flex-col gap-6">
          <ClientTypeSelector />
        </div>
      </TicketBlock>

      <TicketBlock stepNumber={3} title="Descrição do problema" icon={LuMessageSquare}>
        <FormField
          labelText="Descreva o problema com o máximo de detalhes possível"
          as="textarea"
          name="descricaoProblema"
          rows={7}
          placeholder="Explique o que aconteceu, quando começou e como podemos reproduzir o problema..."
          required
        />
      </TicketBlock>

      <TicketBlock stepNumber={4} title="O quanto isso está a atrapalhar?" icon={LuMessageCircleWarning}>
        <p className="text-sm text-muted -mt-2 mb-2">Não é a prioridade técnica final — é só para a triagem entender o impacto. Seja sincero.</p>
        <UrgenciaSelector />
      </TicketBlock>


      <TicketBlock stepNumber={5} title="Anexos" icon={LuPaperclip}>
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files) }}
          className={`flex flex-col gap-4 rounded-xl border-2 border-dashed p-6 transition-all ${isDragging ? 'border-brand-500 bg-brand-50/50' : 'border-line bg-white hover:border-brand-500 hover:bg-brand-50/30'}`}
        >
          <motion.label
            whileHover={{ scale: 1.005 }}
            className="flex flex-col items-center justify-center gap-3 cursor-pointer"
          >
            <input
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx"
              className="sr-only"
              onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.currentTarget.value = '' }}
            />
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-brand-50 text-brand-500">
              <FiDownload/>
            </div>
            <div className="text-center">
              <strong className="text-base text-ink block">
                Arraste ficheiros ou clique para anexar
              </strong>
              <small className="text-sm text-muted">JPG, PNG, PDF, DOC, DOCX — cada arraste adiciona à lista</small>
            </div>
          </motion.label>

          {files.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 pt-2">
              {files.map((file, idx) => {
                const isImg = file.type.startsWith('image/')
                const url = isImg ? URL.createObjectURL(file) : null
                return (
                  <div key={`${file.name}-${idx}`} className="relative group rounded-xl border border-line bg-offwhite overflow-hidden">
                    {isImg && url ? (
                      <img src={url} alt={file.name} className="w-full h-28 object-cover" onLoad={(e) => URL.revokeObjectURL((e.target as HTMLImageElement).src)} />
                    ) : (
                      <div className="w-full h-28 flex flex-col items-center justify-center gap-2 p-3 text-steel">
                        <FiFileText size={28} />
                        <span className="text-xs text-center line-clamp-2 px-1">{file.name}</span>
                      </div>
                    )}
                    <div className="px-2 py-1.5 bg-white border-t border-line">
                      <p className="text-xs font-medium text-ink truncate" title={file.name}>{file.name}</p>
                      <p className="text-[10px] text-muted">{(file.size / 1024).toFixed(0)} KB</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      aria-label={`Remover ${file.name}`}
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-carbon text-white flex items-center justify-center shadow-lift hover:bg-red-600 transition-colors"
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
          {files.length > 0 && <p className="text-xs text-muted text-center">{files.length} ficheiro(s) selecionado(s) — clique no X para remover</p>}
        </div>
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
