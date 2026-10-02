import { useCallback, useState } from "react"
import { perfilService } from "@/services/perfils/perfil.service"
import type { ModalCreateUserFormData } from "../schemas"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerUserSchema } from "../schemas/modal-create-user.schema"

import type {  UondoCreateAccountMember, UserPerfilAcess } from "@/features/auth/api/types"
import { configurationService } from "../api/configuration.service"

export function useUsuario({setModalUsuarioAberto}:any){
    const [usuarios, setUsuarios] = useState<UserPerfilAcess[]>([])
    const [usuarioEditando, setUsuarioEditando] = useState<UserPerfilAcess | undefined>()

    const form = useForm<ModalCreateUserFormData>({
        resolver: zodResolver(registerUserSchema),
        defaultValues: { email: "", cargo: "",papel:"tecnico",ativo:"ativo", nome: "", telefone: "+244 "},
        mode: "onBlur",
    })

    const carregarUsuarios =  useCallback(async () => {
        const usuarios= await perfilService.perfilAll()
        setUsuarios(usuarios)
    },[])

    const handleUsuarioSave = useCallback(async (data: Partial<UserPerfilAcess>) => {
        const isTecnico = (data.papel || '').toLowerCase() === 'tecnico'
        if (data.id) {
            await configurationService.editUser(data)
        } else {
            const novoUsuario: UondoCreateAccountMember = {
                nome: data.nome || '',
                email: data.email || '',
                papel: data.papel || 'Técnico',
                ativo: data.ativo=="ativo" ?? true,
                cargo:data.cargo||"",
                telefone:data.telefone||"",
                senha:"00000000",
                comfSenha:"00000000",
                // Especialidades só seguem quando é técnico (ver ModalUser)
                ...(isTecnico ? {
                    servicosCodigos: data.servicosCodigos ?? [],
                    categoriasCodigos: data.categoriasCodigos ?? [],
                    capacidadeMax: data.capacidadeMax ?? 5,
                } : {}),
            }
            await configurationService.addUser(novoUsuario)
        }
        // Recarrega do servidor: antes usava setUsuarios([...usuarios, ...])
        // com `usuarios` stale do closure (deps []) — a lista nunca
        // atualizava (ou até perdia itens). Server truth resolve sempre.
        await carregarUsuarios()
        setModalUsuarioAberto(false)
        setUsuarioEditando(undefined)
    },[carregarUsuarios])

    const handleUsuarioDelete = useCallback(async (id: string) => {
        if (confirm('Tem certeza que deseja excluir este usuário?')) {
            await configurationService.removeUser(id)
            await carregarUsuarios()
        }
    },[carregarUsuarios])

    return {
        usuarios,
        form,
        usuarioEditando,
        setUsuarioEditando,
        carregarUsuarios,
        handleUsuarioSave,
        handleUsuarioDelete
    }
}