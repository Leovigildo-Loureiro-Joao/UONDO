import { Module } from '@nestjs/common';
import { AuditLogsService } from './audit_logs.service';
import { AuditLogsController } from './audit_logs.controller';
import { AuditLogsRepository } from './audit_logs.repository';
import { PrismaModule } from 'src/modules/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [AuditLogsService,AuditLogsRepository],
  controllers: [AuditLogsController],
  exports:[AuditLogsRepository,AuditLogsService]
})
export class AuditLogsModule {}
