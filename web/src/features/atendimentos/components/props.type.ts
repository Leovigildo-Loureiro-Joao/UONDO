import type { AtendimentoAll, FiltrosAtendimento } from "../api/type"
import type { TableColumnContent } from "../content"

export interface TableAtendimentosProps {
    atendimentos: AtendimentoAll[]
    filtros: FiltrosAtendimento
    setFiltros: React.Dispatch<React.SetStateAction<FiltrosAtendimento>>
    content: TableColumnContent | undefined
    type: "administrador" | "tecnico" | undefined | string
    functions: {
        handleSaveDiagnostico: (form: HTMLFormElement, id?: string) => Promise<any>
        handleDelete: (id: string) => void
    }
    onChanged?: () => void
}
