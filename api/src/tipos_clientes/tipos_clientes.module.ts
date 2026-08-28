import { Module } from '@nestjs/common';
import { TiposClientesService } from './tipos_clientes.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TiposClientesController } from './tipos_clientes.controller';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [TiposClientesService],
  providers: [TiposClientesService],
  controllers: [TiposClientesController]

})
export class TiposClientesModule {}
