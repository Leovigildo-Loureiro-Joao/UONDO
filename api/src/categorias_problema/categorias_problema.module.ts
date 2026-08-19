import { Module } from '@nestjs/common';
import { CategoriasProblemaService } from './categorias_problema.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
   imports:[
    PrismaModule
  ],
  providers: [CategoriasProblemaService],
  exports: [CategoriasProblemaService],
})
export class CategoriasProblemaModule {}
