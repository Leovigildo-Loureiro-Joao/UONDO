import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_CALL_STATUS } from './chamado_estados.data';
import { ChamadoEstado } from 'generated/prisma/client';
import { ChamadoEstadoCreateDto } from './dto/ChamdoEstadoCreate.dto';
import { DefaultsCallStatus } from 'src/modules/defaults/defaults.interface';

@Injectable()
export class ChamadoEstadosRepository {

    constructor(public prismaService:PrismaService){
    }
    
    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.chamadoEstado.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_CALL_STATUS) {
            await this.prismaService.chamadoEstado.create({
                data:element
            })    
        }
    }


    public async changeChamadoEstado(estadoEdit: ChamadoEstadoCreateDto,id:string) {
        const estado= await this.prismaService.chamadoEstado.update({
            where:{
                id
            },
            data:{
                nome:estadoEdit.nome,
                codigo:estadoEdit.codigo,
                ehFinal:estadoEdit.ehFinal,
                cor:estadoEdit.cor,
                destacarPainel:estadoEdit.destacarPainel,
                descricao:estadoEdit.descricao,
                ordem:estadoEdit.ordem,
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado; 
    }


    public async delete(id: string) {
        try {
            const estado= await this.prismaService.chamadoEstado.delete({
                where:{
                    id
                }
            })
            return estado;
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw new ConflictException('Não é possível deletar: estado em uso por chamados/relatórios')
            }
            if (error.code === 'P2025') {
                throw new NotFoundException('This call stats dont exists')
            }
            throw new BadRequestException(error.message ?? "This call stats not exists");
        }
    }

    public async findByCodigo(id:string){
        const ids= await this.prismaService.chamadoEstado.findUnique({
            where:{
                id
            },
            select:{
                id:true
            }
        })

        if (!ids) {
            throw new BadRequestException("This call stats not exists");
        }

        return ids.id;
    }

    public async findAll() {
        const estadoAll=await this.prismaService.chamadoEstado.findMany(
            {
                select:{
                    id:true,
                    codigo:true,
                    nome: true,
                    cor:true,
                    descricao:true,
                    ordem:true, 
                    ehFinal:true,
                    destacarPainel:true
                }
            }
        )

        return estadoAll
    }

    public async findByComplet(id:string){
        const estado= await this.prismaService.chamadoEstado.findUnique({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;
    }


    public async createChamadoEstado(dto:ChamadoEstadoCreateDto)  {
        const create=await this.prismaService.chamadoEstado.create({
            data:{
                nome:dto.nome,
                codigo:dto.codigo,
                ehFinal:dto.ehFinal,
                cor:dto.cor,
                destacarPainel:dto.destacarPainel,
                descricao:dto.descricao,
                ordem:dto.ordem
            },
            select:{ 
                id:true,
                codigo:true,
                nome: true,
                cor:true,
                descricao:true,
                ordem:true, 
                ehFinal:true,
                destacarPainel:true
            }      
        })     
         if(!create){
            throw new BadRequestException("Error in insert data")
        }
        return create
    }

    public async findById(id:string){
        const chamadoEstado= await this.prismaService.chamadoEstado.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!chamadoEstado){
            throw new NotFoundException("This call stats dont exists")
        }
        return chamadoEstado
    }

    public async findAllDef() {
        const estadoAll=await this.prismaService.chamadoEstado.findMany(
            {
                select:{
                    codigo:true,
                    nome: true,
                    cor:true
                }
            }
        )

        return estadoAll
    }
}
