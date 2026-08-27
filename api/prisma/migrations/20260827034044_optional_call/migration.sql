-- AlterTable
ALTER TABLE "chamado_historico" ALTER COLUMN "id" SET DEFAULT 'gen_random_uuid()',
ALTER COLUMN "chamado_id" DROP NOT NULL;
