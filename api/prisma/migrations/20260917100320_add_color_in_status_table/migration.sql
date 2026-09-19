/*
  Warnings:

  - A unique constraint covering the columns `[cor]` on the table `chamado_estados` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[cor]` on the table `chamado_prioridades` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[cor]` on the table `status_orcamentos` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[cor]` on the table `status_ordens_servico` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "chamado_estados" ADD COLUMN     "cor" TEXT;

-- AlterTable
ALTER TABLE "chamado_prioridades" ADD COLUMN     "cor" TEXT;

-- AlterTable
ALTER TABLE "status_orcamentos" ADD COLUMN     "cor" TEXT;

-- AlterTable
ALTER TABLE "status_ordens_servico" ADD COLUMN     "cor" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "chamado_estados_cor_key" ON "chamado_estados"("cor");

-- CreateIndex
CREATE UNIQUE INDEX "chamado_prioridades_cor_key" ON "chamado_prioridades"("cor");

-- CreateIndex
CREATE UNIQUE INDEX "status_orcamentos_cor_key" ON "status_orcamentos"("cor");

-- CreateIndex
CREATE UNIQUE INDEX "status_ordens_servico_cor_key" ON "status_ordens_servico"("cor");
