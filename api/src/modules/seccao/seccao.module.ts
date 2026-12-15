import { Module } from '@nestjs/common';
import { SeccaoController } from './seccao.controller';
import { SeccaoService } from './seccao.service';
import { SeccaoRepository } from './seccao.repository';
import { SeccaoSecurity } from './seccao.security';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/modules/prisma/prisma.module';


@Module({
  controllers: [SeccaoController],
  providers: [SeccaoService,SeccaoRepository,SeccaoSecurity],
  exports:[SeccaoService,SeccaoSecurity,SeccaoRepository],
   imports:[
     JwtModule.register({}),
     PrismaModule,
   ],
})
export class SeccaoModule {}
