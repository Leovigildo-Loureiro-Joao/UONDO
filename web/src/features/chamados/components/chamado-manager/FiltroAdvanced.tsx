import  { motion } from "motion/react"
import type { FiltroAdvancedProps } from "../props.type";


export const FilterAdvanced=({filtrosAbertos,chamados,filtros,setFiltros,mapaTecnicos}:FiltroAdvancedProps)=>{
    const opcoesStatus = Array.from(new Set(chamados.filter((ch)=> ch.estado!="").map(c => c.estado)))
    const opcoesPrioridade = Array.from(new Set(chamados.filter((ch)=> ch.prioridade!==null).map(c => c.prioridade)))
    const opcoesServico = Array.from(new Set(chamados.filter((ch)=> ch.tipoServico!==null).map(c => c.tipoServico)))
    const opcoesCategoria = Array.from(new Set(chamados.map(c => c.categoriaProblema)))
    const opcoesResponsavel = Array.from(new Set(chamados.filter((ch)=> ch.tecnicoResponsavel!="vazio").map(c => c.tecnicoResponsavel)))
    return  filtrosAbertos && 
            (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Status</label>
                  <div className="mt-2 space-y-1">
                    {opcoesStatus.map(status => (
                      <label key={status} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={filtros.status.includes(status)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFiltros({ ...filtros, status: [...filtros.status, status] })
                            } else {
                              setFiltros({ ...filtros, status: filtros.status.filter(s => s !== status) })
                            }
                          }}
                          className="rounded border-line text-brand-500 focus:ring-brand-500"
                        />
                        {status}
                      </label>
                    ))}
                  </div>
                </div>
    
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Prioridade</label>
                  <div className="mt-2 space-y-1">
                    {opcoesPrioridade.map(prioridade => (
                      <label key={prioridade} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={filtros.prioridade.includes(prioridade)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFiltros({ ...filtros, prioridade: [...filtros.prioridade, prioridade] })
                            } else {
                              setFiltros({ ...filtros, prioridade: filtros.prioridade.filter(p => p !== prioridade) })
                            }
                          }}
                          className="rounded border-line text-brand-500 focus:ring-brand-500"
                        />
                        {prioridade}
                      </label>
                    ))}
                  </div>
                </div>
    
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Serviço</label>
                  <div className="mt-2 space-y-1">
                    {opcoesServico.map(servico => (
                      <label key={servico} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={filtros.servico.includes(servico)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFiltros({ ...filtros, servico: [...filtros.servico, servico] })
                            } else {
                              setFiltros({ ...filtros, servico: filtros.servico.filter(s => s !== servico) })
                            }
                          }}
                          className="rounded border-line text-brand-500 focus:ring-brand-500"
                        />
                        {servico}
                      </label>
                    ))}
                  </div>
                </div>
    
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.10em] text-muted">Técnico</label>
                  <div className="mt-2 space-y-1">
                    {opcoesResponsavel.map(responsavel => (
                      <label key={responsavel} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={filtros.responsavel.includes(responsavel)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFiltros({ ...filtros, responsavel: [...filtros.responsavel, responsavel] })
                            } else {
                              setFiltros({ ...filtros, responsavel: filtros.responsavel.filter(r => r !== responsavel) })
                            }
                          }}
                          className="rounded border-line text-brand-500 focus:ring-brand-500"
                        />
                        {mapaTecnicos?.[responsavel] ?? responsavel}
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
    }
