import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { SupabaseService } from 'src/modules/supabase/supabase.service';
import { ChamadoAnexosRepository } from './chamado_anexos.repository';

@Injectable()
export class ChamadoAnexosService {
  private readonly logger = new Logger(ChamadoAnexosService.name);
  private readonly bucket = 'chamado-anexos';

  constructor(
    private supabase: SupabaseService,
    private repo: ChamadoAnexosRepository,
  ) {}

  async upload(chamadoId: string, files: Express.Multer.File[]) {
    if (!chamadoId) throw new BadRequestException('chamadoId é obrigatório');
    if (!files || files.length === 0) throw new BadRequestException('Nenhum ficheiro enviado');
    if (files.length > 5) throw new BadRequestException('Máximo 5 ficheiros');

    await this.supabase.ensureBucket(this.bucket);
    const client = this.supabase.getClient();
    const results: any[] = [];

    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) throw new BadRequestException(`${file.originalname} excede 5MB`);
      const allowed = ['image/jpeg','image/png','image/webp','application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (file.mimetype && !allowed.includes(file.mimetype) && !file.mimetype.startsWith('image/')) {
        // permite mas avisa — conforme "pode permitir falhas"
        this.logger.warn(`mimetype não listado: ${file.mimetype} para ${file.originalname}`);
      }
      const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
      const key = `${chamadoId}/${Date.now()}-${safeName}`;

      const { error } = await client.storage.from(this.bucket).upload(key, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });
      
      if (error) throw new BadRequestException(`Falha no upload ${file.originalname}: ${error.message}`);

      const record = await this.repo.create({
        chamadoId,
        nomeArquivo: file.originalname,
        caminhoArquivo: `${this.bucket}/${key}`,
        mimeType: file.mimetype,
        tamanhoBytes: file.size,
      });
      results.push(record);
    }
    return results;
  }

  async list(chamadoId: string) {
    return this.repo.listByChamado(chamadoId);
  }
}
