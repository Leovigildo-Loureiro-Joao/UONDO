import { motion } from 'motion/react'

const kpis = [
  {
    label: 'Recebidos hoje',
    value: '12',
    note: 'Chamados novos a entrar na triagem.',
  },
  {
    label: 'Em triagem',
    value: '5',
    note: 'Aguardam classificação e prioridade.',
  },
  {
    label: 'Em execução',
    value: '4',
    note: 'Tarefas já atribuídas aos técnicos.',
  },
  {
    label: 'Críticos',
    value: '1',
    note: 'Precisa de resposta imediata.',
  },
]

const queue = [
  {
    code: 'UONDO-CH-0001/2026',
    client: 'Escritório Central',
    service: 'UONDO Network',
    status: 'Recebido',
    priority: 'Crítica',
    assignee: 'Equipa 1',
  },
  {
    code: 'UONDO-CH-0003/2026',
    client: 'Clínica Esperança',
    service: 'UONDO Fix',
    status: 'Em diagnóstico',
    priority: 'Alta',
    assignee: 'Carlos',
  },
  {
    code: 'UONDO-CH-0007/2026',
    client: 'Colégio Futuro',
    service: 'UONDO Care',
    status: 'Aguardando aprovação',
    priority: 'Média',
    assignee: 'Equipa 2',
  },
] as const

const team = [
  {
    name: 'Equipa 1',
    focus: 'Redes e conectividade',
    load: '3 chamados',
  },
  {
    name: 'Equipa 2',
    focus: 'Diagnóstico e suporte local',
    load: '2 chamados',
  },
  {
    name: 'Equipa 3',
    focus: 'Configuração e seguimento',
    load: '1 chamado',
  },
]

const alerts = [
  'Validar o chamado crítico antes do almoço.',
  'Rever o orçamento pendente da Clínica Esperança.',
  'Fechar os relatórios da semana no fim do dia.',
]

const statusStyles: Record<(typeof queue)[number]['status'], string> = {
  Recebido: 'bg-red-500/10 text-red-800 ring-1 ring-red-500/15',
  'Em diagnóstico': 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/20',
  'Aguardando aprovação': 'bg-brand-500/15 text-brand-700 ring-1 ring-brand-500/15',
}

const panelCard =
  'rounded-lg border border-line bg-white/75 p-6 shadow-soft backdrop-blur-xl'

export default function AdminDashboardPage() {
  return (
    <>
      <section className=" grid gap-4 md:grid-cols-4">
        {kpis.map((card, index) => (
          <motion.article
            key={card.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: index * 0.06 }}
            whileHover={{ y: -3 }}
            className={panelCard}
          >
            <p className="m-0 text-xs font-bold uppercase tracking-[0.10em] text-muted">
              {card.label}
            </p>
            <strong className="mt-2 block font-display text-[clamp(1rem,2vw,2rem)] leading-none text-ink">
              {card.value}
            </strong>
            <p className="mt-4 text-xs leading-5 text-muted">{card.note}</p>
          </motion.article>
        ))}
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.85fr)]">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut' }}
          className={panelCard}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                Fila prioritária
              </p>
              <h2 className="mt-2 text-[1rem] font-semibold text-ink">
                Chamados em tratamento
              </h2>
            </div>
            <span className="rounded-full text-xs bg-brand-500/10 px-4 py-2 font-semibold text-brand-700">
              Actualização em tempo real
            </span>
          </div>

          <div className="grid gap-3">
            <table>
              <thead>
               
                <tr style={{ borderBottom: "1px solid #f0f0f0" }} >
            {["Codigo", "Serviço", "Status", "Prioridade","Atribuição"].map((h) => (
              <th
                key={h}
                className='text-xs text-slate-700'
                style={{
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  padding: "0 0px 6px 0px",
                  textAlign: "left",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
              </thead>
              <tbody className='gap-4'>
                   {queue.map((ticket) => (
              <motion.tr
                key={ticket.code}
                whileHover={{ y: -2 }}
                className=" text-xs h-16 bg-brand-50/70 mb-5 "
              >
                <td>
                  <p className="m-0 text-xs text-muted">{ticket.code}</p>
                  <strong className="mt-1 block text-ink">{ticket.client}</strong>
                </td>

                <td>
                  
                  <p className="text-ink font-semibold">{ticket.service}</p>
                </td>

                <td className="xl:self-center">
                  <span
                    className={[
                      'inline-flex min-h-2 items-center justify-center rounded-full px-3 py-1 text-xs font-semibold',
                      statusStyles[ticket.status],
                    ].join(' ')}
                  >
                    {ticket.status}
                  </span>
                </td>

                <td>
                  <strong className="text-ink">{ticket.priority}</strong>
                </td>

                <td>
 
                  <strong className="text-ink">{ticket.assignee}</strong>
                </td>
              </motion.tr>
            ))}
              </tbody>
            </table>
           
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: 'easeOut', delay: 0.05 }}
          className={panelCard}
        >
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Equipa e alertas
            </p>
            <h2 className="mt-2 text-[1.45rem] font-semibold text-ink">
              Capacidade operacional
            </h2>
          </div>

          <div className="mt-5 grid gap-3">
            {team.map((member) => (
              <motion.div
                key={member.name}
                whileHover={{ x: 2 }}
                className="flex items-center justify-between gap-4 rounded-sm border border-line bg-brand-50/70 p-4"
              >
                <div>
                  <strong className="block text-ink">{member.name}</strong>
                  <p className="mt-1 text-sm leading-6 text-muted">{member.focus}</p>
                </div>
                <span className="rounded-full bg-brand-500/10 px-3 py-2 text-sm font-semibold text-brand-700">
                  {member.load}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-6">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              Alertas do dia
            </p>
            <ul className="mt-3 grid gap-2">
              {alerts.map((item) => (
                <li
                  key={item}
                  className="rounded-[1rem] border border-line bg-brand-50/70 p-4 text-sm leading-7 text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      </section>
    </>
  )
}
