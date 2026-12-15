import type { IconType } from 'react-icons';
import type { AtendimentoAll } from '../api/type';

export { adminContent } from './admin';
export { tecnicoContent } from './tecnico';
export {
  ATENDIMENTO_MANAGER_CONTENTS,
  getAtendimentoContent,
  normalizePapelAtendimento,
  type PapelAtendimento,
} from './map';


export interface AtendimentoManagerContent{
    content:string,
    header:HeaderAtendimentoContent,
    stats:StatsAtendimentoContent[],
    table:TableColumnContent
}


export interface HeaderAtendimentoContent{
    title:string,
    detail:string,
    addButton:boolean
}

export interface TableColumn{
  campo: keyof AtendimentoAll | 'acoes',
  label: string
}

export interface TableColumnContent{
  column:TableColumn[]|undefined
  addButton:boolean
  removeButton:boolean
  editButton:boolean
  diagnosticar:boolean
}
export interface StatsAtendimentoContent{
    title:string,
    cor:string,
    Icon:IconType,
    value:number
}
