-- VidhiSanhita backend — storage quotas.
-- The host project is on the free tier (500 MB shared with other apps), so user
-- sync data is capped per user AND globally to keep the database healthy.
--   • ≤ 200 documents per user, each ≤ 512 KB, ≤ 8 MB total per user
--   • study state ≤ 1 MB per user
--   • all VidhiSanhita user data together ≤ 150 MB (writes refused beyond that)

alter table public.vidhi_user_documents drop constraint if exists vidhi_user_documents_doc_check;
alter table public.vidhi_user_documents add constraint vidhi_user_documents_doc_check
  check (pg_column_size(doc) <= 524288);

alter table public.vidhi_user_state drop constraint if exists vidhi_user_state_payload_check;
alter table public.vidhi_user_state add constraint vidhi_user_state_payload_check
  check (pg_column_size(payload) <= 1048576);

create or replace function public.vidhi_global_quota_ok()
returns boolean
language sql
stable
set search_path = ''
as $$
  select pg_total_relation_size('public.vidhi_user_documents')
       + pg_total_relation_size('public.vidhi_user_state')
       + pg_total_relation_size('public.vidhi_feedback') < 150 * 1024 * 1024;
$$;
revoke all on function public.vidhi_global_quota_ok() from public, anon, authenticated;

create or replace function public.vidhi_limit_user_documents()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  doc_count integer;
  used_bytes bigint;
begin
  if not public.vidhi_global_quota_ok() then
    raise exception 'VidhiSanhita cloud storage is full — your drafts remain safe on this device';
  end if;
  select count(*), coalesce(sum(pg_column_size(doc)), 0)
    into doc_count, used_bytes
    from public.vidhi_user_documents
   where user_id = new.user_id
     and (tg_op = 'INSERT' or id <> new.id);
  if tg_op = 'INSERT' and doc_count >= 200 then
    raise exception 'Document limit reached (200 per account)';
  end if;
  if used_bytes + pg_column_size(new.doc) > 8 * 1024 * 1024 then
    raise exception 'Cloud storage quota reached (8 MB per account)';
  end if;
  return new;
end;
$$;
revoke all on function public.vidhi_limit_user_documents() from public, anon, authenticated;

drop trigger if exists vidhi_limit_docs on public.vidhi_user_documents;
create trigger vidhi_limit_docs before insert or update of doc on public.vidhi_user_documents
  for each row execute function public.vidhi_limit_user_documents();

create or replace function public.vidhi_limit_user_state()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.vidhi_global_quota_ok() then
    raise exception 'VidhiSanhita cloud storage is full — your data remains safe on this device';
  end if;
  return new;
end;
$$;
revoke all on function public.vidhi_limit_user_state() from public, anon, authenticated;

drop trigger if exists vidhi_limit_state on public.vidhi_user_state;
create trigger vidhi_limit_state before insert or update of payload on public.vidhi_user_state
  for each row execute function public.vidhi_limit_user_state();

create or replace function public.vidhi_limit_feedback()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.vidhi_global_quota_ok() then
    raise exception 'Feedback storage is full';
  end if;
  if (select count(*) from public.vidhi_feedback
      where user_id = new.user_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'Feedback limit reached, try again tomorrow';
  end if;
  return new;
end;
$$;
revoke all on function public.vidhi_limit_feedback() from public, anon, authenticated;
revoke all on function public.vidhi_touch_updated_at() from public, anon, authenticated;
