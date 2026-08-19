import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_CATEGORIA_PROBLEMA } from './categorias_problema.data';

@Injectable()
export class CategoriasProblemaService {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.categoriaProblema.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_CATEGORIA_PROBLEMA) {
            await this.prismaService.categoriaProblema.create({
                data:element
            })    
        }
    }

}
