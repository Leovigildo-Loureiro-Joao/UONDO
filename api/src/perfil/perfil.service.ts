import { ForbiddenException, Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { JWTGuards } from 'src/auth/guard';
import { PrismaService } from 'src/prisma/prisma.service';
import { PerfilRepository } from './perfil.repository';
import { PerfilCreateInput } from 'generated/prisma/models';


@Injectable()
export class PerfilService {
    constructor(
        private repository:PerfilRepository,
    ) {
         
    }

    public async verifyAccountDontExistsByEmail(email:string){
        const user= await this.repository.findByEmail(email)
        return !user 
    }

    

  
}
