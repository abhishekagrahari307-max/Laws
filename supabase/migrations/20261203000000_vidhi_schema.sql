-- ════════════════════════════════════════════════════════════════════════════
-- VidhiSanhita backend — schema v1
-- Every object is prefixed `vidhi_` and lives alongside (never touching) any
-- existing tables in the host project.
--   • 16 public, read-only reference tables (mirrors of the app datasets)
--   • vidhi_search_index + vidhi_search() full-text search (English + Hindi)
--   • per-user cloud sync tables protected by RLS (auth.uid() = user_id)
-- ════════════════════════════════════════════════════════════════════════════

-- ── Shared helpers ──────────────────────────────────────────────────────────
create or replace function public.vidhi_touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ── Reference tables (identical shape) ──────────────────────────────────────
do $$
declare
  t text;
  ref_tables text[] := array[
    'vidhi_statutes', 'vidhi_provisions', 'vidhi_states', 'vidhi_high_courts',
    'vidhi_court_forums', 'vidhi_court_terms', 'vidhi_departments',
    'vidhi_rights_modules', 'vidhi_rights_cards', 'vidhi_portals',
    'vidhi_law_refs', 'vidhi_draft_courts', 'vidhi_draft_templates',
    'vidhi_clauses', 'vidhi_registration_info', 'vidhi_sources'
  ];
