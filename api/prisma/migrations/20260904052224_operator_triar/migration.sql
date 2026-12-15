-- DropForeignKey
ALTER TABLE "chamados" DROP CONSTRAINT "chamados_prioridade_id_fkey";

-- DropForeignKey
ALTER TABLE "chamados" DROP CONSTRAINT "chamados_tipo_servico_id_fkey";

-- AlterTable
ALTER TABLE "chamados" ALTER COLUMN "tipo_servico_id" DROP NOT NULL,
ALTER COLUMN "prioridade_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_prioridade_id_fkey" FOREIGN KEY ("prioridade_id") REFERENCES "chamado_prioridades"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_tipo_servico_id_fkey" FOREIGN KEY ("tipo_servico_id") REFERENCES "tipos_servico"("id") ON DELETE SET NULL ON UPDATE CASCADE;
