import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DEFAULT_TIPOS_SERVICO } from './tipos_servico.data';
import { CreateTipoClientesDto } from 'src/tipos_clientes/dto/create_tipo_cliente.dto';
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
        const estado= await this.prismaService.tipoServico.delete({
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
        const chamadoEstado= await this.prismaService.statusOrdemServico.findUnique(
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
}
