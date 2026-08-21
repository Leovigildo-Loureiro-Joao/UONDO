-- UONDO Desk - esquema base do MVP para Supabase/Postgres
-- O desenho cobre clientes, chamados, histórico, anexos, atendimento,
-- orçamento, ordem de serviço, relatório e catálogos de apoio.

create extension if not exists pgcrypto;

create table if not exists public.documento_sequencias (
  entidade text not null,
  ano integer not null,
  ultimo_numero integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (entidade, ano)
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.proximo_numero_documento(p_entidade text, p_ano integer)
returns integer
language plpgsql
as $$
declare
  v_numero integer;
begin
  insert into public.documento_sequencias (entidade, ano, ultimo_numero)
  values (p_entidade, p_ano, 1)
  on conflict (entidade, ano)
  do update set ultimo_numero = public.documento_sequencias.ultimo_numero + 1,
                updated_at = now()
  returning ultimo_numero into v_numero;

  return v_numero;
end;
$$;

create or replace function public.gerar_codigo_documento(
  p_prefixo text,
  p_entidade text,
  p_data timestamptz
)
returns text
language plpgsql
as $$
declare
  v_ano integer := extract(year from coalesce(p_data, now()))::integer;
  v_numero integer;
begin
  v_numero := public.proximo_numero_documento(p_entidade, v_ano);
  return p_prefixo || lpad(v_numero::text, 4, '0') || '/' || v_ano::text;
end;
$$;

create or replace function public.definir_codigo_chamado()
returns trigger
language plpgsql
as $$
begin
  if new.codigo is null or btrim(new.codigo) = '' then
    new.codigo := public.gerar_codigo_documento('UONDO-CH-', 'chamado', coalesce(new.created_at, now()));
  end if;

  return new;
end;
$$;

create or replace function public.definir_codigo_orcamento()
returns trigger
language plpgsql
as $$
begin
  if new.codigo is null or btrim(new.codigo) = '' then
    new.codigo := public.gerar_codigo_documento('UONDO-ORC-', 'orcamento', coalesce(new.created_at, now()));
  end if;

  return new;
end;
$$;

create or replace function public.definir_codigo_ordem_servico()
returns trigger
language plpgsql
as $$
begin
  if new.codigo is null or btrim(new.codigo) = '' then
    new.codigo := public.gerar_codigo_documento('UONDO-OS-', 'ordem_servico', coalesce(new.created_at, now()));
  end if;

  return new;
end;
$$;

create or replace function public.definir_codigo_relatorio()
returns trigger
language plpgsql
as $$
begin
  if new.codigo is null or btrim(new.codigo) = '' then
    new.codigo := public.gerar_codigo_documento('UONDO-RP-', 'relatorio', coalesce(new.created_at, now()));
  end if;

  return new;
end;
$$;

create or replace function public.sincronizar_data_conclusao_chamado()
returns trigger
language plpgsql
as $$
declare
  v_eh_final boolean;
begin
  select ce.eh_final
    into v_eh_final
  from public.chamado_estados ce
  where ce.id = new.estado_id;

  if coalesce(v_eh_final, false) then
    new.data_conclusao := coalesce(new.data_conclusao, now());
  else
    new.data_conclusao := null;
  end if;

  return new;
end;
$$;

create or replace function public.validar_estado_final_relatorio()
returns trigger
language plpgsql
as $$
declare
  v_eh_final boolean;
begin
  select ce.eh_final
    into v_eh_final
  from public.chamado_estados ce
  where ce.id = new.estado_final_id;

  if coalesce(v_eh_final, false) = false then
    raise exception 'O estado final do relatório precisa ser um estado marcado como final.';
  end if;

  return new;
end;
$$;

create or replace function public.registrar_historico_chamado()
returns trigger
language plpgsql
as $$
declare
  v_evento text := 'atualizado';
  v_descricao text := 'Chamado atualizado';
begin
  if tg_op = 'INSERT' then
    insert into public.chamado_historico (
      chamado_id,
      evento,
      descricao,
      dados_novos,
      autor_perfil_id
    ) values (
      new.id,
      'criado',
      'Chamado criado',
      to_jsonb(new),
      new.aberto_por_perfil_id
    );

    return new;
  end if;

  if new.estado_id is distinct from old.estado_id then
    v_evento := 'estado_alterado';
    v_descricao := 'Estado do chamado alterado';
  elsif new.tecnico_responsavel_id is distinct from old.tecnico_responsavel_id then
    v_evento := 'tecnico_alterado';
    v_descricao := 'Técnico responsável alterado';
  elsif new.prioridade_id is distinct from old.prioridade_id then
    v_evento := 'prioridade_alterada';
    v_descricao := 'Prioridade do chamado alterada';
  elsif new.categoria_problema_id is distinct from old.categoria_problema_id then
    v_evento := 'categoria_alterada';
    v_descricao := 'Categoria do problema alterada';
  elsif new.tipo_servico_id is distinct from old.tipo_servico_id then
    v_evento := 'servico_alterado';
    v_descricao := 'Tipo de serviço alterado';
  elsif new.urgencia_relatada is distinct from old.urgencia_relatada then
    v_evento := 'urgencia_alterada';
    v_descricao := 'Urgência relatada alterada';
  elsif new.preferencia_atendimento_id is distinct from old.preferencia_atendimento_id then
    v_evento := 'preferencia_alterada';
    v_descricao := 'Preferência de atendimento alterada';
  elsif new.descricao_problema is distinct from old.descricao_problema then
    v_evento := 'descricao_alterada';
    v_descricao := 'Descrição do problema alterada';
  elsif new.data_agendamento_diagnostico is distinct from old.data_agendamento_diagnostico then
    v_evento := 'agendamento_alterado';
    v_descricao := 'Agendamento de diagnóstico alterado';
  elsif new.observacoes_internas is distinct from old.observacoes_internas then
    v_evento := 'observacao_alterada';
    v_descricao := 'Observação interna alterada';
  end if;

  insert into public.chamado_historico (
    chamado_id,
    evento,
    descricao,
    dados_anteriores,
    dados_novos,
    autor_perfil_id
  ) values (
    new.id,
    v_evento,
    v_descricao,
    to_jsonb(old),
    to_jsonb(new),
    coalesce(new.triado_por_perfil_id, new.aberto_por_perfil_id)
  );

  return new;
end;
$$;

create table if not exists public.papeis_usuario (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tipos_cliente (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.preferencias_atendimento (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chamado_prioridades (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  nivel smallint not null unique,
  destacar_no_painel boolean not null default false,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chamado_prioridades_nivel_check check (nivel between 1 and 4)
);

create table if not exists public.chamado_estados (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  ordem smallint not null unique,
  eh_final boolean not null default false,
  destacar_no_painel boolean not null default false,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tipos_servico (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.categorias_problema (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.status_orcamentos (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  ordem smallint not null unique,
  eh_final boolean not null default false,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.status_ordens_servico (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nome text not null unique,
  ordem smallint not null unique,
  eh_final boolean not null default false,
  descricao text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.perfis (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users (id) on update cascade on delete set null,
  papel_id uuid not null references public.papeis_usuario (id) on update cascade on delete restrict,
  nome text not null,
  email text,
  telefone text,
  cargo text,
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  perfil_id uuid unique references public.perfis (id) on update cascade on delete set null,
  tipo_cliente_id uuid not null references public.tipos_cliente (id) on update cascade on delete restrict,
  nome_responsavel text not null,
  empresa text not null,
  contacto text not null,
  email text,
  localizacao text not null,
  observacoes text,
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chamados (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  cliente_id uuid not null references public.clientes (id) on update cascade on delete restrict,
  tipo_servico_id uuid not null references public.tipos_servico (id) on update cascade on delete restrict,
  categoria_problema_id uuid not null references public.categorias_problema (id) on update cascade on delete restrict,
  prioridade_id uuid not null references public.chamado_prioridades (id) on update cascade on delete restrict,
  estado_id uuid not null references public.chamado_estados (id) on update cascade on delete restrict,
  preferencia_atendimento_id uuid not null references public.preferencias_atendimento (id) on update cascade on delete restrict,
  abertura_canal text not null default 'formulario_publico',
  urgencia_relatada text not null,
  descricao_problema text not null,
  tecnico_responsavel_id uuid references public.perfis (id) on update cascade on delete set null,
  aberto_por_perfil_id uuid references public.perfis (id) on update cascade on delete set null,
  triado_por_perfil_id uuid references public.perfis (id) on update cascade on delete set null,
  data_agendamento_diagnostico timestamptz,
  data_conclusao timestamptz,
  observacoes_internas text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chamados_abertura_canal_check check (length(btrim(abertura_canal)) > 0),
  constraint chamados_urgencia_check check (length(btrim(urgencia_relatada)) > 0)
);

create table if not exists public.chamado_historico (
  id uuid primary key default gen_random_uuid(),
  chamado_id uuid not null references public.chamados (id) on update cascade on delete cascade,
  evento text not null,
  descricao text not null,
  dados_anteriores jsonb,
  dados_novos jsonb,
  autor_perfil_id uuid references public.perfis (id) on update cascade on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.atendimentos (
  id uuid primary key default gen_random_uuid(),
  chamado_id uuid not null unique references public.chamados (id) on update cascade on delete cascade,
  tecnico_responsavel_id uuid references public.perfis (id) on update cascade on delete set null,
  modalidade_execucao_id uuid references public.preferencias_atendimento (id) on update cascade on delete set null,
  diagnostico text not null,
  observacoes_tecnicas text,
  data_inicio timestamptz,
  data_fim timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint atendimentos_datas_check check (data_fim is null or data_inicio is null or data_fim >= data_inicio)
);

create table if not exists public.chamado_anexos (
  id uuid primary key default gen_random_uuid(),
  chamado_id uuid not null references public.chamados (id) on update cascade on delete cascade,
  atendimento_id uuid references public.atendimentos (id) on update cascade on delete set null,
  nome_arquivo text not null,
  caminho_arquivo text not null,
  mime_type text,
  tamanho_bytes bigint,
  descricao text,
  enviado_por_perfil_id uuid references public.perfis (id) on update cascade on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chamado_anexos_tamanho_check check (tamanho_bytes is null or tamanho_bytes >= 0)
);

create table if not exists public.orcamentos (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  chamado_id uuid not null unique references public.chamados (id) on update cascade on delete cascade,
  atendimento_id uuid unique references public.atendimentos (id) on update cascade on delete set null,
  status_id uuid not null references public.status_orcamentos (id) on update cascade on delete restrict,
  valor_total numeric(12, 2) not null default 0,
  moeda char(3) not null default 'AOA',
  descricao text not null,
  observacoes text,
  data_envio timestamptz,
  data_aprovacao timestamptz,
  criado_por_perfil_id uuid references public.perfis (id) on update cascade on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orcamentos_valor_total_check check (valor_total >= 0)
);

create table if not exists public.ordens_servico (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  chamado_id uuid not null unique references public.chamados (id) on update cascade on delete cascade,
  atendimento_id uuid unique references public.atendimentos (id) on update cascade on delete set null,
  orcamento_id uuid unique references public.orcamentos (id) on update cascade on delete set null,
  status_id uuid not null references public.status_ordens_servico (id) on update cascade on delete restrict,
  tecnico_responsavel_id uuid references public.perfis (id) on update cascade on delete set null,
  descricao_servico text not null,
  observacoes text,
  data_emissao timestamptz not null default now(),
  data_inicio timestamptz,
  data_conclusao timestamptz,
  criado_por_perfil_id uuid references public.perfis (id) on update cascade on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ordens_servico_datas_check check (data_conclusao is null or data_inicio is null or data_conclusao >= data_inicio)
);

create table if not exists public.relatorios (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  chamado_id uuid not null unique references public.chamados (id) on update cascade on delete cascade,
  atendimento_id uuid unique references public.atendimentos (id) on update cascade on delete set null,
  problema_identificado text not null,
  intervencao_realizada text not null,
  recomendacoes text,
  estado_final_id uuid not null references public.chamado_estados (id) on update cascade on delete restrict,
  resumo_final text,
  arquivo_path text,
  criado_por_perfil_id uuid references public.perfis (id) on update cascade on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_chamados_cliente_data on public.chamados (cliente_id, created_at desc);
create index if not exists idx_chamados_painel on public.chamados (estado_id, prioridade_id, created_at desc);
create index if not exists idx_chamados_tecnico on public.chamados (tecnico_responsavel_id);
create index if not exists idx_chamado_historico_chamado on public.chamado_historico (chamado_id, created_at desc);
create index if not exists idx_chamado_anexos_chamado on public.chamado_anexos (chamado_id, created_at desc);
create index if not exists idx_atendimentos_tecnico on public.atendimentos (tecnico_responsavel_id);
create index if not exists idx_orcamentos_status on public.orcamentos (status_id);
create index if not exists idx_ordens_servico_status on public.ordens_servico (status_id);
create index if not exists idx_relatorios_estado_final on public.relatorios (estado_final_id);

drop trigger if exists trg_documento_sequencias_updated_at on public.documento_sequencias;
create trigger trg_documento_sequencias_updated_at
before update on public.documento_sequencias
for each row
execute function public.set_updated_at();

drop trigger if exists trg_papeis_usuario_updated_at on public.papeis_usuario;
create trigger trg_papeis_usuario_updated_at
before update on public.papeis_usuario
for each row
execute function public.set_updated_at();

drop trigger if exists trg_tipos_cliente_updated_at on public.tipos_cliente;
create trigger trg_tipos_cliente_updated_at
before update on public.tipos_cliente
for each row
execute function public.set_updated_at();

drop trigger if exists trg_preferencias_atendimento_updated_at on public.preferencias_atendimento;
create trigger trg_preferencias_atendimento_updated_at
before update on public.preferencias_atendimento
for each row
execute function public.set_updated_at();

drop trigger if exists trg_chamado_prioridades_updated_at on public.chamado_prioridades;
create trigger trg_chamado_prioridades_updated_at
before update on public.chamado_prioridades
for each row
execute function public.set_updated_at();

drop trigger if exists trg_chamado_estados_updated_at on public.chamado_estados;
create trigger trg_chamado_estados_updated_at
before update on public.chamado_estados
for each row
execute function public.set_updated_at();

drop trigger if exists trg_tipos_servico_updated_at on public.tipos_servico;
create trigger trg_tipos_servico_updated_at
before update on public.tipos_servico
for each row
execute function public.set_updated_at();

drop trigger if exists trg_categorias_problema_updated_at on public.categorias_problema;
create trigger trg_categorias_problema_updated_at
before update on public.categorias_problema
for each row
execute function public.set_updated_at();

drop trigger if exists trg_status_orcamentos_updated_at on public.status_orcamentos;
create trigger trg_status_orcamentos_updated_at
before update on public.status_orcamentos
for each row
execute function public.set_updated_at();

drop trigger if exists trg_status_ordens_servico_updated_at on public.status_ordens_servico;
create trigger trg_status_ordens_servico_updated_at
before update on public.status_ordens_servico
for each row
execute function public.set_updated_at();

drop trigger if exists trg_perfis_updated_at on public.perfis;
create trigger trg_perfis_updated_at
before update on public.perfis
for each row
execute function public.set_updated_at();

drop trigger if exists trg_clientes_updated_at on public.clientes;
create trigger trg_clientes_updated_at
before update on public.clientes
for each row
execute function public.set_updated_at();

drop trigger if exists trg_chamados_updated_at on public.chamados;
create trigger trg_chamados_updated_at
before update on public.chamados
for each row
execute function public.set_updated_at();

drop trigger if exists trg_chamados_codigo on public.chamados;
create trigger trg_chamados_codigo
before insert on public.chamados
for each row
execute function public.definir_codigo_chamado();

drop trigger if exists trg_chamados_conclusao on public.chamados;
create trigger trg_chamados_conclusao
before insert or update of estado_id on public.chamados
for each row
execute function public.sincronizar_data_conclusao_chamado();

drop trigger if exists trg_chamados_historico_insert on public.chamados;
create trigger trg_chamados_historico_insert
after insert on public.chamados
for each row
execute function public.registrar_historico_chamado();

drop trigger if exists trg_chamados_historico_update on public.chamados;
create trigger trg_chamados_historico_update
after update of cliente_id, tipo_servico_id, categoria_problema_id, prioridade_id, estado_id, preferencia_atendimento_id, abertura_canal, urgencia_relatada, descricao_problema, tecnico_responsavel_id, aberto_por_perfil_id, triado_por_perfil_id, data_agendamento_diagnostico, data_conclusao, observacoes_internas on public.chamados
for each row
execute function public.registrar_historico_chamado();

drop trigger if exists trg_atendimentos_updated_at on public.atendimentos;
create trigger trg_atendimentos_updated_at
before update on public.atendimentos
for each row
execute function public.set_updated_at();

drop trigger if exists trg_chamado_anexos_updated_at on public.chamado_anexos;
create trigger trg_chamado_anexos_updated_at
before update on public.chamado_anexos
for each row
execute function public.set_updated_at();

drop trigger if exists trg_orcamentos_updated_at on public.orcamentos;
create trigger trg_orcamentos_updated_at
before update on public.orcamentos
for each row
execute function public.set_updated_at();

drop trigger if exists trg_orcamentos_codigo on public.orcamentos;
create trigger trg_orcamentos_codigo
before insert on public.orcamentos
for each row
execute function public.definir_codigo_orcamento();

drop trigger if exists trg_ordens_servico_updated_at on public.ordens_servico;
create trigger trg_ordens_servico_updated_at
before update on public.ordens_servico
for each row
execute function public.set_updated_at();

drop trigger if exists trg_ordens_servico_codigo on public.ordens_servico;
create trigger trg_ordens_servico_codigo
before insert on public.ordens_servico
for each row
execute function public.definir_codigo_ordem_servico();

drop trigger if exists trg_relatorios_updated_at on public.relatorios;
create trigger trg_relatorios_updated_at
before update on public.relatorios
for each row
execute function public.set_updated_at();

drop trigger if exists trg_relatorios_codigo on public.relatorios;
create trigger trg_relatorios_codigo
before insert on public.relatorios
for each row
execute function public.definir_codigo_relatorio();

drop trigger if exists trg_relatorios_estado_final on public.relatorios;
create trigger trg_relatorios_estado_final
before insert or update of estado_final_id on public.relatorios
for each row
execute function public.validar_estado_final_relatorio();

insert into public.papeis_usuario (codigo, nome, descricao) values
  ('cliente', 'Cliente', 'Pessoa ou empresa que abre e acompanha chamados.'),
  ('operador', 'Operador UONDO', 'Recebe, organiza e atualiza chamados.'),
  ('tecnico', 'Técnico', 'Executa diagnóstico, intervenção e recomendações.'),
  ('administrador', 'Administrador', 'Gere clientes, chamados, técnicos, estados e relatórios.')
on conflict (codigo) do nothing;

insert into public.tipos_cliente (codigo, nome, descricao) values
  ('uondo_interno', 'UONDO Interno', 'Uso interno da UONDO durante a fase piloto.'),
  ('empresa', 'Empresa', 'Empresa privada ou organização comercial.'),
  ('clinica', 'Clínica', 'Unidade de saúde ou clínica.'),
  ('escola', 'Escola', 'Instituição de ensino básico ou médio.'),
  ('centro_formacao', 'Centro de Formação', 'Centro de ensino profissional ou técnico.'),
  ('escritorio', 'Escritório', 'Escritório corporativo ou administrativo.'),
  ('loja', 'Loja', 'Loja física ou ponto comercial.'),
  ('espaco_comercial', 'Espaço Comercial', 'Espaço comercial com necessidade de suporte.'),
  ('instituicao', 'Instituição', 'Instituição pública ou privada.'),
  ('outro', 'Outro', 'Categoria genérica para casos não listados.')
on conflict (codigo) do nothing;

insert into public.preferencias_atendimento (codigo, nome, descricao) values
  ('remoto', 'Remoto', 'Atendimento à distância.'),
  ('presencial', 'Presencial', 'Atendimento no local do cliente.')
on conflict (codigo) do nothing;

insert into public.chamado_prioridades (codigo, nome, nivel, destacar_no_painel, descricao) values
  ('baixa', 'Baixa', 1, false, 'Impacto reduzido e sem urgência alta.'),
  ('media', 'Média', 2, false, 'Impacto moderado com resposta normal.'),
  ('alta', 'Alta', 3, false, 'Requer atenção prioritária.'),
  ('critica', 'Crítica', 4, true, 'Interrompe operação ou exige resposta imediata.')
on conflict (codigo) do nothing;

insert into public.chamado_estados (codigo, nome, ordem, eh_final, destacar_no_painel, descricao) values
  ('recebido', 'Recebido', 1, false, false, 'Chamado recebido pelo sistema.'),
  ('em_triagem', 'Em triagem', 2, false, true, 'Chamado em análise inicial.'),
  ('diagnostico_agendado', 'Diagnóstico agendado', 3, false, true, 'Diagnóstico já foi marcado.'),
  ('em_diagnostico', 'Em diagnóstico', 4, false, true, 'Diagnóstico em andamento.'),
  ('aguardando_aprovacao', 'Aguardando aprovação', 5, false, true, 'Aguardando decisão do cliente ou da gestão.'),
  ('em_execucao', 'Em execução', 6, false, true, 'Intervenção ou serviço em execução.'),
  ('concluido', 'Concluído', 7, true, false, 'Chamado finalizado com sucesso.'),
  ('cancelado', 'Cancelado', 8, true, false, 'Chamado cancelado sem continuidade.')
on conflict (codigo) do nothing;

insert into public.tipos_servico (codigo, nome, descricao) values
  ('uondo_scan', 'UONDO Scan', 'Serviço de análise, levantamento ou verificação técnica.'),
  ('uondo_fix', 'UONDO Fix', 'Serviço de reparação e correção técnica.'),
  ('uondo_network', 'UONDO Network', 'Serviço ligado a rede, internet e conectividade.'),
  ('uondo_secure', 'UONDO Secure', 'Serviço focado em segurança e proteção.'),
  ('uondo_care', 'UONDO Care', 'Serviço de acompanhamento e suporte contínuo.')
on conflict (codigo) do nothing;

insert into public.categorias_problema (codigo, nome, descricao) values
  ('hardware', 'Hardware', 'Falhas em equipamento físico.'),
  ('software', 'Software', 'Problemas em aplicações ou sistemas.'),
  ('rede_internet', 'Rede e Internet', 'Falhas de conexão, rede local ou acesso externo.'),
  ('seguranca', 'Segurança', 'Incidentes, acessos indevidos ou proteção.'),
  ('impressora', 'Impressora', 'Problemas em impressão ou periféricos.'),
  ('email', 'Email', 'Falhas em contas, envio ou receção de email.'),
  ('acesso_conta', 'Acesso à conta', 'Problemas de login, senha ou permissões.'),
  ('energia', 'Energia', 'Falhas ligadas a energia ou alimentação.'),
  ('outro', 'Outro', 'Categoria genérica para outros cenários.')
on conflict (codigo) do nothing;

insert into public.status_orcamentos (codigo, nome, ordem, eh_final, descricao) values
  ('rascunho', 'Rascunho', 1, false, 'Orçamento ainda em preparação.'),
  ('enviado', 'Enviado', 2, false, 'Orçamento já foi encaminhado.'),
  ('aprovado', 'Aprovado', 3, true, 'Orçamento aprovado.'),
  ('rejeitado', 'Rejeitado', 4, true, 'Orçamento rejeitado.'),
  ('cancelado', 'Cancelado', 5, true, 'Orçamento cancelado.'),
  ('expirado', 'Expirado', 6, true, 'Prazo de validade do orçamento expirou.')
on conflict (codigo) do nothing;

insert into public.status_ordens_servico (codigo, nome, ordem, eh_final, descricao) values
  ('aberta', 'Aberta', 1, false, 'Ordem de serviço criada.'),
  ('agendada', 'Agendada', 2, false, 'Execução agendada.'),
  ('em_execucao', 'Em execução', 3, false, 'Serviço em execução.'),
  ('pausada', 'Pausada', 4, false, 'Serviço temporariamente suspenso.'),
  ('concluida', 'Concluída', 5, true, 'Serviço concluído.'),
  ('cancelada', 'Cancelada', 6, true, 'Ordem de serviço cancelada.')
on conflict (codigo) do nothing;
