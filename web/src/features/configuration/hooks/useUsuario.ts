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
        if (data.id) {
            await configurationService.editUser(data)
            setUsuarios(usuarios.map(u =>
            u.id === data.id
                ? { ...u, ...data } as UserPerfilAcess
                : u
            ))
        } else {
            const novoUsuario: UondoCreateAccountMember = {
                nome: data.nome || '',
                email: data.email || '',
                papel: data.papel || 'Técnico',
                ativo: data.ativo=="ativo" ?? true,
                cargo:data.cargo||"",
                telefone:data.telefone||"",
                senha:"00000000",
                comfSenha:"00000000"
            }
            const user = await configurationService.addUser(novoUsuario)
            setUsuarios([...usuarios, user])
        }
        setModalUsuarioAberto(false)
        setUsuarioEditando(undefined)
    },[])

    const handleUsuarioDelete = useCallback(async (id: string) => {
        if (confirm('Tem certeza que deseja excluir este usuário?')) {
            await configurationService.removeUser(id)
            setUsuarios(usuarios.filter(u => u.id !== id))
        }
    },[])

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