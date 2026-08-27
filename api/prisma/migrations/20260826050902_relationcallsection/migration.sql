/*
  Warnings:

  - A unique constraint covering the columns `[chamado_id]` on the table `Seccao` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Seccao" DROP CONSTRAINT "Seccao_perfil_id_fkey";

-- AlterTable
ALTER TABLE "Seccao" ADD COLUMN     "chamado_id" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Seccao_chamado_id_key" ON "Seccao"("chamado_id");

-- AddForeignKey
ALTER TABLE "Seccao" ADD CONSTRAINT "Seccao_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Seccao" ADD CONSTRAINT "Seccao_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE SET NULL ON UPDATE CASCADE;
