import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_CALL_STATUS } from './chamado_estados.data';

@Injectable()
export class ChamadoEstadosService {
}
