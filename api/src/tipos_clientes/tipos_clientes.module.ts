import { Module } from '@nestjs/common';
import { TiposClientesService } from './tipos_clientes.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [TiposClientesService],
  providers: [TiposClientesService]

})
export class TiposClientesModule {}
