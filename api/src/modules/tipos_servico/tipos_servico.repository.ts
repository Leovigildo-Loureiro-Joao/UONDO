import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_TIPOS_SERVICO } from './tipos_servico.data';
import { CreateTipoServicoDto } from './dto';

@Injectable()
export class TiposServicoRepository {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.tipoServico.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_TIPOS_SERVICO) {
            await this.prismaService.tipoServico.create({
                data:element
            })    
        }
    }

    public async change(edit: CreateTipoServicoDto,id:string) {
        const estado= await this.prismaService.tipoServico.update({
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
            const estado= await this.prismaService.tipoServico.delete({
                where:{
                    id
                }
            })
            return estado;
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw new ConflictException('Não é possível deletar: tipo de serviço em uso por chamados')
            }
            if (error.code === 'P2025') {
                throw new NotFoundException('This service type dont exists')
            }
            throw new BadRequestException(error.message ?? "This call stats not exists");
        }
    }

    public async findAll() {
        const estadoAll=await this.prismaService.tipoServico.findMany(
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
        const estado= await this.prismaService.tipoServico.findUnique({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;
    }

    public async create(dto:CreateTipoServicoDto)  {
        const create=await this.prismaService.tipoServico.create({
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

    public async findById(id:string){
        const tipoServico= await this.prismaService.tipoServico.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!tipoServico){
            throw new NotFoundException("This service type dont exists")
        }
        return tipoServico
    }

    public async findByCodigo(codigo:string){
        const id= await this.prismaService.tipoServico.findUnique({
            where:{
                codigo
            },
            select:{
                id:true
            }
        })

        if (!id) {
            throw new BadRequestException("This client type not exists");
        }

        return id.id;
    }

    public async findAllDef() {
        const estadoAll=await this.prismaService.tipoServico.findMany(
            {
                select:{
                    codigo:true,
                    nome: true,
                }
            }
        )

        return estadoAll
    }
    
}
