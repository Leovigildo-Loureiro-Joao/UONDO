-- DropForeignKey
ALTER TABLE "seccoes" DROP CONSTRAINT "seccoes_chamado_id_fkey";

-- UONDO Desk - esquema base do MVP para Supabase/Postgres
-- O desenho cobre clientes, chamados, histórico, anexos, atendimento,
-- orçamento, ordem de serviço, relatório e catálogos de apoio.

create extension if not exists pgcrypto;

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