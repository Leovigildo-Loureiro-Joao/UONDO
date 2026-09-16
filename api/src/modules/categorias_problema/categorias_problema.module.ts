import { Module } from '@nestjs/common';
import { CategoriasProblemaService } from './categorias_problema.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { CategoriasProblemaRepository } from './categorias_problema.repository';
import { CategoriaProblemaController } from './categoria_problema.controller';

@Module({
   imports:[
    PrismaModule
  ],
  controllers:[CategoriaProblemaController],
  providers: [CategoriasProblemaService,CategoriasProblemaRepository],
  exports: [CategoriasProblemaService,CategoriasProblemaRepository],
})
export class CategoriasProblemaModule {}
