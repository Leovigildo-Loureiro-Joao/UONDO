import { IsNotEmpty, IsString, IsUUID } from "class-validator";
import { AuditLogsEnum } from '../audit_logs.enum';

export class AuditCreateDto {

  @IsString()  
  @IsNotEmpty()
  operation!: AuditLogsEnum;

  @IsString()  
  @IsNotEmpty()
  log!: string;

  @IsString()  
  @IsNotEmpty()
  state!: string;

  @IsUUID()  
  @IsNotEmpty()
  perfilId!: string;
}
