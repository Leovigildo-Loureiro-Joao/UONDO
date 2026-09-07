import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_PREF } from './preferencias_atendimento.data';
import { CreatePReferenciaAtendimentoDto } from './dto';

@Injectable()
export class PreferenciasAtendimentoRepository {
    constructor(public prismaService:PrismaService){
    }
    
    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.preferenciaAtendimento.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_PREF) {
            await this.prismaService.preferenciaAtendimento.create({
                data:element
            })    
        }
    }

    public async findById(id:string){
        const preferenciaAtendimento= await this.prismaService.preferenciaAtendimento.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!preferenciaAtendimento){
            throw new NotFoundException("Preferencia Atendimento dont exists")
        }
        return preferenciaAtendimento
    }

    public async change(edit: CreatePReferenciaAtendimentoDto,id:string) {
        const estado= await this.prismaService.preferenciaAtendimento.update({
            where:{
                id
            },
            data:edit
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado; 
    }

    public async delete(id: string) {
        try {
            const estado= await this.prismaService.preferenciaAtendimento.delete({
                where:{
                    id
                }
            })
            return estado;
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw new ConflictException('Não é possível deletar: preferência em uso por chamados/atendimentos')
            }
            if (error.code === 'P2025') {
                throw new NotFoundException('Preferencia Atendimento dont exists')
            }
            throw new BadRequestException(error.message ?? "This call stats not exists");
        }
    }

    public async findAll() {
        const estadoAll=await this.prismaService.preferenciaAtendimento.findMany(
            {
                select:{
                    id:true,
                    codigo:true,
                    nome: true,
                    descricao:true,
                }
            }
        )

        return estadoAll
    }

    public async findByComplet(id:string){
        const estado= await this.prismaService.preferenciaAtendimento.findUnique({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;
    }

    public async create(dto:CreatePReferenciaAtendimentoDto)  {
        const create=await this.prismaService.preferenciaAtendimento.create({
            data:dto,
            select:{ 
                id:true,
                codigo:true,
                nome: true,
                descricao:true
            }      
        })     
            if(!create){
            throw new BadRequestException("Error in insert data")
        }
        return create
    }


    
}
