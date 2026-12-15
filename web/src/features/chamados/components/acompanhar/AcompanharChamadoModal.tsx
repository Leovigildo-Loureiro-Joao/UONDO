import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ModalLayout } from '@/layouts/public/ModalLayout'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { authService } from '@/features/auth/api/auth.service'

type Props = { open: boolean; onClose: () => void }

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (opts: { client_id: string; callback: (res: { credential: string }) => void }) => void
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void
        }
      }
    }
  }
}

function loadGsi(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://accounts.google.com/gsi/client"]')
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('Falha ao carregar Google Identity Services')))
      return
    }
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.defer = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('Falha ao carregar Google Identity Services'))
    document.head.appendChild(s)
  })
}

function decodeEmail(idToken: string): string | null {
  try {
    const payload = JSON.parse(atob(idToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return payload.email ?? null
  } catch { return null }
}

export default function AcompanharChamadoModal({ open, onClose }: Props) {
  const navigate = useNavigate()
  const { loginWithGoogle } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [needsLink, setNeedsLink] = useState(false)
  const [googleEmail, setGoogleEmail] = useState<string | null>(null)
  const [googleIdToken, setGoogleIdToken] = useState<string | null>(null)
  const [linkEmail, setLinkEmail] = useState('')
  const [gsiReady, setGsiReady] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open || needsLink) return
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined
    if (!clientId) { setError('VITE_GOOGLE_CLIENT_ID não configurado'); return }
    let cancelled = false
    loadGsi().then(() => {
      if (cancelled) return
      const handleCredential = async (res: { credential: string }) => {
        const token = res.credential
        if (!token) { setError('Resposta inválida do Google'); return }
        setGoogleIdToken(token)
        const email = decodeEmail(token)
        if (email) setGoogleEmail(email)
        setLoading(true); setError(null)
        try {
          await loginWithGoogle(token)
          onClose()
          navigate('/acompanhar')
        } catch (e: unknown) {
          const msg = e instanceof Error ? e.message : String(e)
          if (msg.includes('mismatch') || msg.includes('vincul')) {
            setNeedsLink(true)
            setError('Conta já vinculada a outro Google. Use vincular.')
          } else {
            setError(msg || 'Falha ao entrar com Google')
          }
        } finally { setLoading(false) }
      }
      window.google!.accounts.id.initialize({ client_id: clientId, callback: handleCredential })
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
        window.google!.accounts.id.renderButton(containerRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'rectangular',
          width: 360,
        })
      }
      setGsiReady(true)
    }).catch((e: Error) => setError(e.message))
    return () => { cancelled = true }
  }, [open, needsLink, loginWithGoogle, navigate, onClose])

  useEffect(() => { if (!open) { setNeedsLink(false); setError(null); setLoading(false) } }, [open])

  const handleLink = async () => {
    if (!linkEmail.includes('@')) { setError('Informe o email da conta original'); return }
    if (!googleIdToken) { setError('Refaça o login com Google para obter credencial'); return }
    setLoading(true); setError(null)
    try {
      await authService.linkGoogle({ id_token: googleIdToken, email: linkEmail })
      await loginWithGoogle(googleIdToken)
      onClose()
      navigate('/acompanhar')
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e)
      setError(msg || 'Falha ao vincular')
    } finally { setLoading(false) }
  }

  return (
    <ModalLayout show={open} onClose={onClose} title="Acompanhar chamado">
      {!needsLink ? (
        <div className="space-y-5">
          <p className="text-sm leading-6 text-muted">
            Entrada segura com <strong>Google</strong> — sem pedir email ou código. Usamos o email verificado da sua conta Google para proteger seus chamados. Só quem tem a <strong>senha do seu email</strong> consegue acessar.
          </p>

          <div className="w-full">
            <div ref={containerRef} className="flex w-full justify-center [&>div]:w-full" aria-busy={!gsiReady || loading} />
            {!gsiReady && !error && (
              <button type="button" disabled className="flex w-full items-center justify-center gap-3 rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-bold text-ink opacity-60">Carregando Google...</button>
            )}
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="rounded-xl bg-brand-50 border border-brand-100 p-3 text-xs leading-5 text-brand-800">
            Após entrar você verá <strong>uma página com a lista dos seus chamados</strong>. Clique em um para ver o <strong>progresso por etapas</strong> — sem dashboards, só o acompanhamento.
          </div>

          <button onClick={() => setNeedsLink(true)} className="text-xs font-semibold text-brand-700 hover:underline">
            Criei conta com outro email (ex: joao@empresa.ao) → vincular
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-muted">Seu Google é <strong>{googleEmail ?? '—'}</strong>, mas sua conta foi criada com outro email. Informe o email original (1x) para vincular:</p>
          <input type="email" value={linkEmail} onChange={e=>setLinkEmail(e.target.value)} placeholder="ex: joao@empresa.ao" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-3">
            <button onClick={handleLink} disabled={loading} className="flex-1 rounded-xl bg-carbonlight px-6 py-3 text-sm font-bold text-white hover:bg-carbon disabled:opacity-60">{loading?'Vinculando...':'Vincular e ver chamados'}</button>
            <button onClick={()=>{ setNeedsLink(false); setError(null) }} className="rounded-xl border border-line bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-offwhite">Voltar</button>
          </div>
          <p className="text-xs text-muted">Dica: faça o login com Google primeiro para capturar a credencial, depois vincule.</p>
        </div>
      )}
    </ModalLayout>
  )
}
