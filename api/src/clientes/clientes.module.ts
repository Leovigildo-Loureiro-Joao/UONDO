import { Module } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { ClientesController } from './clientes.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TiposClientesModule } from 'src/tipos_clientes/tipos_clientes.module';
import { ClientesPersistence } from './clientes.persistence';

@Module({
  imports:[
    PrismaModule,
    TiposClientesModule
  ],
  exports: [ClientesService,ClientesPersistence],
  controllers: [ClientesController],
  providers: [ClientesService,ClientesPersistence]
})
export class ClientesModule {}
