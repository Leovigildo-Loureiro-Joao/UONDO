import { Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as argon   from 'argon2';
import { PerfilCreateInput } from 'generated/prisma/models';
import { AuthSingUpDto } from 'src/modules/auth/dto';
import { PapeisUsuarioRepository } from 'src/modules/papeis_usuario/papeis_usuario.repository';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { EditPassword, EditPerfilBussinessDto, EditPerfilClientDto } from './dto';
import { Pageble } from 'src/shared/pageble';
import { AuthClienteSingUpDto } from '../auth/dto/authclientesingup.dto';

@Injectable()
export class PerfilRepository {

    constructor(
        public prismaService:PrismaService,
        public config:ConfigService,
        public papelUsuarioRepository:PapeisUsuarioRepository,
    ) { }


    public async createSystemUser(){
        const count = await this.prismaService.perfil.count()
        if(count>0)
            return
        const hash = await argon.hash(this.config.getOrThrow("HASH_SYSTEM_INIT"));
        if(!hash)
            throw new InternalServerErrorException("Perfil dont exists") 
        const SYSTEM_USER:PerfilCreateInput={
            nome: "System",
            hash,
            email:this.config.getOrThrow("EMAIL_SYSTEM_HELPER"),
            papel: {
                connect: {
                    codigo:"system"
                }
            }
        }

        return await this.prismaService.perfil.create({
            data:SYSTEM_USER
        })

    }

    public async delete(id: string) {
        const perfil= await this.prismaService.perfil.delete(
            {
                where:{
                    id
                },
                include:{
                    audit_logs:true
                }
            }
        )

        return perfil
    }

    public async findByEmail(email:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    email
                }
                ,
                include:{
                    papel:true
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public async DontCanUsePerfilSystem(){
        const perfil= await this.prismaService.perfil.findMany(
            {
                where:{
                    papel:{
                        codigo:"administrador"
                    }
                }
                ,
                include:{
                    papel:true
                }
            }
        )
        return  perfil.length>0
        
    }

    public async findByPapel(papel:string){
        const perfil= await this.prismaService.perfil.findFirst(
            {
                where:{
                    papel:{
                        codigo:papel
                    }
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public async findByPapelId(id:string,papel:string){
         const perfil= await this.prismaService.perfil.findFirst(
            {
                where:{
                    papel:{
                        codigo:papel
                    },
                    id
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public async findByPapelRestrict(papel:string){
         const perfil= await this.prismaService.perfil.findMany(
            {
                where:{
                    papel:{
                        codigo:papel
                    },
                    ativo:true,
                    NOT:{
                        papel:{
                            codigo:"system"
                        }
                    },
                },
                include:{
                    papel:true
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public async findById(id:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    id
                },
                include:{
                    papel:true
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }

    public isSystem(dto:any){
        if(dto.papel=="system")
            throw new UnauthorizedException("Athack of craker. Only can exists one user system ") 
    }

     public async findAllUsers(page:number,limit:number):Promise<Pageble>{

        const take = Math.min(limit, 100)
        const skip = (page - 1) * take

        const [items,total]= await this.prismaService.perfil.findMany(
            {
                take,skip,
                where:{
                    NOT:{
                        papel:{
                            codigo:"system"
                        }
                    },
                },
                include:{
                    audit_logs:true,
                    papel:true
                }
            }
        ).then(async (items) => [items,
                await this.prismaService.perfil.count()] as const)
        return {items,limit,page,total}
    }

    public async confidential(email:string){
        const perfil= await this.prismaService.perfil.findUnique(
            {
                where:{
                    email
                },
                select:{
                    id:true,
                    nome:true,
                    ativo:true,
                    email:true,
                    telefone:true,
                    papel:{
                        select:{
                            codigo:true
                        }
                    }
                }
            }
        )
        if(!perfil){
            throw new NotFoundException("Perfil dont exists")
        }
        return perfil
    }


    public async createPerfilIntern(dto:AuthSingUpDto,hash:string){
        const user = await this.prismaService.perfil.create(
            {
                data:{
                    nome:dto.nome,
                    email:dto.email,
                    hash:hash,
                    telefone:dto.telefone,
                    cargo:dto.cargo,
                    ativo:dto.ativo??true,
                    capacidadeMax: dto.papel === 'tecnico' ? (dto.capacidadeMax ?? 5) : 5,
                    papel:{
                        connect:{
                            codigo:dto.papel
                        }
                    }
                },
                include:{
                    papel:true
                }
            }
        )

        // Ligações técnico ↔ serviços/categorias (passo 4 do matching).
        // Só para papel tecnico; restantes papéis ignoram estes campos.
        // Recebe CODIGOS (convenção do frontend) e resolve para IDs aqui.
        if (dto.papel === 'tecnico' && (dto.servicosCodigos?.length || dto.categoriasCodigos?.length)) {
            await this.replaceEspecialidadesByCodigo(user.id, dto.servicosCodigos, dto.categoriasCodigos)
        }
      
        return user;
    }

    public async createPerfil(dto:AuthSingUpDto|AuthClienteSingUpDto){
        this.isSystem(dto)
        const hash = await argon.hash(dto.password)
        if(dto instanceof AuthSingUpDto)
            return this.createPerfilIntern(dto,hash)
        if(dto instanceof AuthClienteSingUpDto)
            return this.createPerfilNormal(dto,hash)

    }   

      public async createPerfilNormal(dto:AuthClienteSingUpDto,hash:string){
        const user = await this.prismaService.perfil.create(
            {
                data:{
                    nome:dto.nome,
                    email:dto.email,
                    hash:hash,
                    telefone:dto.telefone,
                    ativo:true,
                    papel:{
                        connect:{
                            codigo:"cliente"
                        }
                    }
                },
                include:{
                    papel:true
                }
            }
        )
        return user;
    }

    // Variante por código: resolve codigos → ids e delega.
    public async replaceEspecialidadesByCodigo(perfilId: string, servicosCodigos?: string[], categoriasCodigos?: string[]) {
        let servicosIds: string[] | undefined
        let categoriasIds: string[] | undefined
        if (servicosCodigos !== undefined) {
            const rows = await this.prismaService.tipoServico.findMany({
                where: { codigo: { in: servicosCodigos } },
                select: { id: true, codigo: true },
            })
            const missing = servicosCodigos.filter((c) => !rows.some((r) => r.codigo === c))
            if (missing.length > 0) throw new NotFoundException(`Tipos de serviço inexistentes: ${missing.join(', ')}`)
            servicosIds = rows.map((r) => r.id)
        }
        if (categoriasCodigos !== undefined) {
            const rows = await this.prismaService.categoriaProblema.findMany({
                where: { codigo: { in: categoriasCodigos } },
                select: { id: true, codigo: true },
            })
            const missing = categoriasCodigos.filter((c) => !rows.some((r) => r.codigo === c))
            if (missing.length > 0) throw new NotFoundException(`Categorias inexistentes: ${missing.join(', ')}`)
            categoriasIds = rows.map((r) => r.id)
        }
        await this.replaceEspecialidades(perfilId, servicosIds, categoriasIds)
    }

    // Substitui as especialidades do perfil. Arrays `undefined` = manter;
    // arrays (mesmo vazios) = substituir. Usado no create e no edit.
    public async replaceEspecialidades(perfilId: string, servicosIds?: string[], categoriasIds?: string[]) {
        await this.prismaService.$transaction(async (tx) => {
            if (servicosIds !== undefined) {
                await tx.perfilServico.deleteMany({ where: { perfilId } })
                if (servicosIds.length > 0) {
                    await tx.perfilServico.createMany({
                        data: servicosIds.map((tipoServicoId) => ({ perfilId, tipoServicoId })),
                        skipDuplicates: true,
                    })
                }
            }
            if (categoriasIds !== undefined) {
                await tx.perfilCategoria.deleteMany({ where: { perfilId } })
                if (categoriasIds.length > 0) {
                    await tx.perfilCategoria.createMany({
                        data: categoriasIds.map((categoriaProblemaId) => ({ perfilId, categoriaProblemaId })),
                        skipDuplicates: true,
                    })
                }
            }
        })
    }

    // Técnicos ativos com especialidades + capacidade (base do matching).
    public async findTecnicosComEspecialidades() {
        return this.prismaService.perfil.findMany({
            where: { ativo: true, papel: { codigo: 'tecnico' } },
            select: {
                id: true,
                nome: true,
                capacidadeMax: true,
                servicos: { select: { tipoServico: { select: { codigo: true, nome: true } } } },
                categorias: { select: { categoriaProblema: { select: { codigo: true, nome: true } } } },
            },
            orderBy: { nome: 'asc' },
        })
    }

    // Quantos chamados não-finais cada técnico tem (carga atual).
    public async contarEmCurso(tecnicoIds: string[]) {
        if (tecnicoIds.length === 0) return [] as { tecnicoResponsavelId: string | null; _count: { _all: number } }[]
        return this.prismaService.chamado.groupBy({
            by: ['tecnicoResponsavelId'],
            where: {
                tecnicoResponsavelId: { in: tecnicoIds },
                estado: { ehFinal: false },
            },
            _count: { _all: true },
        })
    }
    // Leve: só os CODIGOS das ligações, para pré-preencher o modal de edição.
    public async getEspecialidades(perfilId: string) {
        const [servicos, categorias] = await Promise.all([
            this.prismaService.perfilServico.findMany({
                where: { perfilId },
                select: { tipoServico: { select: { codigo: true } } },
            }),
            this.prismaService.perfilCategoria.findMany({
                where: { perfilId },
                select: { categoriaProblema: { select: { codigo: true } } },
            }),
        ])
        return {
            servicosCodigos: servicos.map((s) => s.tipoServico.codigo),
            categoriasCodigos: categorias.map((c) => c.categoriaProblema.codigo),
        }
    }

    public async editPerfilBussiness(dto:EditPerfilBussinessDto){
        if(dto.papel=="system")
            throw new UnauthorizedException("Athack of craker. Only can exists one user system ") 

        const user = await this.prismaService.perfil.update(
            {
                where:{
                    id:dto.id
                },
                data:{
                    nome:dto.nome,
                    email:dto.email,
                    telefone:dto.telefone,
                    cargo:dto.cargo,
                    ativo:dto.ativo,
                    capacidadeMax: dto.capacidadeMax ?? 5,
                    papel:{
                        connect:{
                            codigo:dto.papel
                        }
                    }
                },
                include:{
                    papel:true
                }

            }
        )

        if (dto.servicosCodigos !== undefined || dto.categoriasCodigos !== undefined) {
            await this.replaceEspecialidadesByCodigo(dto.id, dto.servicosCodigos, dto.categoriasCodigos)
        }
        
        return user;
    }

    public async editPerfilClient(dto:EditPerfilClientDto){
        const user = await this.prismaService.perfil.update(
            {
                where:{
                    id:dto.id
                },
                data:{
                    nome:dto.nome,
                    email:dto.email,
                    telefone:dto.telefone,
                    ativo:true
                }

            }
        )
        
        return user;
    }

    public async editPassword(dto:EditPassword){
        const hash=await argon.hash(dto.new_hash)
        const user = await this.prismaService.perfil.update(
            {
                where:{
                    id:dto.id
                },
                data:{
                    hash
                }
            }
        )
        
        return user;
    }

    public async findByEmailSafe(email:string){
        return await this.prismaService.perfil.findUnique({
            where:{ email },
            include:{ papel:true }
        })
    }

    public async findByGoogleId(googleId:string){
        return await this.prismaService.perfil.findUnique({
            where:{ googleId },
            include:{ papel:true }
        })
    }

    public async findByGoogleIdSafe(googleId:string){
        return await this.prismaService.perfil.findUnique({
            where:{ googleId },
            include:{ papel:true }
        })
    }

    public async createGooglePerfil(dto:{email:string,nome:string,googleId:string}){
        const papel = await this.papelUsuarioRepository.findByCodigo('cliente')
        return await this.prismaService.perfil.create({
            data:{
                nome:dto.nome,
                email:dto.email,
                googleId:dto.googleId,
                provider:'google',
                hash:null,
                telefone:null,
                cargo:null,
                ativo:true,
                papel:{ connect:{ id:papel.id } }
            },
            include:{ papel:true }
        })
    }

    public async linkGoogle(dto:{id:string,googleId:string}){
        return await this.prismaService.perfil.update({
            where:{ id:dto.id },
            data:{
                googleId:dto.googleId,
                provider:'google'
            },
            include:{ papel:true }
        })
    }
}
