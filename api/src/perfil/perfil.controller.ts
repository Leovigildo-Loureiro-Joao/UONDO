import { Body, Controller, UseGuards } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { EditPerfilDto } from './dto';

@UseGuards()
@Controller('perfil')
export class PerfilController {

    constructor(public service:PerfilService) {
    }
    
    public editarPerfil(@Body() dto:EditPerfilDto) {
       
    }

}
