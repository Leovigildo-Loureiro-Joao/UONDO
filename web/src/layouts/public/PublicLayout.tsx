import { useState, useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'motion/react'
import {NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import type { IconType } from 'react-icons'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { RxPerson } from 'react-icons/rx'
import { brandMarkBlack } from '@/assets'
import AcompanharChamadoModal from '@/features/chamados/components/acompanhar/AcompanharChamadoModal'



const sectionLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servico', label: 'Servicos' },
  { href: '#planos', label: 'Planos' },
  { href: '#abrir_chamado', label: 'Abrir chamado' },
]

const publicShellScale = '[zoom:0.8]'

const footerCompanyItems = [
  'Sobre nós',
  'Política de Privacidade',
  'Termos de uso',
  'Trabalhe connosco',
]

const footerSocialLinks: Array<{
  label: string
  href: string
  icon: IconType
}> = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FaLinkedinIn },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FaFacebookF },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: FaInstagram },
  { label: 'WhatsApp', href: 'https://wa.me/244923123456', icon: FaWhatsapp },
]

const footerContacts = [
  { label: 'Telefone', value: '+244 923 123 456', href: 'tel:+244923123456' },
  { label: 'Email', value: 'suporte@uondo.com', href: 'mailto:suporte@uondo.com' },
  { label: 'Localização', value: 'Luanda, Angola' },
]

function PublicLayout() {
  const [selector, setSelector] = useState('inicio')
  const [showAcompanhar, setShowAcompanhar] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToSection = (id: string) => {
    const headerHeight = headerRef.current?.offsetHeight ?? 72
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 8
      window.scrollTo({ top, behavior: 'smooth' })
      setSelector(id)
    }
  }

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    const id = href.replace('#', '')

    if (!id) return

    if (location.pathname !== '/') {
      navigate('/#' + id, { replace: true })
      return
    }

    scrollToSection(id)
  }

  useEffect(() => {
    const hash = location.hash.replace('#', '')
    if (hash && location.pathname === '/') {
      setTimeout(() => scrollToSection(hash), 100)
    }
  }, [location])

  useEffect(() => {
    const ids = sectionLinks.map((s) => s.href.replace('#', ''))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSelector(entry.target.id)
          }
        })
      },
      { threshold: 0.45 }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <AcompanharChamadoModal open={showAcompanhar} onClose={() => setShowAcompanhar(false)} />
      <div className={`min-h-screen bg-uondo-shell text-ink ${publicShellScale} z-10`} >
    
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          ref={headerRef}
          className="fixed z-40 w-full bg-white/75 px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col gap-4 px-4 py-3 pb-0 lg:flex-row lg:items-center lg:justify-between">
            <a href="#inicio" onClick={(e) => handleNav(e, '#inicio')} className="flex items-center gap-3">
              <img
                className="h-12 w-12 rounded-[1rem] bg-brand-500/10 p-2.5 shadow-lift"
                src={brandMarkBlack}
                alt="UONDO Desk"
              />
              <div className="flex flex-col pb-2">
                <p className="m-0 p-0 text-2xl font-bold uppercase text-brand-700">
                  UONDO
                </p>
                <p className="-mt-1 p-0 text-xl font-bold text-muted">DESK</p>
              </div>
            </a>

            <nav className="flex flex-wrap gap-8" aria-label="Secções principais">
              {sectionLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className={
                    'inline-flex items-center justify-center border-carbon border-line px-2 pb-5 py-2 text-base font-bold text-ink transition hover:-translate-y-0.5 hover:border-brand-500 hover:border-b-2' +
                    (item.href.replace('#', '') === selector ? 'border-b-2 border-carbon hover:border-brand-400' : '')
                  }
                >
                  {item.label}
                </a>
              ))}
              <button type="button">
              <NavLink
                to="/auth"
                className={({ isActive }) =>
                  [
                    'inline-flex min-h-11 w-28 items-center justify-between rounded-md border px-4 py-2 text-base font-semibold transition',
                    isActive
                      ? 'border-transparent bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-lift'
                      : 'border-line bg-white/80 text-ink hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-lift',
                  ].join(' ')
                }
              >
                
                <RxPerson className="text-xl" />
                Entrar
              </NavLink>  
              </button>
            
            <button
              type="button"
              onClick={() => setShowAcompanhar(true)}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-carbonlight px-4 py-2 text-base font-semibold text-white hover:-translate-y-0.5 hover:bg-carbon hover:shadow-lift"
            >
              Acompanhar seu chamado
            </button>
            </nav>
          </div>
        </motion.header>

        <div className="mx-auto w-full px-4 py-4 pt-16 sm:px-6 lg:px-8">
          
          <Outlet />
        </div>

        

        <motion.footer
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut', delay: 0.05 }}
          className="mt-12 border-t border-line/70 bg-other backdrop-blur-xl"
        >
          <div className="mx-auto w-full max-w-[1480px] px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex justify-between">
              <div className="space-y-4">
                <a href="#top" className="flex items-center gap-3">
                  <img
                    className="h-12 w-12 rounded-[1rem]  p-2.5 shadow-lift"
                    src={brandMarkBlack}
                    alt="UONDO Desk"
                  />
                  <div className="flex flex-col">
                    <p className="m-0 p-0 text-2xl font-bold uppercase text-white">
                      UONDO
                    </p>
                    <p className="-mt-1 p-0 text-xl font-bold text-muted">DESK</p>
                  </div>
                </a>

                <p className="max-w-[20rem] text-base leading-7 text-white">
                  Suporte tecnológico estruturado para empresas em Angola.
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {footerSocialLinks.map((item) => {
                    const Icon = item.icon

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={item.label}
                        title={item.label}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-brand-100/20 text-brand-100 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 hover:shadow-lift"
                      >
                        <Icon className="text-[1.4rem]" />
                      </a>
                    )
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold uppercase tracking-[0.18em] text-white">
                  Navegação
                </h3>
                <nav className="mt-4 space-y-2">
                  {sectionLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNav(e, item.href)}
                      className="group flex items-center gap-2 text-base font-medium text-white/60 transition hover:text-white"
                    >

                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div>
                <h3 className="text-base   font-bold uppercase tracking-[0.18em] text-white">
                  Empresa
                </h3>
                <ul className="mt-4 space-y-2 text-base text-white/60">
                  {footerCompanyItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold uppercase tracking-[0.18em] text-white">
                  Contacto
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {footerContacts.map((item) => (
                    <li key={item.label} className="space-y-1 flex items-center gap-4">
                      <span className="block text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white/70">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="inline-flex text-sm font-medium text-white/70 transition hover:text-white"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="block text-sm font-medium text-ink/80">
                          {item.value}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-line/70 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
              <span>© 2026 UONDO Desk.</span>
              <span>Base informativa para o piloto de suporte.</span>
            </div>
          </div>
        </motion.footer>
      </div>
    </>
   
  )
}

export default PublicLayout
