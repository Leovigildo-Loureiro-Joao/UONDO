import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategy';
import { PapeisUsuarioModule } from 'src/papeis_usuario/papeis_usuario.module';
import { PerfilModule } from 'src/perfil/perfil.module';
import { SeccaoModule } from 'src/seccao/seccao.module';
import { AuditLogsModule } from 'src/audit_logs/audit_logs.module';

@Module({
  controllers: [AuthController],
  imports:[
    PrismaModule,
    PerfilModule,
    AuditLogsModule,
    SeccaoModule,
    JwtModule.register({}),
    PapeisUsuarioModule
  ],
  exports: [AuthService],
  providers: [AuthService,JwtStrategy]
})
export class AuthModule {
    
}
