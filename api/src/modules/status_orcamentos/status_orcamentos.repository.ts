import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreateStatusOrcamentoDto } from './dto';
import { DEFAULT_STATUS_ORCAMENTO } from './status_orcamentos.data';

@Injectable()
export class StatusOrcamentoRepository {

    constructor(public prismaService:PrismaService){
    }
    
   public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.statusOrcamento.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_STATUS_ORCAMENTO) {
            await this.prismaService.statusOrcamento.create({
                data:element
            })    
        }
    }


    public async change(edit: CreateStatusOrcamentoDto,id:string) {
        const estado= await this.prismaService.statusOrcamento.update({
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
            const estado= await this.prismaService.statusOrcamento.delete({
                where:{
                    id
                }
            })
            return estado;
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw new ConflictException('Não é possível deletar: status em uso por orçamentos')
            }
            if (error.code === 'P2025') {
                throw new NotFoundException('This call stats dont exists')
            }
            throw new BadRequestException(error.message ?? "This call stats not exists");
        }
    }

    public async findByCodigo(id:string){
        const ids= await this.prismaService.statusOrcamento.findUnique({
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
        const estadoAll=await this.prismaService.statusOrcamento.findMany(
            {
                select:{
                    id:true,
                    codigo:true,
                    cor:true,
                    nome: true,
                    descricao:true,
                    ordem:true, 
                    ehFinal:true,
                }
            }
        )

        return estadoAll
    }

    public async findByComplet(id:string){
        const estado= await this.prismaService.statusOrcamento.findUnique({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;
    }


    public async create(dto:CreateStatusOrcamentoDto)  {
        const create=await this.prismaService.statusOrcamento.create({
            data:dto,
            select:{ 
                id:true,
                codigo:true,
                nome: true,
                cor:true,
                descricao:true,
                ordem:true, 
                ehFinal:true
            }      
        })     
         if(!create){
            throw new BadRequestException("Error in insert data")
        }
        return create
    }

    public async findById(id:string){
        const chamadoEstado= await this.prismaService.statusOrcamento.findUnique(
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
        const estadoAll=await this.prismaService.statusOrcamento.findMany(
            {
                select:{
                    codigo:true,
                    nome: true,
                    cor:true,
                }
            }
        )

        return estadoAll
    }
}
