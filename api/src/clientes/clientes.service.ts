import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { LeadClienteDto } from './dto';
import { TiposClientesService } from 'src/tipos_clientes/tipos_clientes.service';
import { ClientesRepository } from './clientes.repository';

@Injectable()
export class ClientesService {
    constructor(
        public repository:ClientesRepository
    ) {
    }
    



}
