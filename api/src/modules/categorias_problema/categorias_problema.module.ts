import { Module } from '@nestjs/common';
import { CategoriasProblemaService } from './categorias_problema.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { CategoriasProblemaRepository } from './categorias_problema.repository';

@Module({
   imports:[
    PrismaModule
  ],
  providers: [CategoriasProblemaService,CategoriasProblemaRepository],
  exports: [CategoriasProblemaService,CategoriasProblemaRepository],
})
export class CategoriasProblemaModule {}
