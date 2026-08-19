import { Module } from '@nestjs/common';
import { PapeisUsuarioService } from './papeis_usuario.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[
    PrismaModule
  ],
  exports:[PapeisUsuarioService],
  providers: [PapeisUsuarioService]
})
export class PapeisUsuarioModule {

}
