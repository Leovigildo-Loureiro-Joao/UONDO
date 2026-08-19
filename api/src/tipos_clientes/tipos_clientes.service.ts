import { Injectable, BadRequestException } from '@nestjs/common';
import { DEFAULT_TYPES_CLIENTES } from './tipos_clientes.default';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TiposClientesService {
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
