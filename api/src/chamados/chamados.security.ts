import { Injectable, NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { ProvisoryAcessDto } from "./dto";

@Injectable()
export class ChamadosSecurity {
    constructor(
        private jwtService:JwtService,
        private config:ConfigService,
    ) {}

    public async provisoryToken(dto:{
        email:string,
        codigo:string
    }):Promise<string>{
        const payload={
            "email":dto.email,
            "sub":dto.codigo
        }
            
        return this.jwtService.signAsync(
            payload,
            {
                secret:this.config.get("JWT_PROVISIARIO"),
                expiresIn:"30m"
            }
        )
    }
    
    public async verifyToken(token:string){
        const tok=token.replace("Bearer ","")
        return await this.jwtService.verifyAsync(
            tok,
            {
                secret:this.config.get("JWT_PROVISIARIO"),
            }
        )

    }

    public async getTokenChamado(dto:ProvisoryAcessDto) {
        const token= await this.gerarTokenProvisorio({email:dto.email,subCod:dto.codigo,})        

        if (!token) {
                throw new NotFoundException("Call dont exists")
        }

        return token
    }

    public gerarTokenProvisorio(dto:{
        subCod:string,
        email:string
    }){
        const codigo= this.provisoryToken({
            email:dto.email,
            codigo:dto.subCod,
        })
        
        return codigo;
    }

    
}