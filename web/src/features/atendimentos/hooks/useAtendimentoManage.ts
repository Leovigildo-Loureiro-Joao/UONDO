import { useCallback, useState } from "react"
import { getAtendimentoContent, type AtendimentoManagerContent } from '../content/index';
import { atendimentoService } from "../api/atendimento.service";


export function useAtendimentoManage(){

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const viewContent=():AtendimentoManagerContent=>{
        try {
            const authUser = localStorage.getItem("uondo_user") ?? "{}"
            const u = JSON.parse(authUser) as { papel?: string }
            return getAtendimentoContent(u.papel)
        } catch {
            return getAtendimentoContent(undefined)
        }
    }

    const handleSaveDiagnostico = useCallback(async (form: HTMLFormElement, id?: string) => {
        if (!id) throw new Error('Id do atendimento inválido')
        setIsSubmitting(true)
        setError(null)
        try {
            const data = new FormData(form as never)
            const result = await atendimentoService.diagnosticar({id,data})
            return result
        } catch (error:Error|any) {
            const msg = error instanceof Error ? error.message : 'Falha ao gravar diagnóstico'
            setError(msg)
            throw new Error(msg)
        }finally{
            setIsSubmitting(false)
        }
    },[])

    const handleDeleteAtendimento = useCallback(async (id:string) => {
        if (!id) throw new Error('Id do atendimento inválido')
        setIsSubmitting(true)
        setError(null)
        try {
            const result = await atendimentoService.deleteAtendimento(id)
            return result
        } catch (error:Error|any) {
            const msg = error instanceof Error ? error.message : 'Falha ao excluir atendimento'
            setError(msg)
            throw new Error(msg)
        }finally{
            setIsSubmitting(false)
        }
    },[])

    return {
        handleSaveDiagnostico,
        handleDeleteAtendimento,
        viewContent,
        isSubmitting,
        error
    }
}
