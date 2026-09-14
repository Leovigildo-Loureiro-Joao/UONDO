import { useCallback, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAuth } from "./useAuth"
import { signInSchema, type SignInFormData } from "../schemas/auth.schema"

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
        await login(data.email, data.password)
        navigate("/cliente")
      } catch (e: unknown) {
        const message =
          e instanceof Error ? e.message : "Falha ao entrar — verifique suas credenciais"
        setError(message)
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