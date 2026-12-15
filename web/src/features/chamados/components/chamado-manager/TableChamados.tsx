import { ChevronUpIcon, ChevronDownIcon, EyeIcon, PencilIcon, TrashIcon, ClipboardDocumentCheckIcon, WrenchScrewdriverIcon } from "@heroicons/react/24/outline"
import  { motion } from "motion/react"
import { useEffect, useMemo, useState } from "react"
import type { ChamadoAll } from "../../api/type"
import { StatusBadge } from "./BadgeStatus"
import type { TableProps } from "./props.type"
import { ModalCriarEditarChamado } from "./modals/modal-edit-criar/ModalCriarEditarChamado"
import { ModalViewChamado } from "./modals/modal-view/ModalViewChamado"
import { useDefaults } from "../../hooks/useDefaults"


export const TableChamados=({chamados,content,type, form,filtros,functions,onChanged,total,page,mapaTecnicos,onLastPage,onNextPage}:TableProps)=>{
    const [ordenacao, setOrdenacao] = useState<{ campo: keyof ChamadoAll; direcao: 'asc' | 'desc' }>({
        campo: 'dataEnvio',
        direcao: 'desc'
    })
    const {handleDeleteChamado,handleSaveChamado,handleAtender,handleTriarChamado}=functions;
    const [modalAberto, setModalAberto] = useState(false)
    const {categorias,defaults,prioridades,servicos,statuses} = useDefaults();
    const [visualizandoChamado, setVisualizandoChamado] = useState<ChamadoAll | null>(null)
    const [chamadoSelecionado, setChamadoSelecionado] = useState<ChamadoAll | undefined>()
    const authUser = localStorage.getItem("uondo_user") ?? "{}"
    const tecUser = JSON.parse(authUser) as { id?: string }
    const nomeTecnico = (id?: string | null) => {
      if (!id || id === "vazio") return null
      return mapaTecnicos?.[id] ?? null
    }
    const chamadosFiltrados = useMemo(() => {
      let resultado = [...chamados]
      // Busca
      if (filtros.busca) {
          const busca = filtros.busca.toLowerCase()
          resultado = resultado.filter(c => 
          c.codigo.toLowerCase().includes(busca) ||
          c.nome.toLowerCase().includes(busca) ||
          c.descricaoProblema.toLowerCase().includes(busca)
          )
      }

      // Filtros
      if (filtros.status.length > 0) {
          resultado = resultado.filter(c => filtros.status.includes(c.estado))
      }
      if (filtros.prioridade.length > 0) {
          resultado = resultado.filter(c => filtros.prioridade.includes(c.prioridade))
      }
      if (filtros.servico.length > 0) {
          resultado = resultado.filter(c => filtros.servico.includes(c.tipoServico))
      }
      if (filtros.categoria.length > 0) {
          resultado = resultado.filter(c => filtros.categoria.includes(c.categoriaProblema))
      }
      if (filtros.responsavel.length > 0) {
          resultado = resultado.filter(c => filtros.responsavel.includes(c.tecnicoResponsavel))
      }
      resultado=resultado.filter((p)=>type!="tecnico" || p.tecnicoResponsavel==tecUser.id)

  
      // Ordenação
      resultado.sort((a, b) => {
          const aVal = a[ordenacao.campo] || ''
          const bVal = b[ordenacao.campo] || ''
          if (aVal < bVal) return ordenacao.direcao === 'asc' ? -1 : 1
          if (aVal > bVal) return ordenacao.direcao === 'asc' ? 1 : -1
          return 0
      })

      return resultado
    }, [chamados, filtros, ordenacao])

    
    useEffect(()=>{
      defaults().catch(() => {})
    }
    ,[defaults])
  
  async function handleSave(e: HTMLFormElement, id?: string | undefined): Promise<any> {
     switch (type) {
        case "operador":
          try{
            const r = await handleTriarChamado(e,id!)
            setChamadoSelecionado(undefined)
            setVisualizandoChamado(null)
            return r
          }catch(err){
            throw err
          }
        case "administrador":
        default:
          try{
            const r = await handleSaveChamado(e,id)
            setChamadoSelecionado(undefined)
            setVisualizandoChamado(null)
            return r
          }catch(err){
            throw err
          }
      }
  }

  return content&&<>
    <div className="overflow-hidden rounded-lg border border-line bg-white/75 shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-brand-50/70">
              {content.column&&content.column.map(({ campo, label }) => (
                <th
                  key={campo}
                  onClick={() => {
                    if (campo !== 'acoes') {
                      setOrdenacao({
                        campo: campo as keyof ChamadoAll,
                        direcao: ordenacao.campo === campo && ordenacao.direcao === 'asc' ? 'desc' : 'asc'
                      })
                    }
                  }}
                  className={`px-4 py-3 text-xs font-bold uppercase tracking-[0.05em] text-muted ${
                    campo !== 'acoes' ? 'cursor-pointer hover:text-ink' : ''
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {label}
                    {campo !== 'acoes' && ordenacao.campo === campo && (
                      ordenacao.direcao === 'asc' ? <ChevronUpIcon className="h-3 w-3" /> : <ChevronDownIcon className="h-3 w-3" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {chamadosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-muted">
                  Nenhum chamado encontrado
                </td>
              </tr>
            ) : (
              chamadosFiltrados
              .map((chamado, index) => (
                <motion.tr
                  key={chamado.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                  className="transition-colors"
                >
                  <td className="px-4 py-3">
                    <p className="text-xs text-muted">{chamado.codigo}</p>
                  </td>

                   {type!="cliente"&&<>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{chamado.nome}</p>
                    </td>
                  </>}
                  <td className="px-4 py-3">
                    {statuses.filter((p)=> p.codigo==chamado.estado).map((p)=>{
                      return <StatusBadge status={p.nome} color={p.cor!} />
                    })}
                  </td>

                  {type!="operador"&&
                    <>
                      <td className="px-4 py-3">
                        {servicos.filter((p)=> p.codigo==chamado.tipoServico).map((p)=>{
                          return <p className="text-sm text-muted">{p.nome}</p>
                        })}
                      </td>
                    </>
                  }
                  {type!="cliente"&&<>
                    <td className="px-4 py-3">
                      {chamado.prioridade?prioridades.filter((p)=> p.codigo==chamado.prioridade).map((p)=>{
                        return <StatusBadge status={p.nome} color={p.cor!} />
                      }):<StatusBadge status={"Indefinido"} color={"gray"} />
                    }
                    </td>
                  </>}
                  {(type!="cliente"&&type!="operador"&&type!="administrador")&&
                    <>
                      <td className="px-4 py-3">
                          {categorias.filter((p)=> p.codigo==chamado.categoriaProblema).map((p)=>{
                            return <p className="text-sm text-muted">{p.nome}</p>
                          })}
                      </td>
                    </>
                  }
                  {type!="tecnico"&&
                    <>
                      <td className="px-4 py-3">
                        {
                          chamado.tecnicoResponsavel !="vazio"?
                          <p className="text-sm text-muted">{nomeTecnico(chamado.tecnicoResponsavel) ?? 'Atribuído'}</p>
                          :<p className="text-sm text-muted">{'Não atribuído'}</p>
                        }
                        
                      </td>
                    </>
                  }
                  {type=="operador"&&
                    <>
                      <td className="px-4 py-3">
                        <p className="text-sm text-muted">{chamado.descricaoProblema.substring(0,15).concat("...")|| 'Indefinido'}</p>
                      </td>
                    
                    </>
                  }
                  
                  {(type!="cliente"&&type!="administrador")&&
                    <>
                      <td className="px-4 py-3">
                        <p className="text-sm text-muted">
                          {
                            chamado.dataAgendada?
                          (new Date(chamado.dataAgendada).toLocaleDateString('pt-PT'))
                          :"Não marcaada"
                          }
                        </p>
                      </td>
                    </>
                  }
                  
                  {type!="tecnico"&&
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted">
                        {new Date(chamado.dataEnvio).toLocaleDateString('pt-PT')}
                      </p>
                    </td>
                  }

                  {(type!="operador"&&type!="tecnico")&&
                    <>
                      <td className="px-4 py-3">
                        <p className="text-sm font-semibold text-ink">
                          {chamado.orcamento > 0 ? `Kz ${chamado.orcamento.toLocaleString()}` : '-'}
                        </p>
                      </td>
                    </>
                  }
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>  {
                          setModalAberto(true)
                          setVisualizandoChamado(chamado)
                        }}
                        className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                        title="Visualizar"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      {
                        content.editButton&&
                          <button
                            onClick={() => {
                              setChamadoSelecionado(chamado)
                              setModalAberto(true)
                            }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Editar"
                          >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      }
                      {
                        content.triarButton&&
                          <button
                            onClick={() => {
                              setChamadoSelecionado(chamado)
                              setModalAberto(true)
                            }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Triar"
                          >
                          <ClipboardDocumentCheckIcon className="h-4 w-4" />
                        </button>
                      }
                       {
                        content.atender&&
                          <button
                            type="button"
                            onClick={() => {
                             if (chamado?.id) handleAtender(chamado.id)
                            }}
                          className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                          title="Atender"
                          >
                          <WrenchScrewdriverIcon  className="h-4 w-4" />
                        </button>
                      }
                      {
                        content.removeButton&&
                          <button
                            type="button"
                            onClick={() => handleDeleteChamado(chamado.id)}
                            className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                            title="Excluir"
                          >
                            <TrashIcon className="h-4 w-4" />
                        </button>
                      }
                      
                      
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Rodapé da Tabela */}
      <div className="flex items-center justify-between border-t border-line px-4 py-3">
        <p className="text-sm text-muted">
          Mostrando {chamadosFiltrados.length} de {total} chamados
        </p>
        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-line px-3 py-1 text-sm text-muted hover:bg-brand-50"  onClick={() => onLastPage()}>
            Anterior
          </button>
          <span className="px-3 py-1 text-sm font-semibold text-ink">{page}</span>
          <button className="rounded-lg border border-line px-3 py-1 text-sm text-muted hover:bg-brand-50" onClick={() => onNextPage()}>
            Próximo
          </button>
        </div>
      </div>
    </div>
    {
    chamadoSelecionado&& form &&
      <ModalCriarEditarChamado
        key={chamadoSelecionado.id}
        categoria={categorias}
        prioridades={prioridades}
        servicos={servicos}
        statuses={statuses}
        setChamadoSelecionado={setChamadoSelecionado}
        isOpen={modalAberto&&chamadoSelecionado!=undefined}
        type={type}
        onClose={() => {
          setModalAberto(false)
          setChamadoSelecionado(undefined)
        }}
        form={form as never}
        chamado={chamadoSelecionado}
        onSave={(e, id) => content.triarButton ? handleTriarChamado(e, id!) : handleSaveChamado(e, id)}
        onSaved={(atualizacao) => {
          setModalAberto(false)
          setChamadoSelecionado(undefined)
          onChanged?.(atualizacao)
        }}
      />
    }
    {
    visualizandoChamado && form &&
      <ModalViewChamado
        setChamadoSelecionado={setChamadoSelecionado}
        setVisualizandoChamado={setVisualizandoChamado}
        type={type}
        isOpen={modalAberto&&visualizandoChamado!=null}
        onClose={() => {
          setModalAberto(false)
          setVisualizandoChamado(null)
        }}
        onEdit={(chamado) => {
          setVisualizandoChamado(null)
          setChamadoSelecionado(chamado)
          setModalAberto(true)
        }}
        statuses={statuses}
        form={form as never}
        prioridades={prioridades}
        servicos={servicos}
        categoria={categorias}
        key={"modal-view-call"}
        chamado={visualizandoChamado}
        onSave={handleSave}
      />
      }
      
  </>
}