import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { AtendimentosRepository } from './atendimentos.repository';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';
import { SeccaoSecurity } from 'src/modules/seccao/seccao.security';
import { PerfilRepository } from 'src/modules/perfil/perfil.repository';
import { ChamadosRepository } from 'src/modules/chamados/chamados.repository';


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

    public async update(id: string, updateAtendimentoDto: UpdateAtendimentoDto, auth: string) {
        try {
            const token=auth.replace("Bearer ","")
            const result = await this.security.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByEmail(result.email)
            if(perfil.papel.codigo=="cliente")
                throw new UnauthorizedException("Dont have permission")
            return await this.repository.update(id, updateAtendimentoDto);
        } catch (error: any) {
            if (error instanceof UnauthorizedException) throw error
            throw new BadRequestException(error.message ?? error)
        }
    }

    public async remove(id: string, auth: string) {
        try {
            const token=auth.replace("Bearer ","")
            const result = await this.security.verifyAsync({token,key:"JWT_SECRET"})
            const perfil= await this.perfilRepository.findByEmail(result.email)
            if(perfil.papel.codigo=="cliente")
                throw new UnauthorizedException("Dont have permission")
            return await this.repository.remove(id);
        } catch (error: any) {
            if (error instanceof UnauthorizedException) throw error
            throw new BadRequestException(error.message ?? error)
        }
    }

}
