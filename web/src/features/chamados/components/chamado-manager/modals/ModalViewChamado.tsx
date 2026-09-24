
import { useState, useEffect } from "react"
import { ModalLayout } from "@/layouts/public/ModalLayout";
import type { UseFormReturn } from "react-hook-form";
import type { ModalCreateUserFormData } from "@/features/configuration/schemas";
import type { UserPerfilAcess } from "@/features/auth/api/types";
import type { ChamadoAll } from "@/features/chamados/api/type";
import { HistoricoTimeline } from "../HistoricoTimiline";
import { StatusBadge } from "../BadgeStatus";
import { PrioridadeBadge } from "../BadgeProrprietes";
import type { Type } from "@/services/catalogos/type";
import { RxFile, RxInfoCircled } from "react-icons/rx";

interface ModalViewChamadoProps {
  isOpen: boolean
  onClose: () => void
  statuses:Type[]
  prioridades:Type[]
  form: UseFormReturn<ModalCreateUserFormData>
  setVisualizandoChamado: React.Dispatch<React.SetStateAction<ChamadoAll | null>>
  chamado?: ChamadoAll
  type:"operador"|"administrador"|"tecnico"|"cliente"|undefined|string
  onSave: (data: Partial<ChamadoAll>) => void
}


// Modal de Edição de Usuário
export const ModalViewChamado = ({
  isOpen,
  onClose,
  type,
  form,
  statuses,
  prioridades,
  setVisualizandoChamado,
  chamado,
  onSave
}: ModalViewChamadoProps) => {
  const { register,setValues,getValues, formState: { errors } } = form

  const [info,setInfo]=useState(false)

  useEffect(() => {
    if (chamado) {
      
    }
  }, [chamado])

  if (!isOpen) return null

  return (
     <ModalLayout show={isOpen} onClose={onClose} title={"TRIANDO - #"+chamado?.codigo}>
        <div>
          <div className="flex gap-10 -mt-5 mb-5 ">
            <div onClick={()=>setInfo(false)}  className={`flex  px-4 text-center h-8 justify-start items-center gap-4 ${info?"border-white":"border-muted hover:text-muted"} border-b-2 transition-all cursor-pointer hover:border-muted hover:bg-muted/5 text-black `}>
              <RxInfoCircled size={15}/>
              <h2 className="font-semibold text-xs tracking-[0.10em] transition-all ">  Informações</h2>
            </div>
            <div onClick={()=>setInfo(true)}  className={`flex  px-4 text-center h-8 justify-start items-center gap-4 ${!info?"border-white":"border-muted hover:text-muted"} border-b-2 transition-all cursor-pointer hover:border-muted hover:bg-muted/5 text-black `}>
              <RxFile size={15}/>
              <h2 className="font-semibold text-xs tracking-[0.10em]  transition-all ">Anexos</h2>
            </div>
            
          </div> 
          <div className={`overflow-hidden transition-all max-w-2xl`}>
              <div className={`w-[2500px] flex transition-all -translate-x-[${info?"25":"0"}%]`}>
                <div className="w-full max-w-xl">

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {
                      type=="operador"&&<>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Empresa- {chamado?.empresa}</p>
                          <p className="mt-1 text-sm text-ink">{chamado?.tipoCliente}</p>
                          <p className="mt-1 text-sm text-ink">{chamado?.localizacao}</p>
                          
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Cliente</p>
                          <p className="mt-1 text-sm text-ink">{chamado?.nome} • {chamado?.telefone}</p>
                          <p className="mt-1 text-sm text-ink">{chamado?.email}</p>
                        </div>
                        
                    
                      </>
                    }  
                    {
                      type!="operador"&&<>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Status</p>
                          <div className="mt-1">
                            <StatusBadge status={chamado?.estado} color={statuses.filter((p)=>p.nome==chamado.estado).at(0)?.cor??"red"} />
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</p>
                          <div className="mt-1">
                            <PrioridadeBadge prioridade={chamado?.prioridade} color={prioridades.filter((p)=>p.nome==chamado.prioridade).at(0)?.cor??"red"} />
                          </div>
                        </div>
                      </>
                    }
                    {
                      type!="operador"&&<>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</p>
                          <p className="mt-1 text-sm text-ink">{chamado?.tipoServico}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Categoria</p>
                          <p className="mt-1 text-sm text-ink">{chamado?.categoriaProblema}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</p>
                          <p className="mt-1 text-sm text-ink">{chamado?.tecnicoResponsavel|| 'Não atribuído'}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Valor</p>
                          <p className="mt-1 text-sm font-semibold text-ink">
                            {chamado?.orcamento > 0 ? `Kz ${chamado?.orcamento.toLocaleString()}` : 'Não orçamentado'}
                          </p>
                        </div>
                      </>
                    }  
                  
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Descrição</p>
                    <p className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3 text-sm text-ink">
                      {chamado?.descricaoProblema}
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Urgencia Relatada</p>
                    <p className="mt-1 rounded-lg border border-line bg-brand-50/50 p-3 text-sm text-ink">
                      {chamado?.urgenciaRelatada}
                    </p>
                  </div>
                    {type!="operador"&&<>
                        <div className="mt-4">
                          <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Histórico</p>
                          <div className="mt-2">
                            <HistoricoTimeline historico={chamado?.historico} />
                          </div>
                        </div>
                      </>
                    }
                </div>
                <div className="w-full max-w-xl">
                    {
                      chamado?.anexos.map(
                        (call)=> <img src={call.caminho} />
                      )
                    }
                </div>
              </div>
          </div>
          
        </div>
        <div className="mt-4 flex items-center justify-end gap-3 border-t border-line pt-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
          >
            Fechar
          </button>
          <button
            onClick={() => {
              setChamadoSelecionado(chamado)
              setModalAberto(true)
              setVisualizandoChamado(null)
            }}
            className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
          >
            Editar
          </button>
        </div>
      </ModalLayout>
  )
}




