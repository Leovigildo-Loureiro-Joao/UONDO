import { Injectable, NotFoundException } from "@nestjs/common";
import { ProvisoryAcessDto } from "./dto";
import { SeccaoSecurity } from "src/modules/seccao/seccao.security";

@Injectable()
export class ChamadosSecurity {
    constructor(
        private seccaoSecurity:SeccaoSecurity,
    ) {}


    public async verifyToken(token:string){
        const tok=token.replace("Bearer ","")
        return await this.seccaoSecurity.verifyAsync({
            key:"JWT_PROVISIARIO",
            token:tok
        })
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
        const codigo= this.seccaoSecurity.provisoryToken({
            email:dto.email,
            codigo:dto.subCod,
        })
        
        return codigo;
    }


    
}