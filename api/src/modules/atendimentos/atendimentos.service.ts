import { BadRequestException, ForbiddenException, HttpException, Injectable } from '@nestjs/common';
import { AtendimentosRepository } from './atendimentos.repository';
import { CreateAtendimentoDto, UpdateAtendimentoDto } from './dto';


@Injectable()
export class AtendimentosService {

    constructor(
        private repository:AtendimentosRepository,
    ) {
    }

    private papelCodigo(perfil: any): string {
        return typeof perfil?.papel === 'string' ? perfil.papel : perfil?.papel?.codigo
    }

    private assertPerfil(perfil: any) {
        if (!perfil?.id) throw new BadRequestException('Perfil inválido')
    }

    public async create(createAtendimentoDto: CreateAtendimentoDto, perfil: any) {
        try {
            this.assertPerfil(perfil)
            const codigo = this.papelCodigo(perfil)
            // Técnico assume sempre a própria responsabilidade; admin pode indicar outro técnico
            const tecnicoId = codigo === 'tecnico' || codigo === 'system'
                ? perfil.id
                : (createAtendimentoDto as any).tecnicoResponsavel || perfil.id
            return await this.repository.create(createAtendimentoDto, tecnicoId);
        } catch (error) {
            if (error instanceof HttpException) throw error
            throw new BadRequestException(error instanceof Error ? error.message : error)
        }

    }

    public async findAll(perfil: any) {
        try {
            this.assertPerfil(perfil)
            const codigo = this.papelCodigo(perfil)
            if (codigo === 'tecnico') {
                return await this.repository.findAllByTecnico(perfil.id);
            }
            return await this.repository.findAll();
        } catch (error) {
            if (error instanceof HttpException) throw error
            throw new BadRequestException(error instanceof Error ? error.message : error)
        }
    }

    public async findOne(id: string, perfil: any) {
        try {
            this.assertPerfil(perfil)
            if (!id) throw new BadRequestException('Id inválido')
            const atendimento = await this.repository.findOneRaw(id);
            const codigo = this.papelCodigo(perfil)
            if (codigo === 'tecnico' && atendimento.tecnicoResponsavelId !== perfil.id) {
                throw new ForbiddenException('Sem permissão para ver este atendimento')
            }
            return await this.repository.findOne(id);
        } catch (error) {
            if (error instanceof HttpException) throw error
            throw new BadRequestException(error instanceof Error ? error.message : error)
        }
    }

    public async update(id: string, updateAtendimentoDto: UpdateAtendimentoDto, perfil: any) {
        try {
            this.assertPerfil(perfil)
            if (!id) throw new BadRequestException('Id inválido')
            const atendimento = await this.repository.findOneRaw(id);
            const codigo = this.papelCodigo(perfil)
            if (codigo === 'tecnico' && atendimento.tecnicoResponsavelId !== perfil.id) {
                throw new ForbiddenException('Apenas o técnico responsável pode atualizar este atendimento')
            }
            return await this.repository.update(id, updateAtendimentoDto);
        } catch (error: any) {
            if (error instanceof HttpException) throw error
            throw new BadRequestException(error?.message ?? error)
        }
    }

    public async remove(id: string, perfil: any) {
        try {
            this.assertPerfil(perfil)
            if (!id) throw new BadRequestException('Id inválido')
            const atendimento = await this.repository.findOneRaw(id);
            const codigo = this.papelCodigo(perfil)
            if (codigo === 'tecnico' && atendimento.tecnicoResponsavelId !== perfil.id) {
                throw new ForbiddenException('Apenas o técnico responsável pode deletar este atendimento')
            }
            return await this.repository.remove(id);
        } catch (error: any) {
            if (error instanceof HttpException) throw error
            throw new BadRequestException(error?.message ?? error)
        }
    }

}
