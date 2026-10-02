-- AlterTable
ALTER TABLE "perfis" ADD COLUMN     "capacidade_max" SMALLINT NOT NULL DEFAULT 5;

-- CreateTable
CREATE TABLE "perfil_servicos" (
    "perfil_id" TEXT NOT NULL,
    "tipo_servico_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "perfil_servicos_pkey" PRIMARY KEY ("perfil_id","tipo_servico_id")
);

-- CreateTable
CREATE TABLE "perfil_categorias" (
    "perfil_id" TEXT NOT NULL,
    "categoria_problema_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "perfil_categorias_pkey" PRIMARY KEY ("perfil_id","categoria_problema_id")
);

-- CreateIndex
CREATE INDEX "perfil_servicos_tipo_servico_id_idx" ON "perfil_servicos"("tipo_servico_id");

-- CreateIndex
CREATE INDEX "perfil_categorias_categoria_problema_id_idx" ON "perfil_categorias"("categoria_problema_id");

-- AddForeignKey
ALTER TABLE "perfil_servicos" ADD CONSTRAINT "perfil_servicos_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "perfil_servicos" ADD CONSTRAINT "perfil_servicos_tipo_servico_id_fkey" FOREIGN KEY ("tipo_servico_id") REFERENCES "tipos_servico"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "perfil_categorias" ADD CONSTRAINT "perfil_categorias_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "perfil_categorias" ADD CONSTRAINT "perfil_categorias_categoria_problema_id_fkey" FOREIGN KEY ("categoria_problema_id") REFERENCES "categorias_problema"("id") ON DELETE CASCADE ON UPDATE CASCADE;
