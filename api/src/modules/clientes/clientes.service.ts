import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ClientesRepository } from './clientes.repository';
import { SeccaoSecurity } from '../seccao/seccao.security';
import { PerfilRepository } from '../perfil/perfil.repository';
import { ClientesMapper } from './clientes.mapper';

@Injectable()
export class ClientesService {
    
    constructor(
        public repository:ClientesRepository,
        private security:SeccaoSecurity,
        private perfilRepository:PerfilRepository,
        private mapper:ClientesMapper,
    ) {
    }

    public async getLeadByEmail(email:string){
        const lead = await this.repository.findLeadByEmail(email)
        if(!lead) throw new NotFoundException('Lead não encontrado')
        return lead
    }
    
    public async getAll(auth: string,page=1,limit=20) {
        const token:string=auth.replace("Bearer ","")
        const result = await this.security.verifyAsync({token,key:"JWT_SECRET"})
        const perfil= await this.perfilRepository.findByEmail(result.email)
        if (perfil.papel.codigo=="cliente" ) {
            throw new UnauthorizedException('Dont have permission')
        }
        const clientes= await this.repository.findAll(page,limit)
        return this.mapper.ClientesAll(clientes.items)
    }



}
