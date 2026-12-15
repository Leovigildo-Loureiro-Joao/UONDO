export interface Defaults {
    codigo:string,
    nome:string,
    descricao:string
}


export interface DefaultsStatus extends Defaults {
    ordem:number, 
    ehFinal:boolean,
    cor:string
}


export interface DefaultsCallStatus extends DefaultsStatus {
    destacarPainel:boolean
}

export interface DefaultsCallPriority extends Defaults {
    nivel:number, 
    destacarPainel:boolean
    cor:string
}

