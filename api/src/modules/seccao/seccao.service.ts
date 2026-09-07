import { Injectable } from '@nestjs/common';
import { SeccaoRepository } from './seccao.repository';

@Injectable()
export class SeccaoService {
    
    constructor(public repository:SeccaoRepository
    ) {
        
        
    }


}
