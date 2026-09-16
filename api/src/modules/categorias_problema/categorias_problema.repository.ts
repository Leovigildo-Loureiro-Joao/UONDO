import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { DEFAULT_CATEGORIA_PROBLEMA } from './categorias_problema.data';
import { CategoriaProblemaDto } from './dto';

@Injectable()
export class CategoriasProblemaRepository {
    constructor(public prismaService:PrismaService){
    }

    public async InitializingDefaultsValues(){
        const lenght=await this.prismaService.categoriaProblema.count()
        if (lenght>0) {
            return
        }
        for (const element of DEFAULT_CATEGORIA_PROBLEMA) {
            await this.prismaService.categoriaProblema.create({
                data:element
            })    
        }
    }

    public async findById(id:string){
        const categoriaProblema= await this.prismaService.categoriaProblema.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!categoriaProblema){
            throw new NotFoundException("Categoria Problema dont exists")
        }
        return categoriaProblema
    }

       
    public async change(edit: CategoriaProblemaDto,id:string) {
        const categoria= await this.prismaService.categoriaProblema.update({
            where:{
                id
            },
            data:edit
        })

        if (!categoria) {
            throw new BadRequestException("This call stats not exists");
        }

        return categoria; 
    }

    public async delete(id: string) {
        try {
            const estado= await this.prismaService.categoriaProblema.delete({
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
                    nome: true,
                    descricao:true,
                }
            }
        )

        return estadoAll
    }

    public async findByComplet(id:string){
        const estado= await this.prismaService.categoriaProblema.findUnique({
            where:{
                id
            }
        })

        if (!estado) {
            throw new BadRequestException("This call stats not exists");
        }

        return estado;
    }

    public async create(dto:CategoriaProblemaDto)  {
        const create=await this.prismaService.categoriaProblema.create({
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

    public async findAllDef() {
        const estadoAll=await this.prismaService.categoriaProblema.findMany(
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
