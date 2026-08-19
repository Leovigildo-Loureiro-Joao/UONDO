import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategy';
import { PapeisUsuarioModule } from 'src/papeis_usuario/papeis_usuario.module';

@Module({
  controllers: [AuthController],
  imports:[
    PrismaModule,
    JwtModule.register({}),
    PapeisUsuarioModule
  ],
  providers: [AuthService,JwtStrategy]
})
export class AuthModule {
    
}
