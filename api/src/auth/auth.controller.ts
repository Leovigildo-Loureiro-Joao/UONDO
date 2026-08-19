import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthSingInDto, AuthSingUpDto } from './dto';

@Controller('auth')
export class AuthController {
    constructor(private authservice:AuthService){

    }
    @Post("/sing_in")
    public singin(@Body() req:AuthSingInDto){
        return this.authservice.sing_in(req)
    }

    @Post("/sing_up")
    public singup(@Body() req:AuthSingUpDto){
       return this.authservice.sing_up(req)
    }
}
