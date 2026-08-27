-- DropForeignKey
ALTER TABLE "seccoes" DROP CONSTRAINT "seccoes_chamado_id_fkey";

-- DropForeignKey
ALTER TABLE "seccoes" DROP CONSTRAINT "seccoes_perfil_id_fkey";

-- AddForeignKey
ALTER TABLE "seccoes" ADD CONSTRAINT "seccoes_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "chamados"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "seccoes" ADD CONSTRAINT "seccoes_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;
