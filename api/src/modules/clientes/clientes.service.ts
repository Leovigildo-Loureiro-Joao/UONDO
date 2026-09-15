import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { LeadClienteDto } from './dto';
import { TiposClientesService } from 'src/modules/tipos_clientes/tipos_clientes.service';
import { ClientesRepository } from './clientes.repository';

@Injectable()
export class ClientesService {
    constructor(
        public repository:ClientesRepository
    ) {
    }

    public async getLeadByEmail(email:string){
        const lead = await this.repository.findLeadByEmail(email)
        if(!lead) throw new NotFoundException('Lead não encontrado')
        return lead
    }
    



}
