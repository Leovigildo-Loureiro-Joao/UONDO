import { Body, Controller, Get, Headers, Post, Req, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthSingInDto, AuthSingUpDto } from './dto';
import { JWTGuards } from '../../common/guard';

@Controller('auth')
export class AuthController {
    constructor(private authservice:AuthService){

    }
    @Post("/sing_in")
    public singin(@Body() req:AuthSingInDto){
        return this.authservice.sing_in(req)
    }

    @UseGuards(JWTGuards)
    @Post("/refresh")
    public refresh(@Headers('authorization') auth){
        return this.authservice.refreshSing(auth)
    }

    @Post("/sing_up")
    public singup(@Body() form:AuthSingUpDto,@Headers('authorization') auth_token){
        return this.authservice.sing_up({dto:form,auth_token})
    }

    @Post("/master_sing_up")
    public masterSingup(@Body() req:{key:string}){
        return this.authservice.master_sing_up(req)
    }

    
}
