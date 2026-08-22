import { Module } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PerfilController } from './perfil.controller';
import { PerfilRepository } from './perfil.repository';
import { PapeisUsuarioModule } from 'src/papeis_usuario/papeis_usuario.module';

@Module({
  imports:[
    PrismaModule,
    PapeisUsuarioModule
  ],
  exports: [PerfilService, PerfilRepository],
  providers: [PerfilService, PerfilRepository],
  controllers: [PerfilController]
})
export class PerfilModule {}
