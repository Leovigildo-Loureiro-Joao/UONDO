import { Controller, Param, Post, Get, UploadedFiles, UseInterceptors, BadRequestException } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { ChamadoAnexosService } from './chamado_anexos.service';

@Controller('chamado-anexos')
export class ChamadoAnexosController {
  constructor(private service: ChamadoAnexosService) {}

  // 2-passos: primeiro cria chamado, depois envia anexos com o id
  @Post(':chamadoId/upload')
  @UseInterceptors(
    FilesInterceptor('anexos', 5, {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  async upload(
    @Param('chamadoId') chamadoId: string,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    if (!files || files.length === 0) throw new BadRequestException('Envie pelo menos 1 ficheiro em "anexos"');
    return this.service.upload(chamadoId, files);
  }

  @Get(':chamadoId')
  async list(@Param('chamadoId') chamadoId: string) {
    return this.service.list(chamadoId);
  }
}
