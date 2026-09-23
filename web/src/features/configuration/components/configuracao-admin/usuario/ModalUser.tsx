import { useState, useEffect } from "react"
import type { Usuario } from '../../../api/types';
import { ModalLayout } from "@/layouts/public/ModalLayout";
import type { UseFormReturn } from "react-hook-form";
import type { ModalCreateUserFormData } from "@/features/configuration/schemas";
import type { UserPerfilAcess } from "@/features/auth/api/types";

interface ModalUsuarioProps {
  isOpen: boolean
  onClose: () => void
  form: UseFormReturn<ModalCreateUserFormData>
  setUsuarioEditando: React.Dispatch<React.SetStateAction<UserPerfilAcess | undefined>>
  usuario?: UserPerfilAcess
  onSave: (data: Partial<UserPerfilAcess>) => void
}


// Modal de Edição de Usuário
export const ModalUsuario = ({
  isOpen,
  onClose,
  form,
  usuario,
  onSave
}: ModalUsuarioProps) => {
  const { register,setValues,getValues, formState: { errors } } = form

  useEffect(() => {
    if (usuario) {
      setValues(usuario)
    }
  }, [usuario])

  if (!isOpen) return null

  return (
     <ModalLayout show={isOpen} onClose={onClose} title={usuario ? 'Editar Usuário' : 'Novo Usuário'}>
        <form className="mt-4 space-y-4" onSubmit={(e) => {
          onSave(getValues())
          e.preventDefault()
        }}>
          <div className="flex justify-between gap-5">
            <div className="w-full">
              <label className="block text-sm font-semibold text-ink">Nome *</label>
              <input
                type="text"
                className={`w-full rounded-lg border bg-white px-4 py-2 my-1 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${
                  errors.nome?.message
                    ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                }`}
                defaultValue={usuario?.nome || ''}
                placeholder="Digite seu nome completo"
                autoComplete="name"
                inputMode="text"
                aria-describedby="text-hint"
                
                {...register("nome")}
                required
              />
            </div>
           
          <div className="w-full">
            <label className="block text-sm font-semibold text-ink">Email *</label>
            <input
              type="email"
              className={`w-full rounded-lg border bg-white px-4 py-2 my-1 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${
                errors.email?.message
                  ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              }`}
              defaultValue={usuario?.email || ''}
              {...register("email")}
              required
            />
          </div>
          </div>
          <div className="flex justify-between gap-5">
            <div className="w-full">
              <label className="block text-sm font-semibold text-ink">Cargo *</label>
              <input
                type="text"
                 className={`w-full rounded-lg border bg-white px-4 py-2 my-1 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${
                  errors.cargo?.message
                    ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                }`}
                defaultValue={usuario?.cargo || ''}
                {...register("cargo")}
                required
              />
            </div>
             <div className="w-full">
              <label className="text-sm font-semibold text-ink">
                Telefone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="+244 923 000 000"
                required
                inputMode="tel"
                autoComplete="tel"
                {...register("telefone")}
                aria-describedby="telefone-hint"
                className={`w-full rounded-lg border bg-white px-4 py-2 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${
                   errors.telefone?.message
                    ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                }`}
                
              />
            
            </div>
          </div>

         <div className="flex justify-between gap-5">
           <div className="w-full">
            <label className="block text-sm font-semibold text-ink">Papel *</label>
            <select
              
              defaultValue={usuario?.papel || 'Técnico'}
              {...register("papel")}
              className={`w-full rounded-lg border bg-white px-4 py-2 my-1 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${
                  errors.papel?.message
                    ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                }`}
              required
            >
              <option value="">Selecione um papel</option>
              <option value="administrador">Administrador</option>
              <option value="tecnico">Técnico</option>
              <option value="operador">Operador</option>
              <option value="cliente">Cliente</option>
            </select>
          </div>

          <div className="w-full">
            <label className="block text-sm font-semibold text-ink">Status</label>
            <select
              className={`w-full rounded-lg border bg-white px-4 py-2 my-1 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${
                errors.ativo?.message
                  ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              }`}
              required
              defaultValue={usuario?.ativo || 'ativo'}
              {...register("ativo")}
            >
              <option value="">Selecione um status</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
         </div>

          <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
            >
              {usuario ? 'Salvar' : 'Criar'}
            </button>
          </div>
        </form>
    </ModalLayout>
  )
}