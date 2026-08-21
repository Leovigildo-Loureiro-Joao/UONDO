import { ForbiddenException, Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { JWTGuards } from 'src/auth/guard';
import { PrismaService } from 'src/prisma/prisma.service';


@Injectable()
export class PerfilService {
    constructor(
        public prismaService:PrismaService,
    ) {
    }

    public async verifyAccountDontExistsByEmail(email:string){
        const user= await this.findByEmail(email)
        return !user 
    }

    public async findByEmail(email:string){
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
