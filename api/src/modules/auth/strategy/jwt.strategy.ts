import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {PassportStrategy} from '@nestjs/passport'
import { table } from 'console';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from 'src/modules/prisma/prisma.service';


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy,'jwt'){
   
    constructor(config:ConfigService,private prisma:PrismaService) {
        super({
            secretOrKey:config.getOrThrow("JWT_SECRET"),
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        });
    }

     async validate(payload: {sub: string,email:string}) {
        return this.validatePerfil({
            sub:payload.sub,
            email:payload.email
        })
    }

     async validatePerfil(payload: {sub: string,email:string}) {
        const user = await this.prisma.perfil.findUnique(
            {
                where: {
                    id:payload.sub
                }
            }
        )

        return user;
    }



    
}