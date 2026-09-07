import { Module } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { ClientesController } from './clientes.controller';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { TiposClientesModule } from 'src/modules/tipos_clientes/tipos_clientes.module';
import { ClientesRepository } from './clientes.repository';

@Module({
  imports:[
    PrismaModule,
    TiposClientesModule
  ],
  exports: [ClientesService,ClientesRepository],
  controllers: [ClientesController],
  providers: [ClientesService,ClientesRepository]
})
export class ClientesModule {}
