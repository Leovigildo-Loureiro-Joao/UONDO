/*
  Warnings:

  - You are about to drop the `Seccao` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Seccao" DROP CONSTRAINT "Seccao_chamado_id_fkey";

-- DropForeignKey
ALTER TABLE "Seccao" DROP CONSTRAINT "Seccao_perfil_id_fkey";

-- DropTable
DROP TABLE "Seccao";

-- CreateTable
CREATE TABLE "seccoes" (
    "id" TEXT NOT NULL,
    "perfil_id" TEXT NOT NULL,
    "chamado_id" TEXT,
    "hash" TEXT NOT NULL,
    "expiraEm" TIMESTAMP(3) NOT NULL,
    "revogado" BOOLEAN NOT NULL,

    CONSTRAINT "seccoes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "seccoes_perfil_id_key" ON "seccoes"("perfil_id");

-- CreateIndex
CREATE UNIQUE INDEX "seccoes_chamado_id_key" ON "seccoes"("chamado_id");

-- AddForeignKey
ALTER TABLE "seccoes" ADD CONSTRAINT "seccoes_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "seccoes" ADD CONSTRAINT "seccoes_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE SET NULL ON UPDATE CASCADE;
