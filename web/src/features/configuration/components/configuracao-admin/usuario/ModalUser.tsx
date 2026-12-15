import { useEffect, useState } from "react"
import { UserIcon, WrenchScrewdriverIcon } from "@heroicons/react/24/outline"
import { ModalLayout } from "@/layouts/public/ModalLayout";
import type { UseFormReturn } from "react-hook-form";
import type { ModalCreateUserFormData } from "@/features/configuration/schemas";
import type { UserPerfilAcess } from "@/features/auth/api/types";
import { useTecnicoEspecialidades } from "@/features/configuration/hooks/useTecnicoEspecialidades";
import { EspecialidadesTecnico } from "./EspecialidadesTecnico";

interface ModalUsuarioProps {
  isOpen: boolean
  onClose: () => void
  form: UseFormReturn<ModalCreateUserFormData>
  setUsuarioEditando: React.Dispatch<React.SetStateAction<UserPerfilAcess | undefined>>
  usuario?: UserPerfilAcess
  onSave: (data: Partial<UserPerfilAcess>) => void
}


export const ModalUsuario = ({
  isOpen,
  onClose,
  form,
  usuario,
  onSave
}: ModalUsuarioProps) => {
  const { register,setValues,getValues, watch, formState: { errors } } = form
  const papelEmEdicao = (watch("papel") || usuario?.papel || "").toLowerCase()
  const mostraAbaEsp = !!usuario?.id && papelEmEdicao === "tecnico"

  const [tab, setTab] = useState(0)
  const [espTocada, setEspTocada] = useState(false)
  const [techError, setTechError] = useState<string | null>(null)
  const esp = useTecnicoEspecialidades()

  useEffect(() => {
    if (usuario&&usuario.email) {
      setValues(usuario)
    }
    setTab(0)
    setEspTocada(false)
    setTechError(null)
    esp.reset(usuario?.capacidadeMax ?? 5)
  }, [usuario])

  // Entrar na aba Serviços carrega as ligações atuais (1× por usuário)
  const irParaAba = (i: number) => {
    setTab(i)
    if (i === 1 && !espTocada) {
      setEspTocada(true)
      if (usuario?.id) void esp.carregarLigacoes(usuario.id)
    }
  }

  if (!isOpen) return null

  const abas = [
    { titulo: "Dados", Icon: UserIcon },
    ...(mostraAbaEsp ? [{ titulo: "Serviços", Icon: WrenchScrewdriverIcon }] : []),
  ]

  return (
     <ModalLayout show={isOpen} onClose={onClose} title={usuario ? 'Editar Usuário' : 'Novo Usuário'}>
        <div className="flex gap-10 -mt-5 mb-5 ">
          {abas.map((aba, index) => (
            <div
              key={aba.titulo}
              onClick={() => irParaAba(index)}
              className={`flex px-4 text-center h-8 justify-start items-center gap-4 ${index !== tab ? "border-white" : "border-muted hover:text-muted"} border-b-2 transition-all cursor-pointer hover:border-muted hover:bg-muted/5 text-black`}
            >
              <aba.Icon className="h-4 w-4" />
              <h2 className="font-semibold text-xs tracking-[0.10em] transition-all">{aba.titulo}</h2>
            </div>
          ))}
        </div>

        <form className="mt-4 space-y-4" onSubmit={(e) => {
          e.preventDefault()
          // Valida serviços só se a aba foi visitada; senão mantém o que existe
          if (mostraAbaEsp && espTocada && esp.servicosCodigos.length === 0) {
            setTechError("Selecione pelo menos 1 tipo de serviço que o técnico resolve")
            setTab(1)
            return
          }
          onSave({
            ...getValues(),
            ...(mostraAbaEsp && espTocada
              ? {
                  servicosCodigos: esp.servicosCodigos,
                  categoriasCodigos: esp.categoriasCodigos,
                  capacidadeMax: esp.capacidadeMax,
                }
              : {}),
          })
        }}>
          {tab === 0 && (
          <>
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
                  : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-red-500/20"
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
          </>
          )}

          {tab === 1 && mostraAbaEsp && (
            <EspecialidadesTecnico
              servicos={esp.servicos}
              categorias={esp.categorias}
              servicosCodigos={esp.servicosCodigos}
              categoriasCodigos={esp.categoriasCodigos}
              capacidadeMax={esp.capacidadeMax}
              onToggleServico={(c) => { esp.toggle(c, esp.servicosCodigos, esp.setServicosCodigos); setTechError(null) }}
              onToggleCategoria={(c) => esp.toggle(c, esp.categoriasCodigos, esp.setCategoriasCodigos)}
              onCapacidadeChange={esp.setCapacidadeMax}
              error={techError}
            />
          )}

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
