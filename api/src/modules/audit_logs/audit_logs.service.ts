import { BadRequestException, Injectable } from '@nestjs/common';
import { AuditLogsRepository } from './audit_logs.repository';
import { AuditLogsEnum } from './audit_logs.enum';

@Injectable()
export class AuditLogsService {

    
    constructor(
        private auditRepo:AuditLogsRepository
    ) {}
     public async CreateAuditLog({secret,log,state,operation}:{secret,log:string,state:string,operation:AuditLogsEnum}) {
        if (secret) {
           const audit= await this.auditRepo.create({
                log,
                operation:operation,
                perfilId:secret.sub,
                state 
            })    
            if (!audit) {
                throw new BadRequestException("wee")
            }
        }
    }

}
