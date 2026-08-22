import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { LeadClienteDto } from './dto';
import { TiposClientesService } from 'src/tipos_clientes/tipos_clientes.service';

@Injectable()
export class ClientesRepository {
    constructor(
        public prismaService:PrismaService,
        public tiposClienteService:TiposClientesService
    ) {
    }
    

    public async criarLead(lead:LeadClienteDto){
        const tiposCliente= await this.tiposClienteService.findByCodigo("outro");
        const cliente = await this.prismaService.cliente.create(
            {
                data:{
                    nomeResponsavel:lead.nome,
                    empresa:lead.empresa,
                    contacto:lead.telefone,
                    localizacao:lead.localizacao,
                    email:lead.email,
                    tipoClienteId:tiposCliente,
                    ativo:false,
                }
            }
        )
        if(!cliente){
            throw new BadRequestException("Error in creation lead verify fields")
        }
        return cliente;
    }

    public async IsClienteEmailNotExists(email:string):Promise<boolean>{
        const cliente= await this.prismaService.cliente.findUnique({
            where:{
                email
            }
        })
        return !cliente;
    }

    public async findByEmail(email:string){
        const cliente= await this.prismaService.cliente.findUnique({
            where:{
                email
            }
        })
         if(!cliente){
            throw new NotFoundException("Client dont exists")
        }
        return cliente;
    }

    public async findById(id:string){
        const cliente= await this.prismaService.cliente.findUnique({
            where:{
                id
            }
        })
         if(!cliente){
            throw new NotFoundException("Client dont exists")
        }
        return cliente;
    }

    public async processClientLeadId(lead:LeadClienteDto){
        const isCliente=await this.IsClienteEmailNotExists(lead.email)
        if (isCliente) {
           return await this.criarLead(lead)
        }else{
            return await this.findByEmail(lead.email)
        }
    }
}
