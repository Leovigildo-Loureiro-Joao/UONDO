import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { SupabaseService } from 'src/modules/supabase/supabase.service';
import { ChamadoAnexosRepository } from './chamado_anexos.repository';

const MAX_FILES = 5;
const MAX_BYTES = 5 * 1024 * 1024;
const SIGNED_URL_TTL_SEG = 1440;

export interface FalhaAnexo {
  arquivo: string;
  motivo: string;
}

@Injectable()
export class ChamadoAnexosService {
  private readonly logger = new Logger(ChamadoAnexosService.name);
  private readonly bucket = 'chamado-anexos';

  constructor(
    private supabase: SupabaseService,
    private repo: ChamadoAnexosRepository,
  ) {}

  // Upload resiliente: cada ficheiro é independente. Um ficheiro mau
  // (tamanho, Supabase, BD) vai para `failed` em vez de abortar os restantes
  // com throw no meio do loop — que era o bug do upload múltiplo.
  async upload(chamadoId: string, files: Express.Multer.File[]) {
    if (!chamadoId) throw new BadRequestException('chamadoId é obrigatório');
    if (!files || files.length === 0) throw new BadRequestException('Nenhum ficheiro enviado');
    if (files.length > MAX_FILES) throw new BadRequestException(`Máximo ${MAX_FILES} ficheiros de cada vez`);

    await this.supabase.ensureBucket(this.bucket);
    const client = this.supabase.getClient();

    const settled = await Promise.allSettled(
      files.map((file) => this.uploadOne(client, chamadoId, file)),
    );

    const uploaded: { caminho: string; mimeType: string; file: string }[] = [];
    const failed: FalhaAnexo[] = [];
    settled.forEach((r, i) => {
      if (r.status === 'fulfilled') uploaded.push(r.value);
      else
        failed.push({
          arquivo: files[i]?.originalname ?? `ficheiro ${i + 1}`,
          motivo: r.reason instanceof Error ? r.reason.message : 'Falha no upload',
        });
    });

    if (uploaded.length === 0) {
      throw new BadRequestException(
        `Nenhum ficheiro foi guardado: ${failed.map((f) => `${f.arquivo} (${f.motivo})`).join('; ')}`,
      );
    }

    return { uploaded, failed };
  }

  private async uploadOne(client: ReturnType<SupabaseService['getClient']>, chamadoId: string, file: Express.Multer.File) {
    if (file.size > MAX_BYTES) throw new Error(`excede ${MAX_BYTES / 1024 / 1024}MB`);
    const allowed = ['image/jpeg','image/png','image/webp','application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (file.mimetype && !allowed.includes(file.mimetype) && !file.mimetype.startsWith('image/')) {
      // permite mas avisa — conforme "pode permitir falhas"
      this.logger.warn(`mimetype não listado: ${file.mimetype} para ${file.originalname}`);
    }
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    // randomUUID evita colisão quando vários ficheiros caem no mesmo ms
    // (antes era só Date.now()).
    const key = `${chamadoId}/${Date.now()}-${randomUUID()}-${safeName}`;

    const { error } = await client.storage.from(this.bucket).upload(key, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

    if (error) throw new Error(`Falha no storage: ${error.message}`);

    try {
      await this.repo.create({
        chamadoId,
        nomeArquivo: file.originalname,
        caminhoArquivo: `${this.bucket}/${key}`,
        mimeType: file.mimetype,
        tamanhoBytes: file.size,
      });
    } catch (e) {
      // Evita órfão no storage se a BD falhar
      await client.storage.from(this.bucket).remove([key]).catch(() => {});
      throw e instanceof Error ? e : new Error('Falha ao registar anexo');
    }

    // Devolve signedUrl pronto a pré-visualizar — antes devolvia o record cru
    // (caminhoArquivo "bucket/key") que o frontend não conseguia mostrar.
    const { data, error: urlError } = await client.storage
      .from(this.bucket)
      .createSignedUrl(key, SIGNED_URL_TTL_SEG);
    if (urlError || !data?.signedUrl) throw new Error('Falha ao gerar link do ficheiro');

    return { caminho: data.signedUrl, mimeType: file.mimetype, file: file.originalname };
  }

  async list(chamadoId: string) {
    return this.repo.listByChamado(chamadoId);
  }
}
