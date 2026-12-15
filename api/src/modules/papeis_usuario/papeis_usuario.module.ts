import { Module } from '@nestjs/common';
import { PapeisUsuarioService } from './papeis_usuario.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { PapeisUsuarioRepository } from './papeis_usuario.repository';

@Module({
  imports:[
    PrismaModule
  ],
  exports:[PapeisUsuarioService,PapeisUsuarioRepository],
  providers: [PapeisUsuarioService,PapeisUsuarioRepository]
})
export class PapeisUsuarioModule {

}
