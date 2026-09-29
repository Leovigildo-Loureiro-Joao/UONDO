import { Body, Controller, Delete, Get, Headers, Param, Put, UseGuards } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { JWTGuards } from 'src/common/guard';
import { EditPassword, EditPerfilBussinessDto, EditPerfilClientDto } from './dto';

@UseGuards(JWTGuards)
@Controller('perfil')
export class PerfilController {

    constructor(public service:PerfilService) {
    }
    
    @Put("/bussiness")
    public updatePerfilBussiness(@Body() dto:EditPerfilBussinessDto,@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.updatePerfil({dto,token}) 
    }

    @Put("/cliente")
    public updatePerfil(@Body() dto:EditPerfilClientDto,@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.updatePerfil({dto,token}) 
    }

    @Put("/password")
    public editarPassword(@Body() dto:EditPassword) {
        return this.service.updatePassword(dto) 
    }

    @Get()
    public myAccount(@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.getPessoalData(token) 
    }

    @Get("all/")
    public allAccountsBussiness(@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.getUsersSystemData(token) 
    }

    
    @Get("all-users/:papel")
    public allAccountsBussinessTecnicos(@Headers('authorization') auth,@Param('papel') papel) {
        const token=auth.replace("Bearer ","")
        return this.service.getUsersSystemDatabyPapel(token,papel) 
    }

    @Delete(":id")
    public deleteAccount(@Param("id") id,@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.deletePerfil({id,token}) 
    }
}
