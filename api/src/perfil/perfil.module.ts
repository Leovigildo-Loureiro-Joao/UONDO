import { Module } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[
    PrismaModule
  ],
  exports: [PerfilService],
  providers: [PerfilService]
})
export class PerfilModule {}
