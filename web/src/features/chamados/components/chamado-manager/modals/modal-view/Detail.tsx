import type { ChamadoAll } from "@/features/chamados/api/type"
import { PrioridadeBadge } from "../../BadgeProrprietes"
import { StatusBadge } from "../../BadgeStatus"
import { HistoricoTimeline } from "../../HistoricoTimiline"
import type { Type } from "@/services/catalogos/type"

interface DetailProps {
  statuses:Type[]
  prioridades:Type[]
  chamado?: ChamadoAll
  type:"operador"|"administrador"|"tecnico"|"cliente"|undefined|string
}

  export const Detail=({chamado,type,statuses,prioridades}:DetailProps)=>{
    return  chamado&&<div className="w-full max-w-xl">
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
                        <StatusBadge status={chamado?.estado!} color={statuses.filter((p)=>p.nome==chamado?.estado).at(0)?.cor??"red"} />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</p>
                      <div className="mt-1">
                        <PrioridadeBadge prioridade={chamado?.prioridade!} color={prioridades.filter((p)=>p.nome==chamado?.prioridade).at(0)?.cor??"red"} />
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
  }