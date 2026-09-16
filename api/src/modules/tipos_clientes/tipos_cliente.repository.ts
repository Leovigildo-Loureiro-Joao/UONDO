import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_TYPES_CLIENTES } from './tipos_clientes.default';
import { CreateTipoClientesDto } from './dto';


@Injectable()
export class TiposClienteRepository {

    constructor(public prismaService:PrismaService){
    }
    
    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.tipoCliente.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_TYPES_CLIENTES) {
            await this.prismaService.tipoCliente.create({
                data:element
            })    
        }
    }

    public async change(edit: CreateTipoClientesDto,id:string) {
        const estado= await this.prismaService.tipoCliente.update({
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
            const estado= await this.prismaService.tipoCliente.delete({
                where:{
                    id
                }
            })
            return estado;
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw new ConflictException('Não é possível deletar: tipo de cliente em uso')
            }
            if (error.code === 'P2025') {
                throw new NotFoundException('This client type dont exists')
            }
            throw new BadRequestException(error.message ?? "This call stats not exists");
        }
    }


    public async findAll(codigo) {
        const estadoAll=await this.prismaService.tipoCliente.findMany(
            {
                select:{
                    id:true,
                    codigo:true,
                    nome: true,
                    descricao:true,
                },
                where:{
                    NOT:{
                        codigo
                    }
                }
            }
        )

        return estadoAll
    }

    public async findAllDef() {
        const estadoAll=await this.prismaService.tipoCliente.findMany(
            {
                select:{
                    codigo:true,
                    nome: true,
                }
            }
        )

        return estadoAll
    }

    public async findByComplet(id:string){
        const estado= await this.prismaService.tipoCliente.findUnique({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;
    }

    public async create(dto:CreateTipoClientesDto)  {
        const create=await this.prismaService.tipoCliente.create({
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
        const tipoCliente= await this.prismaService.tipoCliente.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!tipoCliente){
            throw new NotFoundException("This client type dont exists")
        }
        return tipoCliente
    }

    public async findByCodigo(codigo:string){
        const id= await this.prismaService.tipoCliente.findUnique({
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
