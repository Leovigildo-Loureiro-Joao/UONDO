import { Controller, Get, Param } from '@nestjs/common';
import { ClientesService } from './clientes.service';

@Controller('clientes')
export class ClientesController {
    constructor(private service: ClientesService){}

    @Get('lead/:email')
    public getLead(@Param('email') email:string){
        return this.service.getLeadByEmail(email)
    }
}
