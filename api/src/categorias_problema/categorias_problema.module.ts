import { Module } from '@nestjs/common';
import { CategoriasProblemaService } from './categorias_problema.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CategoriasProblemaPersistence } from './categorias_problema.persistence';

@Module({
   imports:[
    PrismaModule
  ],
  providers: [CategoriasProblemaService,CategoriasProblemaPersistence],
  exports: [CategoriasProblemaService,CategoriasProblemaPersistence],
})
export class CategoriasProblemaModule {}
