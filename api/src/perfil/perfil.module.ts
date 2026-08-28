import { Module } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PerfilController } from './perfil.controller';
import { PerfilRepository } from './perfil.repository';
import { PapeisUsuarioModule } from 'src/papeis_usuario/papeis_usuario.module';
import { AuditLogsModule } from 'src/audit_logs/audit_logs.module';
import { SeccaoModule } from 'src/seccao/seccao.module';

@Module({
  imports:[
    PrismaModule,
    AuditLogsModule,
    SeccaoModule,
    PapeisUsuarioModule
  ],
  exports: [PerfilService, PerfilRepository],
  providers: [PerfilService, PerfilRepository],
  controllers: [PerfilController]
})
export class PerfilModule {}
