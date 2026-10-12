import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { OrdemServicosController } from "./ordem_servicos.controller";
import { OrdemServicosService } from "./ordem_servicos.service";
import { OrdemServicosRepository } from "./ordem_servicos.repository";

@Module({
  imports: [PrismaModule],
  controllers: [OrdemServicosController],
  providers: [OrdemServicosService,OrdemServicosRepository],
  exports: [],
})
export class OrdemServicoModule {

}