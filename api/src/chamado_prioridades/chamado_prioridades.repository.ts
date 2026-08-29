import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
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
        const estado= await this.prismaService.chamadoPrioridade.delete({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;      
    }

    public async findAll() {
        const estadoAll=await this.prismaService.chamadoPrioridade.findMany(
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
                descricao:true
            }      
        })     
            if(!create){
            throw new BadRequestException("Error in insert data")
        }
        return create
    }


    
}
