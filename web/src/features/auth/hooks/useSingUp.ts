import { useCallback, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import toast from "react-hot-toast"
import { useAuth } from "./useAuth"
import { registerSchema, type RegisterFormData } from "../schemas/auth.schema"

export const STEP_FIELDS = {
  0: ["nome", "empresa"] as const,
  1: ["email", "telefone"] as const,
  2: ["senha", "comfSenha"] as const,
} as const

export function useSingUp() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", senha: "", empresa: "", nome: "", telefone: "+244 ", comfSenha: "" },
    mode: "onBlur",
  })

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
  }
}
