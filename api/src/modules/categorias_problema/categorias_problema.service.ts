import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_CATEGORIA_PROBLEMA } from './categorias_problema.data';

@Injectable()
export class CategoriasProblemaService {
    constructor(public prismaService:PrismaService){
    }
}
