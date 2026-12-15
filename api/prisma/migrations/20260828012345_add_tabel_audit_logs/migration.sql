-- CreateTable
CREATE TABLE "audit_logs" (
    "id" TEXT NOT NULL,
    "operation" TEXT,
    "perfil_id" TEXT NOT NULL,
    "log" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "audit_logs_perfil_id_key" ON "audit_logs"("perfil_id");

-- CreateIndex
CREATE INDEX "idx_audit_logs_perfil" ON "audit_logs"("perfil_id", "created_at" DESC);

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


create trigger trg_audit_logs_updated_at
before update on public.audit_logs
for each row
execute function public.set_updated_at();