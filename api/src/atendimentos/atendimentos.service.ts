import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { AtendimentosRepository } from './atendimentos.repository';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';
import { SeccaoSecurity } from 'src/seccao/seccao.security';
import { PerfilRepository } from 'src/perfil/perfil.repository';
import { ChamadosRepository } from 'src/chamados/chamados.repository';


@Injectable()
export class AtendimentosService {
    
    constructor(
        private repository:AtendimentosRepository,
        public security:SeccaoSecurity,
        public perfilRepository:PerfilRepository,
    ) { 
    }

    public async create(createAtendimentoDto: CreateAtendimentoDto,auth:string) {
        try {
            const token=auth.replace("Bearer ","")    
            const result = await this.security.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByPapelId(result.sub,"tecnico")
            return await this.repository.create(createAtendimentoDto,perfil.id);
        } catch (error) {
             throw new BadRequestException(error)
        }
        
    }

    public async findAll(auth:string) {
        try {
            const token=auth.replace("Bearer ","")    
            const result = await this.security.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByEmail(result.email)
            if(perfil.papel.codigo=="cliente")
                throw new UnauthorizedException("Dont have permission")

            return await this.repository.findAll();
        } catch (error) {
             throw new BadRequestException(error)
        }
    }

    public async findOne(id: string,auth:string) {
        try {
            const token=auth.replace("Bearer ","")    
            const result = await this.security.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByEmail(result.email)
            if(perfil.papel.codigo=="cliente")
                throw new UnauthorizedException("Dont have permission")

            return await this.repository.findOne(id);
        } catch (error) {
             throw new BadRequestException(error)
        }
    }

    public update(id: number, updateAtendimentoDto: UpdateAtendimentoDto) {
        return `This action updates a #id `;
    }

    public remove(id: number) {
        return `This action removes a #id `;
    }

}
