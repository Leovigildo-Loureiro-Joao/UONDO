import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_CATEGORIA_PROBLEMA } from './categorias_problema.data';

@Injectable()
export class CategoriasProblemaRepository {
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

    public async findById(id:string){
        const categoriaProblema= await this.prismaService.categoriaProblema.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!categoriaProblema){
            throw new NotFoundException("Categoria Problema dont exists")
        }
        return categoriaProblema
    }
}