begin
  foreach t in array ref_tables loop
    execute format($f$
      create table if not exists public.%1$I (
        id         text primary key check (char_length(id) between 1 and 160),
        title_en   text not null,
        title_hi   text,
        category   text,
        url        text check (url is null or url ~ '^https://'),
        sort       integer not null default 0,
        data       jsonb not null default '{}'::jsonb,
        updated_at timestamptz not null default now()
      )$f$, t);
    execute format('create index if not exists %I on public.%I (category, sort)', t || '_category_idx', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "vidhi public read" on public.%I', t);
    execute format('create policy "vidhi public read" on public.%I for select to anon, authenticated using (true)', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('drop trigger if exists vidhi_touch on public.%I', t);
    execute format('create trigger vidhi_touch before update on public.%I for each row execute function public.vidhi_touch_updated_at()', t);
  end loop;
end
$$;

-- ── Dataset metadata ────────────────────────────────────────────────────────
create table if not exists public.vidhi_meta (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.vidhi_meta enable row level security;
drop policy if exists "vidhi public read" on public.vidhi_meta;
create policy "vidhi public read" on public.vidhi_meta for select to anon, authenticated using (true);
revoke all on public.vidhi_meta from anon, authenticated;
grant select on public.vidhi_meta to anon, authenticated;

-- ── Full-text search index ──────────────────────────────────────────────────
-- 'simple' config: no stemming, works for both English and Devanagari tokens.
create table if not exists public.vidhi_search_index (
  kind     text not null,
  ref_id   text not null,
  title_en text not null,
  title_hi text,
  body     text not null default '',
  route    text,
  url      text,
  tsv      tsvector generated always as (
             setweight(to_tsvector('simple', coalesce(title_en, '') || ' ' || coalesce(title_hi, '')), 'A') ||
             setweight(to_tsvector('simple', left(coalesce(body, ''), 200000)), 'B')
           ) stored,
  primary key (kind, ref_id)
);
create index if not exists vidhi_search_index_tsv_idx on public.vidhi_search_index using gin (tsv);
alter table public.vidhi_search_index enable row level security;
drop policy if exists "vidhi public read" on public.vidhi_search_index;
create policy "vidhi public read" on public.vidhi_search_index for select to anon, authenticated using (true);
revoke all on public.vidhi_search_index from anon, authenticated;
grant select on public.vidhi_search_index to anon, authenticated;

-- All string leaves of a jsonb document, space separated.
create or replace function public.vidhi_json_text(doc jsonb)
returns text
language sql
immutable
set search_path = ''
as $$
  select coalesce(string_agg(v #>> '{}', ' '), '')
  from jsonb_path_query(doc, 'strict $.** ? (@.type() == "string")') as v;
$$;

-- Rebuild the search index from the reference tables (service role only).
create or replace function public.vidhi_rebuild_search_index()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  n integer;
begin
  delete from public.vidhi_search_index where true;

  insert into public.vidhi_search_index (kind, ref_id, title_en, title_hi, body, route, url)
  select 'statute', id, title_en, title_hi, public.vidhi_json_text(data), '#/reader/' || id, url from public.vidhi_statutes
  union all
  select 'provision', id, title_en, title_hi, public.vidhi_json_text(data),
         '#/reader/' || category || '/' || id, url from public.vidhi_provisions
  union all
  select 'state', id, title_en, title_hi, public.vidhi_json_text(data), '#/citizen-gov-hub', url from public.vidhi_states
  union all
  select 'high_court', id, title_en, title_hi, public.vidhi_json_text(data), '#/judiciary', url from public.vidhi_high_courts
  union all
  select 'court_forum', id, title_en, title_hi, public.vidhi_json_text(data), '#/judiciary', url from public.vidhi_court_forums
  union all
  select 'court_term', id, title_en, title_hi, public.vidhi_json_text(data), '#/judiciary', url from public.vidhi_court_terms
  union all
  select 'department', id, title_en, title_hi, public.vidhi_json_text(data), '#/citizen-gov-hub', url from public.vidhi_departments
  union all
  select 'rights_card', id, title_en, title_hi, public.vidhi_json_text(data), '#/citizen-gov-hub', url from public.vidhi_rights_cards
  union all
  select 'portal', id, title_en, title_hi, public.vidhi_json_text(data), '#/citizen-gov-hub', url from public.vidhi_portals
  union all
  select 'law_ref', id, title_en, title_hi, public.vidhi_json_text(data), '#/draft-studio', url from public.vidhi_law_refs
  union all
  select 'draft_template', id, title_en, title_hi,
         public.vidhi_json_text(data - 'bodyEn' - 'bodyHi') , '#/draft-studio', url from public.vidhi_draft_templates
  union all
  select 'clause', id, title_en, title_hi, public.vidhi_json_text(data), '#/draft-studio', url from public.vidhi_clauses;

  get diagnostics n = row_count;
  insert into public.vidhi_meta (key, value) values ('search_index', jsonb_build_object('rows', n, 'rebuilt_at', now()))
  on conflict (key) do update set value = excluded.value, updated_at = now();
  return n;
end;
$$;

-- Public search RPC.  websearch syntax ("quoted phrase", OR, -exclude) + prefix fallback.
create or replace function public.vidhi_search(q text, kinds text[] default null, max_results integer default 20)
returns table (kind text, ref_id text, title_en text, title_hi text, snippet text, route text, url text, rank real)
language plpgsql
stable
set search_path = ''
as $$
declare
  query tsquery;
  clean text := left(btrim(coalesce(q, '')), 200);
  lim integer := least(greatest(coalesce(max_results, 20), 1), 50);
begin
  if char_length(clean) < 2 then
    return;
  end if;
  query := websearch_to_tsquery('simple', clean);
  -- Prefix matching on the last token so "anticip" finds "anticipatory".
  begin
    query := query || to_tsquery('simple',
      array_to_string(array(select regexp_replace(w, '[^[:alnum:]\u0900-\u097F]', '', 'g') || ':*'
                            from unnest(regexp_split_to_array(clean, '\s+')) as w
                            where regexp_replace(w, '[^[:alnum:]\u0900-\u097F]', '', 'g') <> ''), ' & '));
  exception when others then
    null;
  end;
  return query
    select s.kind, s.ref_id, s.title_en, s.title_hi,
           ts_headline('simple', left(s.body, 4000), query, 'MaxWords=28, MinWords=10, MaxFragments=1') as snippet,
           s.route, s.url, ts_rank(s.tsv, query) as rank
    from public.vidhi_search_index s
    where s.tsv @@ query
      and (kinds is null or s.kind = any (kinds))
    order by rank desc, s.title_en
    limit lim;
end;
$$;
revoke all on function public.vidhi_search(text, text[], integer) from public;
grant execute on function public.vidhi_search(text, text[], integer) to anon, authenticated;

-- Seed / refresh every reference table from a vidhi-seed/1 JSON payload (service role only).
create or replace function public.vidhi_seed_from_json(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  t text;
  rows_in jsonb;
  counts jsonb := '{}'::jsonb;
  allowed text[] := array[
    'vidhi_statutes', 'vidhi_provisions', 'vidhi_states', 'vidhi_high_courts',
    'vidhi_court_forums', 'vidhi_court_terms', 'vidhi_departments',
    'vidhi_rights_modules', 'vidhi_rights_cards', 'vidhi_portals',
    'vidhi_law_refs', 'vidhi_draft_courts', 'vidhi_draft_templates',
    'vidhi_clauses', 'vidhi_registration_info', 'vidhi_sources'
  ];
  n integer;
begin
  if payload ->> 'schema' is distinct from 'vidhi-seed/1' then
    raise exception 'Unsupported seed schema %', payload ->> 'schema';
  end if;
  foreach t in array allowed loop
    rows_in := payload -> 'tables' -> t;
    if rows_in is null or jsonb_typeof(rows_in) <> 'array' then
      continue;
    end if;
    execute format($f$
      insert into public.%1$I (id, title_en, title_hi, category, url, sort, data)
      select r ->> 'id', r ->> 'title_en', r ->> 'title_hi', r ->> 'category', r ->> 'url',
             coalesce((r ->> 'sort')::int, 0), coalesce(r -> 'data', '{}'::jsonb)
      from jsonb_array_elements($1) as r
      on conflict (id) do update set
        title_en = excluded.title_en, title_hi = excluded.title_hi, category = excluded.category,
        url = excluded.url, sort = excluded.sort, data = excluded.data
      where (public.%1$I.title_en, public.%1$I.title_hi, public.%1$I.category, public.%1$I.url, public.%1$I.sort, public.%1$I.data)
            is distinct from (excluded.title_en, excluded.title_hi, excluded.category, excluded.url, excluded.sort, excluded.data)$f$, t)
      using rows_in;
    -- Remove rows that no longer exist in the dataset.
    execute format('delete from public.%I where id not in (select r ->> ''id'' from jsonb_array_elements($1) as r)', t)
      using rows_in;
    execute format('select count(*) from public.%I', t) into n;
    counts := counts || jsonb_build_object(t, n);
  end loop;
  counts := counts || jsonb_build_object('search_index', public.vidhi_rebuild_search_index());
  insert into public.vidhi_meta (key, value) values ('dataset', jsonb_build_object('counts', counts, 'seeded_at', now()))
  on conflict (key) do update set value = excluded.value, updated_at = now();
  return counts;
end;
$$;
revoke all on function public.vidhi_seed_from_json(jsonb) from public, anon, authenticated;
revoke all on function public.vidhi_rebuild_search_index() from public, anon, authenticated;
revoke all on function public.vidhi_json_text(jsonb) from public, anon, authenticated;

-- ── Per-user cloud sync (RLS: each user sees only their own rows) ───────────
create table if not exists public.vidhi_profiles (
  user_id        uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  display_name   text check (display_name is null or char_length(display_name) <= 80),
  preferred_lang text not null default 'bilingual' check (preferred_lang in ('en', 'hi', 'bilingual')),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.vidhi_user_documents (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null default auth.uid() references auth.users (id) on delete cascade,
  local_id          text not null check (char_length(local_id) between 1 and 120),
  title             text not null default '' check (char_length(title) <= 300),
  template_id       text check (template_id is null or char_length(template_id) <= 120),
  status            text not null default 'draft' check (status in ('draft', 'final')),
  doc               jsonb not null check (pg_column_size(doc) <= 1500000),
  deleted           boolean not null default false,
  client_updated_at timestamptz not null,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  unique (user_id, local_id)
);
create index if not exists vidhi_user_documents_user_idx on public.vidhi_user_documents (user_id, client_updated_at desc);

create table if not exists public.vidhi_user_state (
  user_id           uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  payload           jsonb not null check (pg_column_size(payload) <= 2000000),
  client_updated_at timestamptz not null,
  updated_at        timestamptz not null default now()
);

create table if not exists public.vidhi_feedback (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  page       text check (page is null or char_length(page) <= 200),
  message    text not null check (char_length(message) between 3 and 2000),
  created_at timestamptz not null default now()
);

-- Cap documents per user (free-tier friendly, blocks abuse).
create or replace function public.vidhi_limit_user_documents()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (select count(*) from public.vidhi_user_documents where user_id = new.user_id) >= 500 then
    raise exception 'Document limit reached (500 per account)';
  end if;
  return new;
end;
$$;
drop trigger if exists vidhi_limit_docs on public.vidhi_user_documents;
create trigger vidhi_limit_docs before insert on public.vidhi_user_documents
  for each row execute function public.vidhi_limit_user_documents();

-- Rate-limit feedback to 20 messages per user per day.
create or replace function public.vidhi_limit_feedback()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (select count(*) from public.vidhi_feedback
      where user_id = new.user_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'Feedback limit reached, try again tomorrow';
  end if;
  return new;
end;
$$;
drop trigger if exists vidhi_limit_feedback on public.vidhi_feedback;
create trigger vidhi_limit_feedback before insert on public.vidhi_feedback
  for each row execute function public.vidhi_limit_feedback();

do $$
declare
  t text;
begin
  foreach t in array array['vidhi_profiles', 'vidhi_user_documents', 'vidhi_user_state'] loop
    execute format('drop trigger if exists vidhi_touch on public.%I', t);
    execute format('create trigger vidhi_touch before update on public.%I for each row execute function public.vidhi_touch_updated_at()', t);
  end loop;

  foreach t in array array['vidhi_profiles', 'vidhi_user_documents', 'vidhi_user_state', 'vidhi_feedback'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('drop policy if exists "vidhi own select" on public.%I', t);
    execute format('drop policy if exists "vidhi own insert" on public.%I', t);
    execute format('drop policy if exists "vidhi own update" on public.%I', t);
    execute format('drop policy if exists "vidhi own delete" on public.%I', t);
    execute format('create policy "vidhi own select" on public.%I for select to authenticated using ((select auth.uid()) = user_id)', t);
    execute format('create policy "vidhi own insert" on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', t);
  end loop;

  foreach t in array array['vidhi_profiles', 'vidhi_user_documents', 'vidhi_user_state'] loop
    execute format('create policy "vidhi own update" on public.%I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
    execute format('create policy "vidhi own delete" on public.%I for delete to authenticated using ((select auth.uid()) = user_id)', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
  -- Feedback is write-once: users can read and add, never edit / delete.
  grant select, insert on public.vidhi_feedback to authenticated;
end
$$;

comment on table public.vidhi_user_documents is 'VidhiSanhita: drafts synced from the VidhiDraft studio (owner-only via RLS).';
comment on table public.vidhi_user_state is 'VidhiSanhita: bookmarks, notes, study progress & recent searches (owner-only via RLS).';
comment on function public.vidhi_search(text, text[], integer) is 'VidhiSanhita full-text search across statutes, provisions, courts, states, departments, rights, portals, law refs, templates & clauses.';
