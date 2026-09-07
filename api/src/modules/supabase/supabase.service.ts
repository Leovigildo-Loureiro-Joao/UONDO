import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private readonly logger = new Logger(SupabaseService.name);
  private client: SupabaseClient;

  constructor(private config: ConfigService) {
    const url = this.config.get<string>('SUPABASE_URL');
    const key = this.config.get<string>('SUPABASE_SECRET_KEY') || this.config.get<string>('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) {
      this.logger.warn('SUPABASE_URL / SECRET_KEY não configurados — storage desabilitado (fallback local)');
      // client dummy para não quebrar, mas uploads falharão com erro claro
      this.client = null as any;
      return;
    }
    this.client = createClient(url, key, { auth: { persistSession: false } });
  }

  getClient(): SupabaseClient {
    if (!this.client) throw new Error('Supabase não configurado: defina SUPABASE_URL e SUPABASE_SECRET_KEY no .env');
    return this.client;
  }

  async ensureBucket(bucket: string) {
    const client = this.getClient();
    const { data } = await client.storage.getBucket(bucket);
    if (data) return;
    const { error } = await client.storage.createBucket(bucket, { public: false });
    if (error && !error.message.includes('already exists')) {
      this.logger.error(`Erro ao criar bucket ${bucket}: ${error.message}`);
      throw error;
    }
    this.logger.log(`Bucket ${bucket} criado/verificado`);
  }
}
