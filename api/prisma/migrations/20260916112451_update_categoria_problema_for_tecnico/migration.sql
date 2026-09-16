/*
  Warnings:

  - You are about to drop the column `chamado_id` on the `seccoes` table. All the data in the column will be lost.
  - Made the column `perfil_id` on table `seccoes` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "chamados" DROP CONSTRAINT "chamados_categoria_problema_id_fkey";

-- DropForeignKey
ALTER TABLE "seccoes" DROP CONSTRAINT "seccoes_chamado_id_fkey";

-- DropForeignKey
ALTER TABLE "seccoes" DROP CONSTRAINT "seccoes_perfil_id_fkey";

-- AlterTable
ALTER TABLE "chamados" ALTER COLUMN "categoria_problema_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "seccoes" DROP COLUMN "chamado_id",
ALTER COLUMN "perfil_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_categoria_problema_id_fkey" FOREIGN KEY ("categoria_problema_id") REFERENCES "categorias_problema"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "seccoes" ADD CONSTRAINT "seccoes_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
