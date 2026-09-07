import { IsNotEmpty, IsString, IsUUID } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class ProvisoryAcessViewDto {

    @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'ID do chamado' })
    @IsNotEmpty()
    @IsUUID()
    id!:string
    
    @ApiProperty({ example: 'CH-2026-0001' })
    @IsNotEmpty()
    @IsString()
    codigo!:string
   
}