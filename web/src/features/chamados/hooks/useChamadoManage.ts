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

    

    // Via mapa central: normaliza o papel e nunca retorna undefined.
    // Antes lia localStorage direto e podia retornar undefined → crash.
    const viewContent=():ChamdoManagerContent=>{
        try {
            const authUser = localStorage.getItem("uondo_user") ?? "{}"
            const u = JSON.parse(authUser) as { papel?: string }
            return getChamadoManagerContent(u.papel)
        } catch {
            return getChamadoManagerContent(undefined)
        }
    }

    const handleSaveChamado = useCallback(() => {
        
    },[])

    const handleDeleteChamado = useCallback(() => {
         
    },[])

    const handleEditChamado = useCallback((form: HTMLFormElement) => {
        
    },[])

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
        handleDeleteChamado,
        handleEditChamado,
        handleTriarChamado,
        viewContent,
        returnForm
    }
    

    
}


