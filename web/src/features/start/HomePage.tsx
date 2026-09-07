import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import PublicLayout from '../../layouts/public/PublicLayout'
import Dashboard from '../../components/home/DashboarMini'
import { RxPerson } from 'react-icons/rx'
import { FaPlusCircle } from 'react-icons/fa'
import { GrSecure, GrShieldSecurity } from 'react-icons/gr'
import { IoMdTime } from 'react-icons/io'
import SupportSections from '../../components/home/SupportSection,'

const sectionHeading =
  'font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.98] tracking-[-0.05em]'
const buttonBase =
  'inline-flex min-h-12 items-center justify-center rounded-md border px-5 py-3 font-semibold transition'

function HomePage() {
  return (
    <PublicLayout>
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
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#stack"
                className={`${buttonBase} border-brand-500 bg-white/80 text-ink shadow-lift hover:bg-brand-50`}
              >
                <RxPerson size={20} className="mr-5" />
                Entrar como cliente
              </motion.a>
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
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.36, ease: 'easeOut' }}
          className="py-12"
        >
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold mb-4">Precisa de suporte agora?</h2>
            <p className="text-base text-muted mb-6">
              Abra um chamado e a nossa equipa irá contactá-lo o mais breve possível.
            </p>
            <Link
              to="/abrir-chamado"
              className="inline-flex items-center gap-3 rounded-md bg-brand-500 px-6 py-3 text-white font-semibold shadow-lift"
            >
              Abrir chamado
            </Link>
          </div>
        </motion.section>
      </main>
    </PublicLayout>
  )
}

export default HomePage
