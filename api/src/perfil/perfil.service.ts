import { ForbiddenException, Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { JWTGuards } from 'src/auth/guard';
import { PrismaService } from 'src/prisma/prisma.service';
import { PerfilRepository } from './perfil.repository';


@Injectable()
export class PerfilService {
    constructor(
        public repository:PerfilRepository,
    ) {
    }

    public async verifyAccountDontExistsByEmail(email:string){
        const user= await this.repository.findByEmail(email)
        return !user 
    }

  
}
