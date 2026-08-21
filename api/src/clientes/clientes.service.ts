import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { LeadClienteDto } from './dto';
import { TiposClientesService } from 'src/tipos_clientes/tipos_clientes.service';
import { ClientesPersistence } from './clientes.persistence';

@Injectable()
export class ClientesService {
    constructor(
        public persistence:ClientesPersistence
    ) {
    }
    
    public async processClientLeadId(lead:LeadClienteDto){
        const isCliente=await this.persistence.IsClienteEmailNotExists(lead.email)
        if (isCliente) {
           return await this.persistence.criarLead(lead)
        }else{
           return await this.persistence.findByEmail(lead.email)
        }
    }


}
