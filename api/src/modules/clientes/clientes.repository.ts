import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { LeadClienteDto } from './dto';
import { TiposClienteRepository } from 'src/modules/tipos_clientes/tipos_cliente.repository';
import { ClienteLazy } from './clientes.type';
import { Pageble } from 'src/shared/pageble';
import { AuthClienteSingUpDto } from '../auth/dto/authclientesingup.dto';

@Injectable()
export class ClientesRepository {
    constructor(
        public prismaService:PrismaService,
        public tiposClienteService:TiposClienteRepository
    ) {
    }
    
    public async vincularLeadOrCreateCliente(perfilId:string, dto:AuthClienteSingUpDto){
        try{
            const cliente = await this.prismaService.cliente.findUnique({ where:{ id:perfilId } })
            if(cliente && !cliente.perfilId){
                await this.prismaService.cliente.update({ where:{ id: cliente.id }, data:{ perfilId, ativo:true } })
            }
            await this.prismaService.cliente.create(
                {  
                    data:{
                        perfil: {
                            connect:{
                                id:perfilId
                            }
                        }, 
                        nomeResponsavel:dto.nome,
                        tipoCliente:{
                            connect:{
                            codigo:dto.tipoCliente??"outro"
                            }  
                        },
                        contacto:dto.telefone!,
                        empresa:dto.empresa!,
                        localizacao:dto.localizacao!,
                        email:dto.email,
                        ativo:true,
                            
                    }
                }
            )
        }catch{ /* ignore */ }
    }


    public async criarLead(lead:LeadClienteDto){
        const codigo = lead.tipoCliente && lead.tipoCliente.trim() !== "" ? lead.tipoCliente : "outro";
        let tiposCliente: string;
        try {
            tiposCliente = await this.tiposClienteService.findByCodigo(codigo);
        } catch {
            tiposCliente = await this.tiposClienteService.findByCodigo("outro");
        }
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

    public async findAll(page:number,limit:number): Promise<Pageble>{
        const take = Math.min(limit, 100)
        const skip = (page - 1) * take

        const [items,total]= await this.prismaService.cliente.findMany({
            skip,take,
            include:{
                perfil:true,
                tipoCliente:true
            }

        }).then(async (items) => [items,
                await this.prismaService.cliente.count()] as const)

         if(!items){
            throw new NotFoundException("Client dont exists")
        }
        return {items,limit,page,total};
    }

    public async IsClientePersonEmailNotExists(email:string):Promise<boolean>{
        const cliente= await this.prismaService.cliente.findUnique({
            where:{
                email,
                perfil:{
                    email:email
                }
            }
        })
        return !cliente;
    }

    public async findLeadByEmail(email:string){
        const cliente = await this.prismaService.cliente.findUnique({
            where:{ email },
            select:{
                nomeResponsavel:true,
                empresa:true,
                contacto:true,
                email:true,
                localizacao:true,
                tipoCliente: { select:{ codigo:true, nome:true } },
                ativo:true,
                perfilId:true,
            }
        })
        return cliente
    }

    public async processClientLeadId(lead:LeadClienteDto){
        const isNotCliente=await this.IsClienteEmailNotExists(lead.email)
        if (isNotCliente) {
            const leads=await this.criarLead(lead)
            return leads!=null 
        }
        const isNotClientePerson=await this.IsClientePersonEmailNotExists(lead.email)
        return !isNotCliente && isNotClientePerson
    }
}
