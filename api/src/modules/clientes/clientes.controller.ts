import { Controller, Get, Headers, Param, UseGuards } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { JWTGuards } from 'src/common/guard';

@Controller('clientes')
export class ClientesController {
    constructor(private service: ClientesService){}

    @Get('lead/:email')
    public getLead(@Param('email') email:string){
        return this.service.getLeadByEmail(email)
    }

    @UseGuards(JWTGuards)
    @Get('all/')
    public getAll(@Headers('authorization') auth){
        return this.service.getAll(auth)
    }
}
