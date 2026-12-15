import { useCallback, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAuth } from "./useAuth"
import { type SignInFormData } from "@/features/auth/schemas/auth.schema"
import { signInSchema } from "@/features/auth/schemas/sing-in.schema"

/**
 * useSignIn (useSingIn) — exemplo de validação com Zod + react-hook-form
 * - Zod cuida das regras (email/senha)
 * - react-hook-form cuida do estado do form + erros por campo
 * - useAuth.login cuida do estado global (tokens/user)
 * Replique o mesmo padrão no Register: crie 3 schemas (step1/2/3) e valide por step.
 */
export function useSingIn() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const form = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
    mode: "onBlur",
  })

  // limpa borda vermelha de erro do servidor ao digitar novamente
  const [watchedEmail, watchedPassword] = form.watch(["email", "password"])
  useEffect(() => {
    if (error) setError(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchedEmail, watchedPassword])

  const onSubmit = useCallback(
    async (data: SignInFormData) => {
      setError(null)
      try {
        const loggedUser = await login(data.email, data.password)
        const papel = loggedUser?.papel ?? ''
        if (papel === 'cliente') {
          navigate("/cliente", { replace: true })
        } else {
          navigate("/uondo", { replace: true })
        }
      } catch (e: unknown) {
        const raw = e instanceof Error ? e.message : "Falha ao entrar — verifique suas credenciais"
        let parsed = raw
        try {
          const j = JSON.parse(raw)
          parsed = j.message || j.error || raw
          if (Array.isArray(parsed)) parsed = parsed.join(", ")
        } catch { /* ignore */ }
        if (typeof parsed === 'string' && parsed.includes('LEAD_NO_ACCOUNT')) {
          navigate(`/auth/sing-up?email=${encodeURIComponent(data.email)}`, { replace: false })
          setError("Você já tem chamados como lead. Crie sua senha para ativar a conta.")
          return
        }
        setError(parsed as string)
      }
    },
    [login, navigate]
  )

  const submit = form.handleSubmit(onSubmit)

  return {
    form,
    submit, 
    onSubmit, 
    isSubmitting: form.formState.isSubmitting,
    error,
  }
}