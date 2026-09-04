-- Supabase Storage local: bucket para anexos de chamados
-- Para supabase local (supabase start) ou remoto. Idempotente.

insert into storage.buckets (id, name, public)
values ('chamado-anexos', 'chamado-anexos', false)
on conflict (id) do nothing;

-- Políticas: apenas service_role pode escrever/ler (API usa SECRET_KEY). Anon sem acesso.
-- Para teste local, permite service_role full.
create policy "service_role all" on storage.objects for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

-- Opcional: permitir anon ler se quiser link público (mantém privado por padrão)
-- Descomente se quiser public read:
-- create policy "anon read" on storage.objects for select using (bucket_id = 'chamado-anexos');
