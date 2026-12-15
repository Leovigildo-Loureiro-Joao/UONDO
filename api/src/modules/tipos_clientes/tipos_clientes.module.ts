import { Module } from '@nestjs/common';
import { TiposClientesService } from './tipos_clientes.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { TiposClientesController } from './tipos_clientes.controller';
import { TiposClienteRepository } from './tipos_cliente.repository';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [TiposClientesService, TiposClienteRepository],
  providers: [TiposClientesService, TiposClienteRepository],
  controllers: [TiposClientesController]

})
export class TiposClientesModule {}
