import { Module } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { ClientesController } from './clientes.controller';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { TiposClientesModule } from 'src/modules/tipos_clientes/tipos_clientes.module';
import { ClientesRepository } from './clientes.repository';
import { ClientesMapper } from './clientes.mapper';
import { PerfilModule } from '../perfil/perfil.module';
import { SeccaoModule } from '../seccao/seccao.module';

@Module({
  imports:[
    PrismaModule,
    TiposClientesModule,
    PerfilModule,
    SeccaoModule
  ],
  exports: [ClientesService,ClientesRepository],
  controllers: [ClientesController],
  providers: [ClientesService,ClientesRepository,ClientesMapper]
})
export class ClientesModule {}
