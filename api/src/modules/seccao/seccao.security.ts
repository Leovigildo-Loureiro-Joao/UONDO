import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class SeccaoSecurity {

    constructor(
        private config:ConfigService,
        private jwtService:JwtService,
    ) 
    {}


    public async singToken(dto:{userId:string,email:string}):Promise<string>{
        const payload={
            "sub":dto.userId,
            "email":dto.email
        }
          
        return this.signAsync({payload,key:"JWT_SECRET",time:"15m"})
    }

    public async singMasterToken(dto:{userId:string,email:string}):Promise<string>{
        const payload={
            "sub":dto.userId,
            "email":dto.email
        }
          
        return this.signAsync({payload,key:"JWT_SECRET",time:"5m"})
    }

    public async provisoryToken(dto:{email:string,codigo:string}):Promise<string>{
        const payload={
            "email":dto.email,
            "sub":dto.codigo
        }
            
        return this.signAsync({payload,key:"JWT_PROVISIARIO",time:"30min"})
    }

    public async refreshToken(dto:{key:string,id:string}):Promise<string>{
         const payload={
            "key":dto.key,
            "sub":dto.id
        }
        return this.signAsync({payload,key:"JWT_SECRET",time:"7d"})
    }


    private async signAsync({ payload, key, time }: { payload; key: string; time}):Promise<string>{
        return this.jwtService.signAsync(
            payload,
            {
                secret:this.config.get(key),
                expiresIn: time
            }
        ) 
    }


     public async verifyAsync({ token, key }: { token: string; key: string; }){
        return await this.jwtService.verifyAsync(
            token,
            {
                secret:this.config.get(key),
            }
        )

    }

}
