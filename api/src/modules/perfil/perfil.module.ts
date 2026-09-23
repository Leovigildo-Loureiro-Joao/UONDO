import { Module } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { PerfilController } from './perfil.controller';
import { PerfilRepository } from './perfil.repository';
import { PapeisUsuarioModule } from 'src/modules/papeis_usuario/papeis_usuario.module';
import { AuditLogsModule } from 'src/modules/audit_logs/audit_logs.module';
import { SeccaoModule } from 'src/modules/seccao/seccao.module';
import { PerfilMapper } from './perfil.mapper';

@Module({
  imports:[
    PrismaModule,
    AuditLogsModule,
    SeccaoModule,
    PapeisUsuarioModule
  ],
  exports: [PerfilService, PerfilRepository,PerfilMapper],
  providers: [PerfilService, PerfilRepository,PerfilMapper],
  controllers: [PerfilController]
})
export class PerfilModule {}
