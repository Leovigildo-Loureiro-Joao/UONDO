-- CreateTable
CREATE TABLE "Seccao" (
    "id" TEXT NOT NULL,
    "perfil_id" TEXT NOT NULL,
    "hash" TEXT NOT NULL,
    "expiraEm" TEXT NOT NULL,
    "revogado" BOOLEAN NOT NULL,

    CONSTRAINT "Seccao_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Seccao_perfil_id_key" ON "Seccao"("perfil_id");

-- AddForeignKey
ALTER TABLE "Seccao" ADD CONSTRAINT "Seccao_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;
