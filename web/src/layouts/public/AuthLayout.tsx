import { useRef } from 'react'
import { motion } from 'motion/react'
import { bottom, brandMarkWhite, top } from '../../assets'
import { Outlet } from 'react-router-dom'

function AuthLayout() {
  const headerRef = useRef<HTMLElement | null>(null)

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-uondo-shell text-ink flex flex-col lg:flex-row">
      {/* LEFT — brand / quote */}
      <motion.section
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        ref={headerRef}
        className="relative flex w-full lg:w-[52%] xl:w-[48%] shrink-0 bg-carbon items-center justify-center overflow-hidden px-8 py-10 lg:px-12 lg:py-12"
      >
        {/* decorative top svg */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 0.2 }}
          className="pointer-events-none absolute -top-4 -left-2 select-none"
        >
          <img src={top} alt="" className="w-[58%] max-w-[420px] object-cover opacity-30" />
        </motion.div>

        {/* subtle vignette */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/20" />

        <div className="relative z-10 flex w-full max-w-[420px] flex-col items-center gap-10 lg:items-start">
          {/* brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="flex flex-col items-center lg:items-start gap-6 w-full"
          >
            <div className="flex flex-col items-center lg:items-start gap-4">
              <img className="h-20 w-20 lg:h-28 lg:w-28 object-contain" src={brandMarkWhite} alt="UONDO Desk" />
              <div className="text-center lg:text-left">
                <h1 className="text-[30px] lg:text-4xl font-bold tracking-[0.14em] text-white">UONDO DESK</h1>
                <div className="mt-1.5 h-px w-full max-w-[220px] mx-auto lg:mx-0 bg-white/15" />
                <p className="mt-3 text-[11px] lg:text-xs font-medium tracking-[0.22em] uppercase text-white/60">
                  Seu portal para apoio e atendimento
                </p>
              </div>
            </div>
          </motion.div>

          {/* quote — mais elegante */}
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.45 }}
            className="relative w-full"
          >
            {/* aspas como elemento decorativo serif */}
            <span
              aria-hidden
              className="absolute -top-7 left-0 font-serif text-[72px] leading-none text-white/10 select-none hidden lg:block"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              “
            </span>

            <blockquote className="relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm px-6 py-6 lg:px-7 lg:py-6">
              <p className="text-[13.5px] leading-[1.75] tracking-wide text-white/85 font-light">
                Estamos prontos para ajudar com seus problemas técnicos — de forma{' '}
                <span className="font-medium text-white">rápida</span>,{' '}
                <span className="font-medium text-white">intuitiva</span> e humana.
              </p>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="h-px w-8 bg-white/20" />
                <span className="text-[10px] tracking-[0.18em] uppercase text-white/50">Equipa UONDO</span>
              </figcaption>
            </blockquote>

            <span
              aria-hidden
              className="absolute -bottom-9 right-2 font-serif text-[72px] leading-none text-white/10 select-none hidden lg:block"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              ”
            </span>
          </motion.figure>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden lg:block text-xs leading-relaxed text-white/45 text-center lg:text-left"
          >
            Acesso seguro para clientes e equipa técnica. Seus chamados, num só lugar.
          </motion.p>
        </div>
      </motion.section>

      {/* RIGHT — form outlet */}
      <aside className="relative flex w-full flex-1 flex-col items-center justify-center bg-offwhite px-6 py-8 lg:px-8 lg:py-10">
        {/* decorative bottom svg */}
        <div className="pointer-events-none absolute bottom-0 right-0 z-0 flex justify-end overflow-hidden opacity-60">
          <img
            src={bottom}
            alt=""
            className="w-[68%] max-w-[380px] object-cover translate-x-3 translate-y-3 opacity-90"
          />
        </div>

        {/* card wrapper para o form */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="relative z-10 flex w-full max-w-[480px] justify-center"
        >
          <Outlet />
        </motion.div>

        <p className="relative z-10 mt-8 text-center text-[11px] tracking-wide text-steel/60">
          © {new Date().getFullYear()} UONDO Desk · Atendimento com excelência
        </p>
      </aside>
    </main>
  )
}

export default AuthLayout
