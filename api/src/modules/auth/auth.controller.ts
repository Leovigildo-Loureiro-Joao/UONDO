import { Body, Controller, Get, Headers, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthSingInDto, AuthSingUpDto, GoogleLoginDto, LinkGoogleDto } from './dto';
import { AdminGuards, JWTGuards, SystemBootstrapGuard } from 'src/common/guard';
import { CurrentUser } from 'src/common/decorator';
import { AuthClienteSingUpDto } from './dto/authclientesingup.dto';


@Controller('auth')
export class AuthController {
    constructor(private authservice:AuthService){

    }
    @Post("/sing_in")
    public singin(@Body() req:AuthSingInDto){
        return this.authservice.sing_in(req)
    }

    @Post("/refresh")
    public refresh(@Headers('authorization') auth){
        return this.authservice.refreshSing(auth)
    }

    @Post("/sing_up") 
    singupCliente(@Body() dto: AuthClienteSingUpDto){
        return this.authservice.sing_up_cliente(dto);
    }

    @UseGuards(JWTGuards,AdminGuards) 
    @Post("/sing_up/internal")
    singupInternal(@Body() dto: AuthSingUpDto, @CurrentUser() admin){
        return this.authservice.sing_up_internal(dto, admin);
    }

    @UseGuards(JWTGuards,SystemBootstrapGuard)
    @Post("/sing_up/first-admin")
    singupFirst(@Body() dto: AuthSingUpDto){
         return this.authservice.first_sing_up(dto);
    }

    @Post("/master_sing_up")
    public masterSingup(@Body() req:{key:string}){
        return this.authservice.master_sing_up(req)
    }

    @Get("/allow_master_sing")
    public allowMasterSing(){
        return this.authservice.allowMasterSing()
    }

    @Post("/google")
    public google(@Body() dto:GoogleLoginDto){
        return this.authservice.googleLogin(dto.id_token)
    }

    @Post("/link-google")
    public linkGoogle(@Body() dto:LinkGoogleDto){
        return this.authservice.linkGoogle(dto)
    }
    
}
