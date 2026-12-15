import type { IconType } from 'react-icons';
import type { ChamadoAll } from '../api/type';

export { clienteContent } from './cliente';
export { adminContent } from './admin';
export { operadorContent } from './operador';
export { tecnicoContent } from './tecnico';
export {
  CHAMADO_MANAGER_CONTENTS,
  getChamadoManagerContent,
  normalizePapelChamado,
  definePageContent,
  type PapelChamado,
} from './map';


export interface ChamdoManagerContent{
    content:string,
    header:HeaderChamadoContent,
    stats:StatsChamadoContent[],
    table:TableColumnContent
}


export interface HeaderChamadoContent{
    title:string,
    detail:string,
    addButton:boolean
}

export interface TableColumn{
  // Chaves reais de ChamadoAll + 'acoes'. Se acrescentares uma coluna nova,
  // usa um keyof de ChamadoAll para o sort/filtro da TableChamados funcionar.
  campo: keyof ChamadoAll | 'acoes',
  label: string
}

export interface TableColumnContent{
 column:TableColumn[]|undefined
 addButton:boolean
 removeButton:boolean
 editButton:boolean
 triarButton:boolean
 atender:boolean
}
export interface StatsChamadoContent{
    title:string,
    cor:string,
    Icon:IconType,
    value:number
}

