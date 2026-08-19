/*
  Warnings:

  - You are about to drop the `Experience` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Message` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Project` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Skill` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Experience" DROP CONSTRAINT "Experience_userId_fkey";

-- DropForeignKey
ALTER TABLE "Project" DROP CONSTRAINT "Project_userId_fkey";

-- DropForeignKey
ALTER TABLE "Skill" DROP CONSTRAINT "Skill_userId_fkey";

-- DropTable
DROP TABLE "Experience";

-- DropTable
DROP TABLE "Message";

-- DropTable
DROP TABLE "Project";

-- DropTable
DROP TABLE "Skill";

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "papeis_usuario" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "papeis_usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipos_cliente" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tipos_cliente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "preferencias_atendimento" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "preferencias_atendimento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chamado_prioridades" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "nivel" SMALLINT NOT NULL,
    "destacar_no_painel" BOOLEAN NOT NULL DEFAULT false,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chamado_prioridades_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chamado_estados" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "ordem" SMALLINT NOT NULL,
    "eh_final" BOOLEAN NOT NULL DEFAULT false,
    "destacar_no_painel" BOOLEAN NOT NULL DEFAULT false,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chamado_estados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipos_servico" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tipos_servico_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categorias_problema" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "categorias_problema_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "status_orcamentos" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "ordem" SMALLINT NOT NULL,
    "eh_final" BOOLEAN NOT NULL DEFAULT false,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "status_orcamentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "status_ordens_servico" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "ordem" SMALLINT NOT NULL,
    "eh_final" BOOLEAN NOT NULL DEFAULT false,
    "descricao" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "status_ordens_servico_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "documento_sequencias" (
    "entidade" TEXT NOT NULL,
    "ano" INTEGER NOT NULL,
    "ultimo_numero" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "documento_sequencias_pkey" PRIMARY KEY ("entidade","ano")
);

-- CreateTable
CREATE TABLE "perfis" (
    "id" TEXT NOT NULL,
    "papel_id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT,
    "hash" TEXT,
    "telefone" TEXT,
    "cargo" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "perfis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clientes" (
    "id" TEXT NOT NULL,
    "perfil_id" TEXT,
    "tipo_cliente_id" TEXT NOT NULL,
    "nome_responsavel" TEXT NOT NULL,
    "empresa" TEXT NOT NULL,
    "contacto" TEXT NOT NULL,
    "email" TEXT,
    "localizacao" TEXT NOT NULL,
    "observacoes" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "clientes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chamados" (
    "id" TEXT NOT NULL,
    "codigo" TEXT,
    "cliente_id" TEXT NOT NULL,
    "tipo_servico_id" TEXT NOT NULL,
    "categoria_problema_id" TEXT NOT NULL,
    "prioridade_id" TEXT NOT NULL,
    "estado_id" TEXT NOT NULL,
    "preferencia_atendimento_id" TEXT NOT NULL,
    "abertura_canal" TEXT NOT NULL DEFAULT 'formulario_publico',
    "urgencia_relatada" TEXT NOT NULL,
    "descricao_problema" TEXT NOT NULL,
    "tecnico_responsavel_id" TEXT,
    "aberto_por_perfil_id" TEXT,
    "triado_por_perfil_id" TEXT,
    "data_agendamento_diagnostico" TIMESTAMP(3),
    "data_conclusao" TIMESTAMP(3),
    "observacoes_internas" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chamados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chamado_historico" (
    "id" TEXT NOT NULL,
    "chamado_id" TEXT NOT NULL,
    "evento" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "dados_anteriores" JSONB,
    "dados_novos" JSONB,
    "autor_perfil_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chamado_historico_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "atendimentos" (
    "id" TEXT NOT NULL,
    "chamado_id" TEXT NOT NULL,
    "tecnico_responsavel_id" TEXT,
    "modalidade_execucao_id" TEXT,
    "diagnostico" TEXT NOT NULL,
    "observacoes_tecnicas" TEXT,
    "data_inicio" TIMESTAMP(3),
    "data_fim" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "atendimentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chamado_anexos" (
    "id" TEXT NOT NULL,
    "chamado_id" TEXT NOT NULL,
    "atendimento_id" TEXT,
    "nome_arquivo" TEXT NOT NULL,
    "caminho_arquivo" TEXT NOT NULL,
    "mime_type" TEXT,
    "tamanho_bytes" BIGINT,
    "descricao" TEXT,
    "enviado_por_perfil_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chamado_anexos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orcamentos" (
    "id" TEXT NOT NULL,
    "codigo" TEXT,
    "chamado_id" TEXT NOT NULL,
    "atendimento_id" TEXT,
    "status_id" TEXT NOT NULL,
    "valor_total" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "moeda" CHAR(3) NOT NULL DEFAULT 'AOA',
    "descricao" TEXT NOT NULL,
    "observacoes" TEXT,
    "data_envio" TIMESTAMP(3),
    "data_aprovacao" TIMESTAMP(3),
    "criado_por_perfil_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "orcamentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ordens_servico" (
    "id" TEXT NOT NULL,
    "codigo" TEXT,
    "chamado_id" TEXT NOT NULL,
    "atendimento_id" TEXT,
    "orcamento_id" TEXT,
    "status_id" TEXT NOT NULL,
    "tecnico_responsavel_id" TEXT,
    "descricao_servico" TEXT NOT NULL,
    "observacoes" TEXT,
    "data_emissao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_inicio" TIMESTAMP(3),
    "data_conclusao" TIMESTAMP(3),
    "criado_por_perfil_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ordens_servico_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "relatorios" (
    "id" TEXT NOT NULL,
    "codigo" TEXT,
    "chamado_id" TEXT NOT NULL,
    "atendimento_id" TEXT,
    "problema_identificado" TEXT NOT NULL,
    "intervencao_realizada" TEXT NOT NULL,
    "recomendacoes" TEXT,
    "estado_final_id" TEXT NOT NULL,
    "resumo_final" TEXT,
    "arquivo_path" TEXT,
    "criado_por_perfil_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "relatorios_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "papeis_usuario_codigo_key" ON "papeis_usuario"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "papeis_usuario_nome_key" ON "papeis_usuario"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "tipos_cliente_codigo_key" ON "tipos_cliente"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "tipos_cliente_nome_key" ON "tipos_cliente"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "preferencias_atendimento_codigo_key" ON "preferencias_atendimento"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "preferencias_atendimento_nome_key" ON "preferencias_atendimento"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "chamado_prioridades_codigo_key" ON "chamado_prioridades"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "chamado_prioridades_nome_key" ON "chamado_prioridades"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "chamado_prioridades_nivel_key" ON "chamado_prioridades"("nivel");

-- CreateIndex
CREATE UNIQUE INDEX "chamado_estados_codigo_key" ON "chamado_estados"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "chamado_estados_nome_key" ON "chamado_estados"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "chamado_estados_ordem_key" ON "chamado_estados"("ordem");

-- CreateIndex
CREATE UNIQUE INDEX "tipos_servico_codigo_key" ON "tipos_servico"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "tipos_servico_nome_key" ON "tipos_servico"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "categorias_problema_codigo_key" ON "categorias_problema"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "categorias_problema_nome_key" ON "categorias_problema"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "status_orcamentos_codigo_key" ON "status_orcamentos"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "status_orcamentos_nome_key" ON "status_orcamentos"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "status_orcamentos_ordem_key" ON "status_orcamentos"("ordem");

-- CreateIndex
CREATE UNIQUE INDEX "status_ordens_servico_codigo_key" ON "status_ordens_servico"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "status_ordens_servico_nome_key" ON "status_ordens_servico"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "status_ordens_servico_ordem_key" ON "status_ordens_servico"("ordem");

-- CreateIndex
CREATE UNIQUE INDEX "perfis_email_key" ON "perfis"("email");

-- CreateIndex
CREATE UNIQUE INDEX "clientes_perfil_id_key" ON "clientes"("perfil_id");

-- CreateIndex
CREATE UNIQUE INDEX "chamados_codigo_key" ON "chamados"("codigo");

-- CreateIndex
CREATE INDEX "idx_chamados_cliente_data" ON "chamados"("cliente_id", "created_at" DESC);

-- CreateIndex
CREATE INDEX "idx_chamados_painel" ON "chamados"("estado_id", "prioridade_id", "created_at" DESC);

-- CreateIndex
CREATE INDEX "idx_chamados_tecnico" ON "chamados"("tecnico_responsavel_id");

-- CreateIndex
CREATE INDEX "idx_chamado_historico_chamado" ON "chamado_historico"("chamado_id", "created_at" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "atendimentos_chamado_id_key" ON "atendimentos"("chamado_id");

-- CreateIndex
CREATE INDEX "idx_atendimentos_tecnico" ON "atendimentos"("tecnico_responsavel_id");

-- CreateIndex
CREATE INDEX "idx_chamado_anexos_chamado" ON "chamado_anexos"("chamado_id", "created_at" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "orcamentos_codigo_key" ON "orcamentos"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "orcamentos_chamado_id_key" ON "orcamentos"("chamado_id");

-- CreateIndex
CREATE UNIQUE INDEX "orcamentos_atendimento_id_key" ON "orcamentos"("atendimento_id");

-- CreateIndex
CREATE INDEX "idx_orcamentos_status" ON "orcamentos"("status_id");

-- CreateIndex
CREATE UNIQUE INDEX "ordens_servico_codigo_key" ON "ordens_servico"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "ordens_servico_chamado_id_key" ON "ordens_servico"("chamado_id");

-- CreateIndex
CREATE UNIQUE INDEX "ordens_servico_atendimento_id_key" ON "ordens_servico"("atendimento_id");

-- CreateIndex
CREATE UNIQUE INDEX "ordens_servico_orcamento_id_key" ON "ordens_servico"("orcamento_id");

-- CreateIndex
CREATE INDEX "idx_ordens_servico_status" ON "ordens_servico"("status_id");

-- CreateIndex
CREATE UNIQUE INDEX "relatorios_codigo_key" ON "relatorios"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "relatorios_chamado_id_key" ON "relatorios"("chamado_id");

-- CreateIndex
CREATE UNIQUE INDEX "relatorios_atendimento_id_key" ON "relatorios"("atendimento_id");

-- CreateIndex
CREATE INDEX "idx_relatorios_estado_final" ON "relatorios"("estado_final_id");

-- AddForeignKey
ALTER TABLE "perfis" ADD CONSTRAINT "perfis_papel_id_fkey" FOREIGN KEY ("papel_id") REFERENCES "papeis_usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clientes" ADD CONSTRAINT "clientes_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clientes" ADD CONSTRAINT "clientes_tipo_cliente_id_fkey" FOREIGN KEY ("tipo_cliente_id") REFERENCES "tipos_cliente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "clientes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_tipo_servico_id_fkey" FOREIGN KEY ("tipo_servico_id") REFERENCES "tipos_servico"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_categoria_problema_id_fkey" FOREIGN KEY ("categoria_problema_id") REFERENCES "categorias_problema"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_prioridade_id_fkey" FOREIGN KEY ("prioridade_id") REFERENCES "chamado_prioridades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_estado_id_fkey" FOREIGN KEY ("estado_id") REFERENCES "chamado_estados"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_preferencia_atendimento_id_fkey" FOREIGN KEY ("preferencia_atendimento_id") REFERENCES "preferencias_atendimento"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_tecnico_responsavel_id_fkey" FOREIGN KEY ("tecnico_responsavel_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_aberto_por_perfil_id_fkey" FOREIGN KEY ("aberto_por_perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamados" ADD CONSTRAINT "chamados_triado_por_perfil_id_fkey" FOREIGN KEY ("triado_por_perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamado_historico" ADD CONSTRAINT "chamado_historico_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamado_historico" ADD CONSTRAINT "chamado_historico_autor_perfil_id_fkey" FOREIGN KEY ("autor_perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "atendimentos" ADD CONSTRAINT "atendimentos_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "atendimentos" ADD CONSTRAINT "atendimentos_tecnico_responsavel_id_fkey" FOREIGN KEY ("tecnico_responsavel_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "atendimentos" ADD CONSTRAINT "atendimentos_modalidade_execucao_id_fkey" FOREIGN KEY ("modalidade_execucao_id") REFERENCES "preferencias_atendimento"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamado_anexos" ADD CONSTRAINT "chamado_anexos_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamado_anexos" ADD CONSTRAINT "chamado_anexos_atendimento_id_fkey" FOREIGN KEY ("atendimento_id") REFERENCES "atendimentos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chamado_anexos" ADD CONSTRAINT "chamado_anexos_enviado_por_perfil_id_fkey" FOREIGN KEY ("enviado_por_perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orcamentos" ADD CONSTRAINT "orcamentos_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orcamentos" ADD CONSTRAINT "orcamentos_atendimento_id_fkey" FOREIGN KEY ("atendimento_id") REFERENCES "atendimentos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orcamentos" ADD CONSTRAINT "orcamentos_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "status_orcamentos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orcamentos" ADD CONSTRAINT "orcamentos_criado_por_perfil_id_fkey" FOREIGN KEY ("criado_por_perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ordens_servico" ADD CONSTRAINT "ordens_servico_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ordens_servico" ADD CONSTRAINT "ordens_servico_atendimento_id_fkey" FOREIGN KEY ("atendimento_id") REFERENCES "atendimentos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ordens_servico" ADD CONSTRAINT "ordens_servico_orcamento_id_fkey" FOREIGN KEY ("orcamento_id") REFERENCES "orcamentos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ordens_servico" ADD CONSTRAINT "ordens_servico_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "status_ordens_servico"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ordens_servico" ADD CONSTRAINT "ordens_servico_tecnico_responsavel_id_fkey" FOREIGN KEY ("tecnico_responsavel_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ordens_servico" ADD CONSTRAINT "ordens_servico_criado_por_perfil_id_fkey" FOREIGN KEY ("criado_por_perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "relatorios" ADD CONSTRAINT "relatorios_chamado_id_fkey" FOREIGN KEY ("chamado_id") REFERENCES "chamados"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "relatorios" ADD CONSTRAINT "relatorios_atendimento_id_fkey" FOREIGN KEY ("atendimento_id") REFERENCES "atendimentos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "relatorios" ADD CONSTRAINT "relatorios_estado_final_id_fkey" FOREIGN KEY ("estado_final_id") REFERENCES "chamado_estados"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "relatorios" ADD CONSTRAINT "relatorios_criado_por_perfil_id_fkey" FOREIGN KEY ("criado_por_perfil_id") REFERENCES "perfis"("id") ON DELETE SET NULL ON UPDATE CASCADE;
