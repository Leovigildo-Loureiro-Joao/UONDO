import { IsEmail, IsNotEmpty, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class ProvisoryAcessDto {

    @ApiProperty({ example: 'cliente@empresa.com', description: 'Email do cliente' })
    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email!:string
    
    @ApiProperty({ example: 'CH-2026-0001', description: 'Código do chamado' })
    @IsNotEmpty()
    @IsString()
    codigo!:string
   
}