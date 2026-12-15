import { useTecnicosSugeridos } from "@/features/chamados/hooks/useTecnicosSugeridos"
import FormField from "../../../abrir-chamado/FormField"
import type { FormCallProps } from "./props"
import { useEffect, useState } from "react"
import type { TecnicoSugerido } from "@/services/perfils/perfil.service"

const hojeISO = () => new Date().toISOString().slice(0, 10)
const dataISO = (d?: Date | string | null) => {
  if (!d) return ""
  const iso = new Date(d).toISOString().slice(0, 10)
  return iso || ""
}




export const FormCall=({form,setView,categoria,prioridades,servicos,chamado,onSave,onSaved,onClose}:FormCallProps)=>{
    const [submitError, setSubmitError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)
    const {register} = form


    const [servicoSel, setServicoSel] = useState(() => chamado?.tipoServico || "")
    const [categoriaSel, setCategoriaSel] = useState(() => chamado?.categoriaProblema || "")
    const [prioridadeSel, setPrioridadeSel] = useState(() => chamado?.prioridade || "")

    const { tecnicos, loading: loadingTec, erro: erroTec } = useTecnicosSugeridos(servicoSel, categoriaSel)

    const temTecAtual = chamado?.tecnicoResponsavel && chamado.tecnicoResponsavel !== "vazio" ? chamado.tecnicoResponsavel : ""
    const [tecnicoSel, setTecnicoSel] = useState(temTecAtual)
    const [tecTocado, setTecTocado] = useState(false)
    const [etapa, setEtapa] = useState(0)
    const [buscaTec, setBuscaTec] = useState("")
    const normBusca = buscaTec.trim().toLowerCase()
    const listaTec = tecnicos.filter((t) => !normBusca || t.nome.toLowerCase().includes(normBusca))
    // Se o chamado trocar sem remontar, repõe tudo do novo chamado
    const chamadoId = chamado?.id
    useEffect(() => {
      setServicoSel(chamado?.tipoServico || "")
      setCategoriaSel(chamado?.categoriaProblema || "")
      setPrioridadeSel(chamado?.prioridade || "")
      setTecnicoSel(temTecAtual)
      setTecTocado(false)
      setEtapa(0)
      setSubmitError(null)
    }, [chamadoId])

    const vazio:TecnicoSugerido={
      nome:"Vazio",
      motivo:"Selecione um tecnico",
      id:"",
      sugerido:false,
      capacidadeMax:0,
      emCurso:0,
      lotado:false,
      pontos:0
    }

    const hoje = hojeISO()
    const dataDefault = dataISO(chamado?.dataAgendada) || hoje

    const TecnicoSel=({tecnico}:{tecnico:TecnicoSugerido|null})=>{
      return <>
      <div>
        <p className="truncate text-sm font-semibold text-ink pb-2">
          Selecionar Tecnico
        </p>
        <div
          key={tecnico?.id||""}
          className={`flex items-center gap-3 h-28 rounded-lg border px-3  ${tecnico&&tecnico.id!==""? "border-green-500 bg-green-50/60" : "border-line bg-white"}`}
        >
          {tecnico&&
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${tecnico&&tecnico.id!=="" ? "bg-green-500 text-white" : "bg-brand-100 text-brand-700"}`}>
            {tecnico.nome.charAt(0).toUpperCase()}
          </span>
          }
          <div className="min-w-0 flex-1">
            {tecnico&&<>
              <p className="truncate text-sm font-semibold text-ink">
                {tecnico.nome}
                {tecnico.sugerido && <span className="ml-1 text-xs font-normal text-brand-600">★ sugerido</span>}
              </p>
              <p className="truncate text-xs text-muted">{tecnico.motivo}</p>
            </>
            
            }
            <button
                type="submit"
                data-action="next"
                onClick={() => { setTecnicoSel(""); setTecTocado(true) }}
              className="shrink-0 rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 translate-y-2"
            >
              {tecnico&&tecnico?.id!==""?"Desconectar":"Conectar a um tecnico"}
            </button>
          </div>         
        </div>
      </div>
      </>      
    }
    return (
        <form className="mt-4 space-y-4" onSubmit={async (e) => {
            e.preventDefault()
            const action = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("data-action")

            if (action === "next") {
              setEtapa(1)
              return
            }
            if (!tecnicoSel) {
              setSubmitError("Conecte um técnico antes de gravar")
              return
            }
  
            setSubmitError(null)
            setSubmitting(true)
            try {
              const r = await onSave(e.currentTarget as HTMLFormElement,chamado?.id)
              if (r !== undefined) onSaved?.({
                id: chamado?.id ?? "",
                tipoServico: servicoSel || undefined,
                categoriaProblema: categoriaSel || undefined,
                prioridade: prioridadeSel || undefined,
                tecnicoResponsavel: tecnicoSel || undefined,
                // O backend move para ordem 2 (em_triagem); o refetch confirma
                estado: "em_triagem",
              })
            } catch (err) {
              setSubmitError(err instanceof Error ? err.message : 'Falha ao gravar')
            } finally {
              setSubmitting(false)
            }
        }}>

          <div className="overflow-y-scroll h-72">
            <div className={etapa === 0 ? "grid gap-4 md:grid-cols-2" : "hidden"} key="etapa-dados">
            <FormField 
              as="select" 
              labelText="Seleciona a categoria do chamado?" 
              name="categoria" 
              value={categoriaSel}
              onChange={(e) => setCategoriaSel(e.target.value)}
              required>
                <option value="">Selecione</option>
                {categoria.map((tipo) => (tipo.codigo.includes("interno")?<></>:
                <option key={tipo.codigo} value={tipo.codigo}>
                    {tipo.nome}
              </option>
                ))}
            </FormField>

            <FormField 
              as="select" 
              labelText="Qual servico do chamado?" 
              name="servico" 
              value={servicoSel}
              onChange={(e) => setServicoSel(e.target.value)}
              required>
                <option value="">Selecione</option>
                {servicos.map((tipo) => (tipo.codigo.includes("interno")?<></>:
                <option key={tipo.codigo} value={tipo.codigo}>
                    {tipo.nome}
              </option>
                ))}
            </FormField>

            <FormField 
              as="select" 
              labelText="Que prioridade este chamado se encontra?" 
              name="prioridade" 
              value={prioridadeSel}
              onChange={(e) => setPrioridadeSel(e.target.value)}
              required>
                <option value="">Selecione</option>
                {prioridades.map((tipo) => (tipo.codigo.includes("interno")?<></>:
                <option key={tipo.codigo} value={tipo.codigo}>
                    {tipo.nome}
              </option>
                ))}
            </FormField>

            <FormField
              key={"dataAgendada"}
              labelText={"Data para o diagnostico"}
              name={"dataAgendada"}
              defaultValue={dataDefault}
              min={hoje}
              type="date"
              required
            />

            <FormField
              as="textarea"
              key={"observacoes"}
              labelText={"Observações"}
              name={"observacoes"}
              placeholder={"Descreva o que observou"}
              defaultValue={chamado?.observacoesInternas||""}
              required
            />

            {
              tecnicoSel!="" 
              ?
              listaTec.map((tec)=>[
              (tec.id===tecnicoSel||tec.id===chamado?.tecnicoResponsavel) &&<TecnicoSel tecnico={tec} />
              ])
              :<TecnicoSel tecnico={vazio} />
            }
              
          </div>

          <div className={etapa === 1 ? "space-y-2 rounded-lg border border-line p-3" : "hidden"}>
            <p className="text-sm font-bold text-ink">Técnicos disponíveis</p>
            <p className="-mt-1 text-xs text-muted">Ordenados por especialidade e carga. Conecte 1 para a triagem.</p>
                <input
                  type="text"
                  value={buscaTec}
                  onChange={(e) => setBuscaTec(e.target.value)}
                  placeholder="Pesquisar técnico…"
                  className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
                />
                {/* Vai no POST no lugar do select (name="tecnico") */}
                <input type="hidden" name="tecnico" value={tecnicoSel} />
                {loadingTec && <p className="px-1 text-xs text-muted">A sugerir técnicos…</p>}
                {erroTec && <p className="px-1 text-xs text-amber-600">{erroTec}</p>}
                {!loadingTec && listaTec.length === 0 && (
                  <p className="px-1 text-xs text-muted">Sem técnicos disponíveis.</p>
                )}
                <div className="overflow-y-scroll h-48">
                  {listaTec.map((t) => {
                    const conectado = tecnicoSel === t.id
                    const pct = Math.min(100, Math.round((t.emCurso / Math.max(1, t.capacidadeMax)) * 100))
                    return (
                      <div
                        key={t.id}
                        className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${conectado ? "border-green-500 bg-green-50/60" : "border-line bg-white"}`}
                      >
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${conectado ? "bg-green-500 text-white" : "bg-brand-100 text-brand-700"}`}>
                          {t.nome.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink">
                            {t.nome}
                            {t.sugerido && <span className="ml-1 text-xs font-normal text-brand-600">★ sugerido</span>}
                          </p>
                          <p className="truncate text-xs text-muted">{t.motivo}</p>
                          <div className="mt-1 h-1.5 w-full max-w-[180px] rounded bg-line">
                            <div className={`h-1.5 rounded ${t.lotado ? "bg-red-500" : pct >= 70 ? "bg-amber-500" : "bg-green-500"}`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                        {conectado ? (
                          <button
                            type="button"
                            onClick={() => { setTecnicoSel(""); setTecTocado(true) }}
                            className="shrink-0 rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            Desconectar
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => { setTecnicoSel(t.id); setTecTocado(true); setSubmitError(null);setEtapa(0) }}
                            className="shrink-0 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                          >
                            Conectar
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
          </div>
          </div>
          

          <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
            {submitError && (
              <p className="mr-auto rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{submitError}</p>
            )}
            {etapa === 0 ? (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
                >
                   {setView? 'Checar novamente' : 'Cancelar'}
                </button>
                <button
                  type="submit"
                  data-action="save"
                  disabled={submitting}
                  className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700 disabled:opacity-60"
                >
                  {submitting ? 'A gravar...' : (chamado ? 'Gravar triagem' : 'Criar Chamado')}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setEtapa(0)}
                  className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
                >
                  Voltar
                </button>
                
              </>
            )}
          </div>
        </form>
    )
}

