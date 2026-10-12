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
import { useConfirmModal } from '@/hooks/useComfirnModal';
import { TrashIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/outline';



export default function AdminChamadosPage() {

  const [chamados,setChamado] = useState<ChamadoAll[]>([])
  const {handleSaveChamado,handleDeleteChamado,returnForm,handleTriarChamado,handleAtenderChamado,handleEditChamado,viewContent} = useChamadoManage();
  const [content,setContent]=useState<ChamdoManagerContent>()
  const [form, setForm] = useState<UseFormReturn<any>|undefined>()
  const [erroLista, setErroLista] = useState<string | null>(null)
  const [page,setPage]=useState(1)
  const [limit]=useState(20)
  const [total,setTotal]=useState<number>(0)
  const {ModalComponent,confirm} = useConfirmModal()
  // id -> nome do técnico (só para exibir nome em vez do id; falha não bloqueia a tabela)
  const [mapaTecnicos, setMapaTecnicos] = useState<Record<string, string>>({})
  
  
  useEffect(()=>{
    findAll().catch(() => {})

  },[])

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


  const actionAtender = async (id:string) =>{
     if (!id) {
       const msg = 'Id do chamado inválido';
       setErroLista(msg);
       throw new Error(msg);
     }
     try {
       await handleAtenderChamado(id);
       await findAll();
     } catch (error) {
       const msg = error instanceof Error ? error.message : 'Falha ao iniciar atendimento';
       setErroLista(msg);
       console.error('Erro ao atender chamado:', error);
       throw error instanceof Error ? error : new Error(msg);
     }
  }

  const handleAtender = (id: string) => {
    if (!id) {
      setErroLista('Id do chamado inválido');
      return;
    }
    void confirm({
        type: 'save',
        title: 'Iniciar Atendimento',
        message: 'Após confirmar, o chamado entra em atendimento e ficará visível nos seus atendimentos.',
        confirmText: 'Diagnosticar',
        customIcon: <WrenchScrewdriverIcon  className="h-16 w-16 text-3xl text-yellow-600 dark:text-yellow-400" />,
        onConfirm: () => actionAtender(id)
    });
  }

  const actionDelete = async (id: string) => {
    if (!id) {
      const msg = 'Id do chamado inválido';
      setErroLista(msg);
      throw new Error(msg);
    }
    try {
      await handleDeleteChamado(id);
      await findAll();
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Falha ao excluir chamado';
      setErroLista(msg);
      console.error('Erro ao excluir chamado:', error);
      throw error instanceof Error ? error : new Error(msg);
    }
  }

  const handleDelete = (id: string) => {
    if (!id) {
      setErroLista('Id do chamado inválido');
      return;
    }
    void confirm({
      type: 'delete',
      title: 'Excluir chamado',
      message: 'Tem a certeza que deseja excluir este chamado? Esta ação não pode ser desfeita.',
      confirmText: 'Excluir',
      isDestructive: true,
      customIcon: <TrashIcon className="h-16 w-16 text-3xl text-red-600 dark:text-red-400" />,
      onConfirm: () => actionDelete(id),
    });
  }
  
  const findAll = async (): Promise<void>=> {
    setErroLista(null)
    try {
      const p =viewContent()
      setContent(p)
      const ps= returnForm(p.content);
      setForm(ps)
      const {chamados,total}= await allContet(p.content)
      setTotal(total)
      setChamado(chamados)
    } catch (e) {
      setErroLista(e instanceof Error ? e.message : 'Falha ao carregar chamados')
    }
  }

  const allContet=async(content:string)=>{
    switch (content) {
      case "cliente":
       return await chamadoService.listarMeus(page,limit)
      case "tecnico":
       return await chamadoService.listarAtribuidos(page,limit)
      default:
        return await chamadoService.getAll(page,limit)
    }
  }

  

  const handleChanged = async (atualizacao?: TriagemAtualizacao): Promise<void> => {
    if (atualizacao?.id) {
      const { id, ...campos } = atualizacao
      setChamado((prev) => prev.map((c) => (c.id === id ? { ...c, ...campos } : c)))
    }
    await findAll()
  }

  const functions={handleSaveChamado,handleAtender,handleTriarChamado,handleDeleteChamado:handleDelete,handleEditChamado}
  const [filtros, setFiltros] = useState<FiltrosChamado>({
    status: [],
    prioridade: [],
    servico: [],
    categoria: [],
    responsavel: [],
    busca: ''
  })

  const onNextPage=()=>{
    setPage(page+1)
    findAll()
  }

  const onLastPage=()=>{
    if(page>0){
      setPage(page-1)
      findAll()
    }
      
  }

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
        page={page}
        total={total}
        onNextPage={onNextPage}
        onLastPage={onLastPage}
        content={content?.table} 
        chamados={chamados}  
        type={content?.content} 
        form={form}
        filtros={filtros}
        functions={functions}
        mapaTecnicos={mapaTecnicos}
        onChanged={(a) => { void handleChanged(a) }}
      />
      <ModalComponent/>
      {erroLista && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
          {erroLista} — <button onClick={() => void findAll()} className="font-bold underline">tentar de novo</button>
        </p>
      )}
    </div>
  )
}