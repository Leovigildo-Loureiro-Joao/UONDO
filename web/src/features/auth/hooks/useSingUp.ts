import { useCallback, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import toast from "react-hot-toast"
import { useAuth } from "./useAuth"
import {  type RegisterFormData } from "@/features/auth/schemas/auth.schema"
import { apiWithOutAuth } from "@/services/connerct"
import { registerSchema } from "../schemas/sing-up.schema"

export const STEP_FIELDS = {
  0: ["nome", "empresa","tipoCliente"] as const,
  1: ["email", "telefone","localizacao"] as const,
  2: ["senha", "comfSenha"] as const,
} as const

type LeadInfo = {
  nomeResponsavel: string
  empresa: string
  contacto: string
  email: string
  localizacao?: string
  tipoCliente?: { codigo: string; nome: string }
}

export function useSingUp(cache:boolean) {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [isLead, setIsLead] = useState(false)
  const [leadLoading, setLeadLoading] = useState(false)
  const [leadInfo, setLeadInfo] = useState<LeadInfo | null>(null)
  const leadFetchedRef = useRef(false)

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", senha: "", empresa: "",tipoCliente:"outro",localizacao:"", nome: "", telefone: "+244 ", comfSenha: "" },
    mode: "onBlur",
  })

  useEffect(() => {
    if (leadFetchedRef.current) return
    leadFetchedRef.current = true
    const params = new URLSearchParams(window.location.search)
    const qEmail = params.get('email')?.trim() ?? ''

    const applyLead = (info: Partial<LeadInfo> & { email: string }) => {
      const nome = info.nomeResponsavel ?? (info as unknown as { nome?: string }).nome ?? ''
      if (nome) form.setValue('nome', nome, { shouldValidate: true })
      if (info.empresa) form.setValue('empresa', info.empresa, { shouldValidate: true })
      if (info.email) form.setValue('email', info.email, { shouldValidate: true })
      if (info.contacto) form.setValue('telefone', info.contacto, { shouldValidate: true })
      setLeadInfo(info as LeadInfo)
      setIsLead(true)
    }

    const tryLeadFlow = async () => {
      if (!qEmail || !qEmail.includes('@')) {
        const cachedRaw = localStorage.getItem('uondo_solicitante_cache')
        if (cachedRaw&&cache) {
          try {
            const cached = JSON.parse(cachedRaw) as Record<string, string>
            if (cached.email && cached.email.includes('@')) {
              applyLead({
                nomeResponsavel: cached.nome ?? '',
                empresa: cached.empresa ?? '',
                contacto: cached.telefone ?? '',
                email: cached.email,
                localizacao: cached.localizacao,
              })
              return
            }
          } catch { /* ignore */ }
        }
        return
      }

      setLeadLoading(true)
      try {
        const lead = await apiWithOutAuth<LeadInfo>(`/clientes/lead/${encodeURIComponent(qEmail)}`, { method: 'GET' })
        if (lead?.email) {
          applyLead(lead)
          return
        }
        throw new Error('no lead')
      } catch {
        const cachedRaw = localStorage.getItem('uondo_solicitante_cache')
        if (cachedRaw) {
          try {
            const cached = JSON.parse(cachedRaw) as Record<string, string>
            if (cached.email === qEmail || qEmail) {
              applyLead({
                nomeResponsavel: cached.nome ?? '',
                empresa: cached.empresa ?? qEmail.split('@')[0],
                contacto: cached.telefone ?? '',
                email: qEmail,
                localizacao: cached.localizacao,
              })
              return
            }
          } catch { /* ignore */ }
        }
        form.setValue('email', qEmail, { shouldValidate: true })
        try {
          const authUser = localStorage.getItem('uondo_user')
          if (authUser) {
            const u = JSON.parse(authUser) as { nome?: string; email?: string; telefone?: string }
            if (u.email === qEmail && u.nome) {
              form.setValue('nome', u.nome, { shouldValidate: true })
            }
          }
        } catch { /* ignore */ }
        const hasNome = !!form.getValues('nome')
        const hasEmpresa = !!form.getValues('empresa')
        const hasTelefone = !!form.getValues('telefone') && form.getValues('telefone') !== '+244 '
        if (hasNome || hasEmpresa || hasTelefone) {
          setIsLead(true)
          setLeadInfo({ nomeResponsavel: form.getValues('nome'), empresa: form.getValues('empresa'), contacto: form.getValues('telefone'), email: qEmail })
        }
      } finally {
        setLeadLoading(false)
      }
    }

    void tryLeadFlow()
  }, [form])

  // limpa erro de servidor ao digitar
  const watched = form.watch()
  useEffect(() => {
    if (error) setError(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watched.nome, watched.empresa, watched.email, watched.telefone, watched.senha, watched.comfSenha])

  const validateStep = useCallback(
    async (step: number): Promise<boolean> => {
      const fields = STEP_FIELDS[step as keyof typeof STEP_FIELDS]
      if (!fields) return true
      const ok = await form.trigger(fields as unknown as (keyof RegisterFormData)[], { shouldFocus: true })
      if (!ok) {
        // mostra primeiro erro do step via toast para feedback imediato
        for (const f of fields) {
          const msg = form.getFieldState(f as unknown as keyof RegisterFormData).error?.message
          if (msg) {
            toast.error(msg)
            break
          }
        }
        // fallback: se erro ainda não populou, pega do formState
        if (!form.formState.errors[fields[0] as keyof RegisterFormData]) {
          // força leitura síncrona após trigger
          setTimeout(() => {
            for (const f of fields) {
              const e = form.formState.errors[f as keyof RegisterFormData]?.message as string | undefined
              if (e) { toast.error(e); break }
            }
          }, 0)
        }
      }
      return ok
    },
    [form]
  )

  const onSubmit = useCallback(
    async (data: RegisterFormData) => {
      setError(null)
      try {
        await register(data)
        toast.success("Conta criada com sucesso — faça login")
        navigate("/auth/sing-in")
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : "Falha ao criar conta — tente novamente"
        // tenta extrair mensagem do body JSON se vier como string
        let display = message
        try {
          const parsed = JSON.parse(message)
          display = parsed.message || parsed.error || message
          if (Array.isArray(display)) display = display.join(", ")
        } catch {
          // não é JSON
        }
        setError(display)
        toast.error(display)
        throw e
      }
    },
    [register, navigate]
  )

  const submit = form.handleSubmit(onSubmit)

  return {
    form,
    submit,
    onSubmit,
    validateStep,
    isSubmitting: form.formState.isSubmitting,
    error,
    isLead,
    leadLoading,
    leadInfo,
  }
}
