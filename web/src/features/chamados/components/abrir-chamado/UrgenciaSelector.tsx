import { useState } from 'react'
import { motion } from 'motion/react'

type UrgenciaNivel = 'posso_esperar' | 'atrapalha' | 'parou_tudo'

const opcoes: { id: UrgenciaNivel; label: string; desc: string; value: string }[] = [
  { id: 'posso_esperar', label: 'Posso esperar', desc: 'Não impede o trabalho, pode ser agendado', value: 'Posso esperar — sem impacto imediato' },
  { id: 'atrapalha', label: 'Está a atrapalhar', desc: 'Consigo trabalhar mas com dificuldade', value: 'Está a atrapalhar o meu trabalho' },
  { id: 'parou_tudo', label: 'Parou tudo — urgente', desc: 'Não consigo trabalhar, preciso de ajuda agora', value: 'Parou tudo — urgente' },
]

export default function UrgenciaSelector() {
  const [selected, setSelected] = useState<UrgenciaNivel>('atrapalha')
  const [detalhe, setDetalhe] = useState('')

  const urgenciaValue = selected ? `${opcoes.find(o=>o.id===selected)?.value}${detalhe ? ` | Detalhe: ${detalhe}` : ''}` : ''

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-3">
        {opcoes.map((op) => {
          const isActive = selected === op.id
          return (
            <motion.label
              key={op.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col gap-1 transition-all ${isActive ? 'border-carbonlight bg-carbonlight/5 shadow-lift' : 'border-line bg-white hover:border-sage/50'}`}
            >
              <input
                type="radio"
                name="urgenciaNivel"
                value={op.id}
                checked={isActive}
                onChange={() => setSelected(op.id)}
                className="sr-only"
              />
              <span className={`text-sm font-bold ${isActive ? 'text-carbonlight' : 'text-ink'}`}>{op.label}</span>
              <span className="text-xs text-muted leading-snug">{op.desc}</span>
            </motion.label>
          )
        })}
      </div>

      {/* campo real enviado ao backend - concatena nível + detalhe */}
      <input type="hidden" name="urgenciaRelatada" value={urgenciaValue} />

      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-muted uppercase tracking-wide">
          Quer detalhar? <span className="normal-case font-normal">(opcional)</span>
        </label>
        <textarea
          value={detalhe}
          onChange={(e) => setDetalhe(e.target.value)}
          rows={2}
          placeholder="Ex.: acontece desde ontem às 9h, afeta 3 computadores da sala..."
          className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-carbonlight focus:outline-none focus:ring-2 focus:ring-carbonlight/20"
        />
        <span className="text-xs text-muted">Se escolher "Parou tudo", descreva o impacto para priorizarmos melhor na triagem.</span>
      </div>
    </div>
  )
}
