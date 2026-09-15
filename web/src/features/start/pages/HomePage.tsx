import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import Dashboard from '@/features/start/components/DashboarMini'
import { RxPerson } from 'react-icons/rx'
import { FaPlusCircle } from 'react-icons/fa'
import { GrSecure, GrShieldSecurity } from 'react-icons/gr'
import { IoMdTime } from 'react-icons/io'
import { FiArrowRight } from 'react-icons/fi'
import { abrirChamado, abrirChamadoWebp } from '@/assets'
import SupportSections from '@/features/start/components/SupportSection,'

const sectionHeading =
  'font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.98] tracking-[-0.05em]'
const buttonBase =
  'inline-flex min-h-12 items-center justify-center rounded-md border px-5 py-3 font-semibold transition'

function HomePage() {
  return (
      <main id="inicio" className="space-y-12 hero-section">
        <section className="flex items-center justify-around mt-10 h-screen">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className={`${sectionHeading} max-w-[20ch] text-ink font-bold`}>
                Suporte tecnológico estruturado.
              </h1>
              <p className="max-w-[32rem] text-base leading-7 text-carbon sm:text-lg">
                Abra chamados de suporte técnico online. Clientes com plano mensal têm
                atendimento prioritário, histórico organizado e acompanhamento
                especializado.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row ">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#showcase"
                className={`${buttonBase} border-transparent bg-brand-500 text-white shadow-lift`}
              >
                <FaPlusCircle size={20} className="mr-5" />
                Abrir atendimento avulso
              </motion.a>
             <Link to={"/auth"}>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`${buttonBase} border-brand-500 bg-white/80 text-ink shadow-lift hover:bg-brand-50`}
              >
                <RxPerson size={20} className="mr-5" />
                Entrar como cliente
              </motion.a>
             </Link>
            </div>
            <div className='flex gap-5'>
              <div className="flex items-center gap-2 mb-2">
              < GrShieldSecurity className="text-[1.4rem]"/>  Atendimento profissional
              </div>
              <div className="flex items-center gap-2 mb-2">
              <GrSecure className="text-[1.4rem]"/>  Dados seguros
              </div>
              <div className="flex items-center gap-2 mb-2">
                <IoMdTime className="text-[1.4rem]"/> Transparencia no processo
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: 'easeOut' }}
            className="space-y-6"
          >
            <Dashboard />
          </motion.div>
        </section>

        <SupportSections/>

        <motion.section
          id="abrir_chamado"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.44, ease: 'easeOut' }}
          className="relative mx-auto overflow-hidden rounded-[2rem]"
        >
          {/* imagem de fundo - webp otimizada com fallback jpg */}
          <picture>
            <source srcSet={abrirChamadoWebp} type="image/webp" />
            <img
              src={abrirChamado}
              alt="Equipa de suporte UONDO pronta para atender"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              width={1920}
              height={1080}
            />
          </picture>
          {/* overlays para legibilidade */}
          <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/85 to-carbon/30 lg:to-carbon/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          {/* conteúdo */}
          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
            {/* esquerda — textos intuitivos */}
            <div className="flex flex-col justify-center">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-white/90 backdrop-blur"
              >
                ATENDIMENTO IMEDIATO
              </motion.span>

              <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white">
                Precisa de suporte <span className="text-white/70">agora?</span>
              </h2>

              <p className="mt-4 max-w-[50ch] text-sm leading-6 text-white/75 sm:text-[16px]">
                Conte o que aconteceu em <span className="font-semibold text-white">2 minutos</span>. A nossa equipa responde rápido, com acompanhamento transparente do início à resolução.
              </p>

           
              <p className="mt-5 text-xs text-white/50">
                Sem obrigação · Ideal para empresas com ou sem plano mensal
              </p>
            </div>

            {/* direita — card de ação */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex flex-col justify-center"
            >
              <div className="rounded-[1.5rem] bg-white p-6 shadow-soft sm:p-7">
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-sage">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  EQUIPA ONLINE
                </div>

                <h3 className="mt-3 text-lg font-bold leading-tight text-ink">
                  Abrir chamado em 3 passos
                </h3>
                <ol className="mt-4 space-y-2.5 text-sm text-steel">
                  <li className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-white">1</span>
                    <span>Descreva o problema</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-white">2</span>
                    <span>Receba protocolo na hora</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-white">3</span>
                    <span>Acompanhe até a resolução</span>
                  </li>
                </ol>

                <Link
                  to="/abrir-chamado"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-carbon px-6 py-3.5 text-sm font-bold text-white shadow-lift transition hover:bg-ink"
                >
                  Abrir chamado agora
                  <FiArrowRight className="h-4 w-4" />
                </Link>

                <p className="mt-3 text-center text-xs text-muted">
                  Leva menos de 2 min · Resposta no mesmo dia
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>
  )
}

export default HomePage
