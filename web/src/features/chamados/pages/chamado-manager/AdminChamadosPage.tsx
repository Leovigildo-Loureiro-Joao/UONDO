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
import type { UseFormReturn } from 'react-hook-form';



export default function AdminChamadosPage() {

  const [chamados,setChamado] = useState<ChamadoAll[]>([])
  const {handleSaveChamado,handleDeleteChamado,returnForm,handleTriarChamado,handleEditChamado,viewContent} = useChamadoManage();
  const [content,setContent]=useState<ChamdoManagerContent>()
  const [form, setForm] = useState<UseFormReturn<any>|undefined>()
  const functions={handleSaveChamado,handleTriarChamado,handleDeleteChamado,handleEditChamado}
  
  useEffect(()=>{
    findAll()
  },[])

  
  const findAll = async (): Promise<void>=> {
    const chamados=await chamadoService.getAll()
    setChamado(chamados)
    const p =viewContent()
    setContent(p)
    const ps= returnForm(p.content);
    setForm(ps)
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
      />

      <TableChamados 
        content={content?.table} 
        chamados={chamados}  
        type={content?.content} 
        form={form}
        filtros={filtros}
        functions={functions}
      />
    </div>
  )
}