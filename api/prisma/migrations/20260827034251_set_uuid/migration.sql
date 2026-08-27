-- AlterTable
ALTER TABLE "chamado_historico" ALTER COLUMN "id" DROP DEFAULT;

ALTER TABLE "chamado_historico" DROP COLUMN "id";
ALTER TABLE "chamado_historico" ADD COLUMN "id" UUID DEFAULT gen_random_uuid()  PRIMARY KEY ;