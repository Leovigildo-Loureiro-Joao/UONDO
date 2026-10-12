import { useCallback, useState } from "react"
import { getChamadoManagerContent, type ChamdoManagerContent } from '../content/index';
import { chamadoService } from "../api/chamado.service";
import type { ModalCreateChamadoFormData, ModalTriarChamadoFormData } from "../schemas";
import { useForm } from "react-hook-form";
import { registerChamadoSchema } from "../schemas/modal-create-chamado.schema";
import { triarChamadoSchema } from "../schemas/modal-triar-chamado.schema";
import { zodResolver } from "@hookform/resolvers/zod";


export function useChamadoManage(){

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const triarForm= useForm<ModalTriarChamadoFormData>({
        resolver: zodResolver(triarChamadoSchema),
        defaultValues: { categoria: "", data: new Date(),observacoes:"",prioridade:"",servico:"" },
        mode: "onBlur",
    })

    const criarEditForm=useForm<ModalCreateChamadoFormData>({
        resolver: zodResolver(registerChamadoSchema),
        defaultValues: { email:"" },
        mode: "onBlur",
    })

    
    const viewContent=():ChamdoManagerContent=>{
        try {
            const authUser = localStorage.getItem("uondo_user") ?? "{}"
            const u = JSON.parse(authUser) as { papel?: string }
            return getChamadoManagerContent(u.papel)
        } catch {
            return getChamadoManagerContent(undefined)
        }
    }

    const handleSaveChamado = useCallback(async (form: HTMLFormElement, id?: string) => {
        if (!id) throw new Error('Id do chamado inválido')
        setIsSubmitting(true)
        setError(null)
        try {
            const data = new FormData(form as never)
            const result = await chamadoService.updateChamado({id,data})
            return result
        } catch (error:Error|any) {
            const msg = error instanceof Error ? error.message : 'Falha ao guardar chamado'
            setError(msg)
            throw new Error(msg)
        }finally{
            setIsSubmitting(false)
        }
    },[])

    const handleDeleteChamado = useCallback(async (id:string) => {
        if (!id) throw new Error('Id do chamado inválido')
        setIsSubmitting(true)
        setError(null)
        try {
            const result = await chamadoService.deleteChamado(id)
            return result
        } catch (error:Error|any) {
            const msg = error instanceof Error ? error.message : 'Falha ao excluir chamado'
            setError(msg)
            throw new Error(msg)
        }finally{
            setIsSubmitting(false)
        }
    },[])

    const handleAtenderChamado = useCallback(async (id:string) => {
        if (!id) throw new Error('Id do chamado inválido')
        setIsSubmitting(true)
        setError(null)
        try {
            const result = await chamadoService.atenderChamado(id)
            return result
        } catch (error:Error|any) {
            const msg = error instanceof Error ? error.message : 'Falha ao atender chamado'
            setError(msg)
            throw new Error(msg)
        }finally{
            setIsSubmitting(false)
        }
    },[])

    const handleEditChamado = useCallback(async (form: HTMLFormElement, id?: string) => {
        return handleSaveChamado(form, id)
    },[handleSaveChamado])

    const handleTriarChamado = useCallback(async (form: HTMLFormElement,id:string) => {
        setIsSubmitting(true)
        setError(null)
        try {
            const data = new FormData(form as never)
            const result = await chamadoService.triarChamado({id,data})
            return result
        } catch (error:Error|any) {
            const msg = error instanceof Error ? error.message : 'Falha ao triar chamado'
            setError(msg)
            throw new Error(msg)
        }finally{
            setIsSubmitting(false)
        }
    },[])

    const returnForm=useCallback((papel:string)=>{
        if(papel=="operador"){
            return triarForm
        }
        else{
            return criarEditForm

        }

    },[])

    return {
        handleSaveChamado,
        handleAtenderChamado,
        handleDeleteChamado,
        handleEditChamado,
        handleTriarChamado,
        viewContent,
        returnForm,
        isSubmitting,
        error
    }
    

    
}


