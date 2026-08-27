-- AddForeignKey
ALTER TABLE "seccoes" ADD CONSTRAINT "seccoes_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;
