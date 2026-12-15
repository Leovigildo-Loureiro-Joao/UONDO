-- AlterTable
ALTER TABLE "perfis" ADD COLUMN "google_id" TEXT,
ADD COLUMN "provider" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "perfis_google_id_key" ON "perfis"("google_id");
