import { Body, Controller, Delete, Get, Headers, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { JWTGuards } from 'src/common/guard';
import { EditPassword, EditPerfilBussinessDto, EditPerfilClientDto } from './dto';

@Controller('perfil')
export class PerfilController {

    constructor(public service:PerfilService) {
    }
    
    @Patch("/bussiness")
    public updatePerfilBussiness(@Body() dto:EditPerfilBussinessDto,@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.updatePerfil({dto,token}) 
    }

    @Patch("/cliente")
    public updatePerfil(@Body() dto:EditPerfilClientDto,@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.updatePerfil({dto,token}) 
    }

    @UseGuards(JWTGuards)
    @Patch("/password")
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

    // Sugestão ordenada para a triagem (passo 5 do matching).
    // Query opcional: ?tipoServico=<codigo>&categoria=<codigo>
    @Get("sugerir-tecnicos")
    public sugerirTecnicos(
        @Headers('authorization') auth,
        @Query('tipoServico') tipoServico?: string,
        @Query('categoria') categoria?: string,
    ) {
        const token=auth.replace("Bearer ","")
        return this.service.sugerirTecnicos(tipoServico, categoria, token)
    }

    @Get(":id/especialidades")
    public especialidades(@Param('id') id,@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.getEspecialidades(id,token)
    }

    @Delete(":id")
    public deleteAccount(@Param("id") id,@Headers('authorization') auth) {
        const token=auth.replace("Bearer ","")
        return this.service.deletePerfil({id,token}) 
    }
}
