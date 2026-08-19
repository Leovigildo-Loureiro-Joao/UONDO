import { Module } from '@nestjs/common';
import { ChamadosService } from './chamados.service';
import { ChamadosController } from './chamados.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ClientesModule } from 'src/clientes/clientes.module';
import { ChamadoEstadosModule } from 'src/chamado_estados/chamado_estados.module';
import { ChamadoPrioridadesModule } from 'src/chamado_prioridades/chamado_prioridades.module';
import { PerfilModule } from 'src/perfil/perfil.module';
import { PapeisUsuarioModule } from 'src/papeis_usuario/papeis_usuario.module';

@Module({
  imports:[
    PrismaModule,
    ClientesModule,
    ChamadoEstadosModule,
    ChamadoPrioridadesModule,
    PerfilModule,
    PapeisUsuarioModule
  ],
  providers: [ChamadosService],
  controllers: [ChamadosController]
})
export class ChamadosModule {}
