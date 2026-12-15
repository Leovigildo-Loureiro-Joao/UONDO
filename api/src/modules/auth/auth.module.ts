import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategy';
import { GoogleService } from './google.service';
import { PapeisUsuarioModule } from 'src/modules/papeis_usuario/papeis_usuario.module';
import { PerfilModule } from 'src/modules/perfil/perfil.module';
import { SeccaoModule } from 'src/modules/seccao/seccao.module';
import { AuditLogsModule } from 'src/modules/audit_logs/audit_logs.module';
import { ClientesModule } from 'src/modules/clientes/clientes.module';

@Module({
  controllers: [AuthController],
  imports:[
    PrismaModule,
    PerfilModule,
    AuditLogsModule,
    SeccaoModule,
    ClientesModule,
    JwtModule.register({}), 

    PapeisUsuarioModule
  ],
  exports: [AuthService, GoogleService],
  providers: [AuthService, GoogleService, JwtStrategy]
})
export class AuthModule {
    
}
