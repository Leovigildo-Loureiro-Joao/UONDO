import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PerfilService {
    constructor(
        public prismaService:PrismaService,
    ) {
    }

    public async getPerfilbyEmail(email:string){
        const perfil= await this.prismaService.perfil.findFirst(
            {
                where:{
                    email
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }
}
