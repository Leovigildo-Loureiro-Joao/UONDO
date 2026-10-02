// ChamadosPage.tsx - Tela completa de gestão de chamados
import { useState, useEffect } from 'react'
import type { ChamadoAll, FiltrosChamado } from '../../api/type';
import { chamadoService } from '../../api/chamado.service';
import { BarraBuscaFilter } from '../../components/chamado-manager/BarraBusca';
import { TableChamados } from '../../components/chamado-manager/TableChamados';
import { StatsChamado } from '../../components/chamado-manager/stats/StatsChamado';
import { HeaderChamado } from '../../components/chamado-manager/HeaderChamado';
import { useChamadoManage } from '../../hooks/useChamadoManage';
import type { ChamdoManagerContent } from '../../content';
import type { TriagemAtualizacao } from '../../components/chamado-manager/props.type';
import type { UseFormReturn } from 'react-hook-form';
import { perfilService } from '@/services/perfils/perfil.service';



export default function AdminChamadosPage() {

  const [chamados,setChamado] = useState<ChamadoAll[]>([])
  const {handleSaveChamado,handleDeleteChamado,returnForm,handleTriarChamado,handleEditChamado,viewContent} = useChamadoManage();
  const [content,setContent]=useState<ChamdoManagerContent>()
  const [form, setForm] = useState<UseFormReturn<any>|undefined>()
  const [erroLista, setErroLista] = useState<string | null>(null)
  // id -> nome do técnico (só para exibir nome em vez do id; falha não bloqueia a tabela)
  const [mapaTecnicos, setMapaTecnicos] = useState<Record<string, string>>({})
  const functions={handleSaveChamado,handleTriarChamado,handleDeleteChamado,handleEditChamado}
  
  useEffect(()=>{
    findAll().catch(() => {})
  },[])

  // Carrega nomes dos técnicos 1x, só para quem vê a coluna (admin/operador).
  // A tabela NÃO chama /sugerir-tecnicos — isso fica só no modal de triagem.
  useEffect(() => {
    const papel = content?.content
    if (papel !== 'administrador' && papel !== 'operador') return
    let cancelled = false
    perfilService.perfilAllbyPapel('tecnico')
      .then((lista) => {
        if (cancelled) return
        const mapa: Record<string, string> = {}
        for (const t of lista ?? []) {
          if (t?.id && t?.nome) mapa[t.id] = t.nome
        }
        setMapaTecnicos(mapa)
      })
      .catch(() => {
        // sem nomes: a tabela mostra "Atribuído" e o filtro mostra o id.
        // Não limpar sessão aqui — o getAll já validou o login.
      })
    return () => { cancelled = true }
  }, [content?.content])

  
  const findAll = async (): Promise<void>=> {
    setErroLista(null)
    try {
      const chamados=await chamadoService.getAll()
      setChamado(chamados)
      const p =viewContent()
      setContent(p)
      const ps= returnForm(p.content);
      setForm(ps)
    } catch (e) {
      setErroLista(e instanceof Error ? e.message : 'Falha ao carregar chamados')
    }
  }

  const handleChanged = async (atualizacao?: TriagemAtualizacao): Promise<void> => {
    if (atualizacao?.id) {
      const { id, ...campos } = atualizacao
      setChamado((prev) => prev.map((c) => (c.id === id ? { ...c, ...campos } : c)))
    }
    await findAll()
  }

  const [filtros, setFiltros] = useState<FiltrosChamado>({
    status: [],
    prioridade: [],
    servico: [],
    categoria: [],
    responsavel: [],
    busca: ''
  })

  return (
    <div className="space-y-6">
      <HeaderChamado content={content?.header} />

      <StatsChamado 
        key={"stats-call"}
        chamados={chamados} 
        content={content?.stats} 
        type={content?.content}
      />   

      <BarraBuscaFilter 
        filtros={filtros} 
        setFiltros={setFiltros} 
        chamados={chamados}
        mapaTecnicos={mapaTecnicos}
      />

      <TableChamados 
        content={content?.table} 
        chamados={chamados}  
        type={content?.content} 
        form={form}
        filtros={filtros}
        functions={functions}
        mapaTecnicos={mapaTecnicos}
        onChanged={(a) => { void handleChanged(a) }}
      />
      {erroLista && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
          {erroLista} — <button onClick={() => void findAll()} className="font-bold underline">tentar de novo</button>
        </p>
      )}
    </div>
  )
}