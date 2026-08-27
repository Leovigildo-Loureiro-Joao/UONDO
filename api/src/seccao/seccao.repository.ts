import { BadRequestException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from '../prisma/prisma.service';
import { Seccao } from "generated/prisma/client";
import { ChamadosSecurity } from "src/chamados/chamados.security";
import * as argon from 'argon2';
import { SeccaoSecurity } from "./seccao.security";
import { getRandomValues, randomFill, randomUUID } from "node:crypto";


@Injectable()
export class SeccaoRepository{
   
    
    constructor(
        public prismaService:PrismaService,
        public security:SeccaoSecurity
    ) {}

    public async createChamadoSeccaoLead(chamadoId:string){

        const p =await this.prismaService.seccao.count()
        const time=Date.now()+7*24*60*60*1000
        const key ="KEY-"+p+"/"+time+"-"+(new Date())
        const token=await this.security.refreshToken({id:chamadoId,key})
        const hash=await argon.hash(token)
        const date=new Date(time)
        
       const seccao= await this.prismaService.seccao.create(
            {
                data:{
                    hash,
                    revogado:false,
                    chamadoId,
                    expiraEm:date,
                    key
                }
            }
        )

        if(!seccao){
            throw new BadRequestException("Error in create section")
        }
        return token
    } 

    public async createAuthSeccao(perfilId:string){
        const p =await this.prismaService.seccao.count()
        const time=Date.now()+7*24*60*60*1000
        const key ="KEY-"+p+"/"+time+"-"+(new Date())
        const token=await this.security.refreshToken({id:perfilId,key})
        const hash=await argon.hash(token)

        const date=new Date(time) 
        const seccao= await this.prismaService.seccao.create(
            {
                data:{
                    hash,
                    revogado:false,
                    perfilId,
                    expiraEm:date,
                    key
                }
            }
        )

        if(!seccao){
            throw new BadRequestException("Error in create section")
        }
        return token
    } 

    public async findById(id:string){
        
        const seccao= await this.prismaService.seccao.findUnique(
            {
                where:{
                    id
                }
            }
        )
        if(!seccao){
            throw new NotFoundException("Seccao dont exists")
        }
        return seccao
    }

    public async revogarSeccao(id:string){
        
        const seccao= await this.prismaService.seccao.update(
            {
                data:{
                    revogado:true
                },
                where:{
                    id
                }
            }
        )
         
        if(!seccao){
            throw new NotFoundException("Seccao dont exists")
        }
        return seccao
    }

    public async regenerarRefreshToken(id:string){

        const seccao= await this.revogarSeccao(id)
        if (seccao.chamadoId) {
            return await this.createChamadoSeccaoLead(seccao.chamadoId)    
        }else if (seccao.perfilId) {
            return await this.createAuthSeccao(seccao.perfilId)    
        }
    }

    public async verifySeccao({refreshToken,key}:{refreshToken:string,key:string}) {

        const session = await this.prismaService.seccao.findUnique({
            where:{ key, revogado:false, expiraEm:{ gt: new Date() } }
        });
        if (!session ) throw new UnauthorizedException("Sessão inválida");

        const corret= await argon.verify(session.hash,refreshToken)
        if (!corret ) throw new UnauthorizedException("Sessão inválida");

        return session
    }

    
}