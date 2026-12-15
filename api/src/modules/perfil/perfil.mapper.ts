import { Injectable } from "@nestjs/common";
import { PerfilSimpleData } from "./perfil.type";
import { PerfilAcessDto } from "./dto/perfilAcess.dto";
import { SeccaoRepository } from '../seccao/seccao.repository';

@Injectable()
export class PerfilMapper {

    constructor(public seccaoRepo:SeccaoRepository) {
        
    }

    public async mapperUserAcess(user:PerfilSimpleData):Promise<PerfilAcessDto>{
        const date = await this.seccaoRepo.ultimoAcessoPerfil(user.id)
        
        return {
            id:user.id,
            nome:user.nome,
            ativo:user.ativo?"ativo":"inativo",
            cargo:user.cargo,
            papel:user.papel.codigo,
            createdAt:user.createdAt,
            ultimoAcesso:date,
            telefone:user.telefone,
            email:user.email
        }
    }
}