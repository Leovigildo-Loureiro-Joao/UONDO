import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class ChamadoAnexosRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: {
    chamadoId: string;
    nomeArquivo: string;
    caminhoArquivo: string;
    mimeType?: string;
    tamanhoBytes?: number;
  }) {
    return this.prisma.chamadoAnexo.create({ data });
  }

  async listByChamado(chamadoId: string) {
    return this.prisma.chamadoAnexo.findMany({
      where: { chamadoId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
