import { Module } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { ClientesController } from './clientes.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { TiposClientesModule } from 'src/tipos_clientes/tipos_clientes.module';

@Module({
  imports:[
    PrismaModule,
    TiposClientesModule
  ],
  exports: [ClientesService],
  controllers: [ClientesController],
  providers: [ClientesService]
})
export class ClientesModule {}
