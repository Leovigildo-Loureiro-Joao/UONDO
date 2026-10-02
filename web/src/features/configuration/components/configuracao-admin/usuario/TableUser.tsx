import { PencilIcon, PlusIcon, TrashIcon, UserGroupIcon } from "@heroicons/react/24/outline"
import { useNavigate } from "react-router-dom"
import { SecaoConfiguracao } from "../SeccaoConfiguracao"
import type { UserPerfilAcess } from "@/features/auth/api/types"

interface TableUserProps{
    usuarios:UserPerfilAcess[]
    setUsuarioEditando:React.Dispatch<React.SetStateAction<UserPerfilAcess | undefined>>
    setModalUsuarioAberto:any
    handleUsuarioDelete:any
}

export const TableUser = ({usuarios,setUsuarioEditando,setModalUsuarioAberto,handleUsuarioDelete}:TableUserProps) =>{
    const navigate = useNavigate()
    return  <SecaoConfiguracao
                titulo="Usuários do Sistema"
                icone={<UserGroupIcon className="h-6 w-6" />}
                descricao="Gerencie usuários e permissões"
            >
                <div className="flex justify-end mb-4">
                <button
                    // Criar vai para a página em 3 passos; o lápis (editar
                    // rápido) continua a abrir o modal com dados básicos.
                    onClick={() => navigate("../usuarios/novo")}
                    className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                    <PlusIcon className="h-4 w-4" />
                    Novo Usuário
                </button>
                </div>
                <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                    <tr className="border-b border-line">
                        <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Usuário</th>
                        <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Email</th>
                        <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Papel</th>
                        <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Status</th>
                        <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Último Acesso</th>
                        <th className="px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-muted">Ações</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                    {usuarios.map((usuario:UserPerfilAcess) => (
                        <tr key={usuario.id} className="hover:bg-brand-50/50">
                        <td className="px-3 py-2 font-medium text-ink">{usuario.nome}</td>
                        <td className="px-3 py-2 text-muted">{usuario.email}</td>
                        <td className="px-3 py-2">
                            <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700">
                            {usuario.papel}
                            </span>
                        </td>
                        <td className="px-3 py-2">
                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                            usuario.ativo === 'ativo'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                            {usuario.ativo === 'ativo' ? 'Ativo' : 'Inativo'}
                            </span>
                        </td>
                        <td className="px-3 py-2 text-xs text-muted">
                            {usuario.ultimoAcesso ? new Date(usuario.ultimoAcesso).toLocaleDateString('pt-PT') : '-'}
                        </td>
                        <td className="px-3 py-2">
                            <div className="flex items-center gap-1">
                            <button
                                onClick={() => {
                                    setUsuarioEditando(usuario)
                                    setModalUsuarioAberto(true)
                                }}
                                className="rounded-full p-1 text-muted hover:bg-brand-50 hover:text-ink"
                            >
                                <PencilIcon className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => handleUsuarioDelete(usuario.id)}
                                className="rounded-full p-1 text-muted hover:bg-red-50 hover:text-red-600"
                            >
                                <TrashIcon className="h-4 w-4" />
                            </button>
                            </div>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                </div>
            </SecaoConfiguracao>
}