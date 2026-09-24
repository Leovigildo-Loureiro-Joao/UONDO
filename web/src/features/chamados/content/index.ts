import type { IconType } from 'react-icons';

export { clienteContent } from './cliente';
export { adminContent } from './admin';
export { operadorContent } from './operador';
export { tecnicoContent } from './tecnico';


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
 campo: string, 
 label: string                  
}

export interface TableColumnContent{
 column:TableColumn[]|undefined
 addButton:boolean
 removeButton:boolean
 editButton:boolean
 triarButton:boolean
}
export interface StatsChamadoContent{
    title:string,
    cor:string,
    Icon:IconType,
    value:number
}

