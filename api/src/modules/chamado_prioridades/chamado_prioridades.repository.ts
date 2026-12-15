import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_CALL_PRIORIDADE } from './chamado_prioridades.data';
import { CreateChamadoPrioridadeDto } from './dto';

@Injectable()
export class ChamadoPrioridadesRepository {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.chamadoPrioridade.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_CALL_PRIORIDADE) {
            await this.prismaService.chamadoPrioridade.create({
                data:element
            })    
        }
    }

    public async findById(id:string){
        const chamadoPrioridade= await this.prismaService.chamadoPrioridade.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!chamadoPrioridade){
            throw new NotFoundException("Chamado Prioridade dont exists")
        }
        return chamadoPrioridade
    }

    public async change(edit: CreateChamadoPrioridadeDto,id:string) {
        const estado= await this.prismaService.chamadoPrioridade.update({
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
            const estado= await this.prismaService.chamadoPrioridade.delete({
                where:{
                    id
                }
            })
            return estado;
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw new ConflictException('Não é possível deletar: prioridade em uso por chamados')
            }
            if (error.code === 'P2025') {
                throw new NotFoundException('Chamado Prioridade dont exists')
            }
            throw new BadRequestException(error.message ?? "This call stats not exists");
        }
    }

    public async findAll() {
        const estadoAll=await this.prismaService.chamadoPrioridade.findMany(
            {
                select:{
                    id:true,
                    codigo:true,
                    cor:true,
                    nome: true,
                    descricao:true,
                }
            }
        )

        return estadoAll
    }

    public async findByComplet(id:string){
        const estado= await this.prismaService.chamadoPrioridade.findUnique({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;
    }

    public async create(dto:CreateChamadoPrioridadeDto)  {
        const create=await this.prismaService.chamadoPrioridade.create({
            data:dto,
            select:{ 
                id:true,
                codigo:true,
                nome: true,
                cor:true,
                descricao:true
            }      
        })     
            if(!create){
            throw new BadRequestException("Error in insert data")
        }
        return create
    }

     public async findAllDef() {
        const estadoAll=await this.prismaService.chamadoPrioridade.findMany(
            {
                select:{
                    codigo:true,
                    nome: true,
                    "cor":true
                }
            }
        )

        return estadoAll
    }


    
}
