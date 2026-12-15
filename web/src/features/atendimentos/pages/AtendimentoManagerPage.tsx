// AtendimentoManagerPage.tsx - Gestão de atendimentos (tecnico + admin)
import { useEffect, useState } from 'react'
import type { AtendimentoAll, FiltrosAtendimento } from '../api/type';
import { atendimentoService } from '../api/atendimento.service';
import { TableAtendimentos } from '../components/TableAtendimentos';
import { StatsAtendimento } from '../components/StatsAtendimento';
import { HeaderAtendimento } from '../components/HeaderAtendimento';
import { useAtendimentoManage } from '../hooks/useAtendimentoManage';
import type { AtendimentoManagerContent } from '../content';
import { useConfirmModal } from '@/hooks/useComfirnModal';
import { TrashIcon } from '@heroicons/react/24/outline';


export default function AtendimentoManagerPage() {

  const [atendimentos, setAtendimentos] = useState<AtendimentoAll[]>([])
  const { handleSaveDiagnostico, handleDeleteAtendimento, viewContent } = useAtendimentoManage();
  const [content, setContent] = useState<AtendimentoManagerContent>()
  const [erroLista, setErroLista] = useState<string | null>(null)
  const { ModalComponent, confirm } = useConfirmModal()
  const [filtros, setFiltros] = useState<FiltrosAtendimento>({ busca: '' })

  useEffect(() => {
    findAll().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const actionDelete = async (id: string) => {
    if (!id) {
      const msg = 'Id do atendimento inválido';
      setErroLista(msg);
      throw new Error(msg);
    }
    try {
      await handleDeleteAtendimento(id);
      await findAll();
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Falha ao excluir atendimento';
      setErroLista(msg);
      console.error('Erro ao excluir atendimento:', error);
      throw error instanceof Error ? error : new Error(msg);
    }
  }

  const handleDelete = (id: string) => {
    if (!id) {
      setErroLista('Id do atendimento inválido');
      return;
    }
    void confirm({
      type: 'delete',
      title: 'Excluir atendimento',
      message: 'Tem a certeza que deseja excluir este atendimento? Esta ação não pode ser desfeita.',
      confirmText: 'Excluir',
      isDestructive: true,
      customIcon: <TrashIcon className="h-16 w-16 text-3xl text-red-600 dark:text-red-400" />,
      onConfirm: () => actionDelete(id),
    });
  }

  const findAll = async (): Promise<void> => {
    setErroLista(null)
    try {
      const p = viewContent()
      setContent(p)
      const lista = await atendimentoService.listar()
      setAtendimentos(lista)
    } catch (e) {
      setErroLista(e instanceof Error ? e.message : 'Falha ao carregar atendimentos')
    }
  }

  const handleChanged = async (): Promise<void> => {
    await findAll()
  }

  const functions = { handleSaveDiagnostico, handleDelete }

  return (
    <div className="space-y-6">
      <HeaderAtendimento content={content?.header} />

      <StatsAtendimento
        atendimentos={atendimentos}
        content={content?.stats}
      />

      <TableAtendimentos
        atendimentos={atendimentos}
        filtros={filtros}
        setFiltros={setFiltros}
        content={content?.table}
        type={content?.content}
        functions={functions}
        onChanged={() => { void handleChanged() }}
      />
      <ModalComponent />
      {erroLista && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
          {erroLista} — <button onClick={() => void findAll()} className="font-bold underline">tentar de novo</button>
        </p>
      )}
    </div>
  )
}
