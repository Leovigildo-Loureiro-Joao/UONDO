import { Injectable } from "@nestjs/common";
import { ClienteLazy } from './clientes.type';
import { ClienteDataDto, LeadClienteDto } from "./dto";

@Injectable()
export class ClientesMapper {
    
    public  ClientesAll(clientes:ClienteLazy[]):ClienteDataDto[]{
        return clientes.map((cliente) => {

            return {
                id: cliente.id,
                nome: cliente.perfil?.nome,
                email: cliente.perfil?.email,
                empresa: cliente.empresa,
                telefone: cliente.perfil?.telefone,
                tipoCliente: cliente.tipoCliente.nome
            };
        })
    }

}