import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { AuditCreateDto } from './dto/auditCreate.dto';
import { log } from 'console';

@Injectable()
export class AuditLogsRepository {
    
    constructor(private prismaService:PrismaService) {
    }


    public async create(dto:AuditCreateDto) {
       return await this.prismaService.auditLogs.create({
            data:{
                log:dto.log,
                operation:dto.operation.valueOf(),
                perfil:{
                    connect:{
                        id:dto.perfilId
                    }
                },
                state:dto.state
            }
        })
    }


}
