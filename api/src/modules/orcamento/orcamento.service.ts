import { Injectable } from '@nestjs/common';
import { OrcamentoRepository } from './orcamento.repository';

@Injectable()
export class OrcamentoService {
    
    constructor(public repository:OrcamentoRepository) {
    }

    public async quantiaChamado(chamadoId:string){
        const orcamentos= await this.repository.findByChamadoId(chamadoId)
        let money:number=0;
        for (const orcamento of orcamentos) {
            money+=orcamento.valorTotal.toNumber()
        }
        return money
    }
}
