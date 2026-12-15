import { useCallback, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import toast from "react-hot-toast"
import { useAuth } from "./useAuth"
import { registerUondoSchema } from "../schemas/master.schema"
import type { RegisterUondoFormData } from "../schemas/auth.schema"
import { authService } from "../api/auth.service"

export const STEP_FIELDS = {
  0: ["key","papel"] as const,  
  1: ["nome","cargo"] as const,
  2: ["email", "telefone"] as const,
  3: ["senha", "comfSenha"] as const,
} as const


export function useMasterSing() {
  const navigate = useNavigate()
  const { masterSing,registerUondo,verifyAcess,loading } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const form = useForm<RegisterUondoFormData>({
    resolver: zodResolver(registerUondoSchema),
    defaultValues: { key:"",papel:"administrador", cargo:"", email: "", senha: "", nome: "", telefone: "+244 ", comfSenha: "" },
    mode: "onBlur",
  })

  const redirectAcess = useCallback( async ()=> {
    const res=await verifyAcess()
    if (!res) 
      navigate("/auth")
  },[navigate])


  // limpa erro de servidor ao digitar
  const watched = form.watch()
  useEffect(() => {
    if (error) setError(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watched.key,watched.papel,watched.nome,watched.cargo, watched.email, watched.telefone, watched.senha, watched.comfSenha])


  const validateStep = useCallback(
    async (step: number): Promise<boolean> => {
      const fields = STEP_FIELDS[step as keyof typeof STEP_FIELDS]
      if(step==0){
        return validateKey(form.getValues().key)
      }
      if (!fields) return true
      const ok = await form.trigger(fields as unknown as (keyof RegisterUondoFormData)[], { shouldFocus: true })
      if (!ok) {
        // mostra primeiro erro do step via toast para feedback imediato
        for (const f of fields) {
          const msg = form.getFieldState(f as unknown as keyof RegisterUondoFormData).error?.message
          if (msg) {
            toast.error(msg)
            break
          }
        }
        // fallback: se erro ainda não populou, pega do formState
        if (!form.formState.errors[fields[0] as keyof RegisterUondoFormData]) {
          // força leitura síncrona após trigger
          setTimeout(() => {
            for (const f of fields) {
              const e = form.formState.errors[f as keyof RegisterUondoFormData]?.message as string | undefined
              if (e) { toast.error(e); break }
            }
          }, 0)
        }
      }
      return ok
    },
    [form]
  )

  const validateKey=async (data:string)=>{
      setError(null)
      try {
        const response:any=await masterSing(data)
        if (response==undefined) {
          setError("SUA CHAVE DE UNICO ACESSO JA FOI USADA!!!")
          toast.error("SUA CHAVE DE UNICO ACESSO JA FOI USADA!!!")
          throw new Error("SUA CHAVE DE UNICO ACESSO JA FOI USADA!!!")
        }
        return true
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : "Falha key incorreta — tente novamente"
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
      
    }
    
  

  const onSubmit = useCallback(
    async (data: RegisterUondoFormData) => {
      setError(null)
      try {
        await registerUondo(data)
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
    [registerUondo, navigate]
  )

  const submit = form.handleSubmit(onSubmit)

  return {
    form,
    loading,
    submit,
    onSubmit,
    validateStep,
    redirectAcess,
    isSubmitting: form.formState.isSubmitting,
    error
  }
}
