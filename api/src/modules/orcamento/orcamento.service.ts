import { Injectable } from '@nestjs/common';
import { OrcamentoRepository } from './orcamento.repository';

@Injectable()
export class OrcamentoService {
    
    constructor(public repository:OrcamentoRepository) {
    }

  
}
