-- ════════════════════════════════════════════════════════════════════════════
-- Commerce Helper — Phase 1 DB Schema (CA & Commerce Learning Platform)
-- Prefix: `ch_` — lives alongside (never touching) the VidhiSanhita `vidhi_*`
-- tables in the host project. Extensible for CA / CS / CMA / B.Com / M.Com.
--
-- Content-Version-Control principle: every content row carries scheme_version,
-- exam_attempt, finance_act, assessment_year, amendments, publication_date,
-- last_updated, official_source and verification_status. Old & new syllabus
-- versions are preserved as separate rows — NEVER mixed.
--
-- Layers:
--   1. Auth helpers + enums
--   2. Learner & subscription layer
--   3. Course catalogue (extensible: CA/CS/CMA/B.Com/M.Com)
--   4. Study content & question bank
--   5. Practice: mock tests & attempts
--   6. Knowledge base: law_library / tax_library / ca_tools
--   7. Automation engine (ingestion, draft queue, content versions)
--   8. Admin & announcements
--   9. RLS policies (owner/auth bound; reference tables read-public)
--   10. Full-text search indexes
-- ════════════════════════════════════════════════════════════════════════════

-- ── 1. Auth helpers + enums ────────────────────────────────────────────────
create or replace function public.ch_touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end;
$$;

create type public.ch_course_level         as enum ('foundation','intermediate','final','cs','cma','bcom','mcom','other');
create type public.ch_content_type        as enum ('study_material','notes','rtp','mtp','pyq','mcq','practice','mock_test','answer_key','syllabus','law','tax','tool_config','other');
create type public.ch_question_type       as enum ('mcq','theory','practical','case_study','descriptive','numerical');
create type public.ch_source_type         as enum ('icai_bos','icai_official','rta','other_official','generated','user_contributed');
create type public.ch_verification_status as enum ('unverified','pending_review','verified','rejected','superseded');
create type public.ch_attempt_status      as enum ('not_started','in_progress','submitted','graded','reviewed');
create type public.ch_admin_role          as enum ('super_admin','content_editor','reviewer','student','instructor');

-- ── 2. Learner & subscription ───────────────────────────────────────────────
create table public.ch_students (
  id            uuid primary key default gen_random_uuid(),
  auth_uid      uuid not null unique references auth.users(id) on delete cascade,
  full_name     text not null,
  email         text not null,
  phone         text,
  level         ch_course_level not null default 'foundation',
  group_name    text,                 -- G1 / G2
  exam_attempt  text,                 -- 'Nov 2026'
  enrolled_at   timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  created_at    timestamptz not null default now()
);
create trigger ch_students_touch before update on public.ch_students
  for each row execute function public.ch_touch_updated_at();

create table public.ch_subscriptions (
  id            uuid primary key default gen_random_uuid(),
  student_id    uuid not null references public.ch_students(id) on delete cascade,
  plan_code     text not null,        -- free / pro / elite
  status        text not null default 'active',
  started_at    timestamptz not null default now(),
  expires_at    timestamptz,
  updated_at    timestamptz not null default now()
);
create trigger ch_subs_touch before update on public.ch_subscriptions
  for each row execute function public.ch_touch_updated_at();

create table public.ch_admin_roles (
  id            uuid primary key default gen_random_uuid(),
  auth_uid      uuid not null unique references auth.users(id) on delete cascade,
  role          ch_admin_role not null,
  scope_courses text[] not null default '{}',  -- empty = all courses
  created_at    timestamptz not null default now()
);

-- ── 3. Course catalogue (extensible) ────────────────────────────────────────
create table public.ch_courses (
  id            uuid primary key default gen_random_uuid(),
  code          text not null unique,            -- CA_FOUNDATION, CS_FINAL, CMA_INTER, BCOM_SEM1 ...
  name          text not null,
  level         ch_course_level not null,
  is_live       boolean not null default false,
  short_desc    text,
  scheme_version text not null default '2023',  -- content version control
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now()
);

create table public.ch_subjects (
  id            uuid primary key default gen_random_uuid(),
  course_id     uuid not null references public.ch_courses(id) on delete cascade,
  code          text not null,                   -- TAX, FR, LAW, ACC ...
  name          text not null,
  group_name    text,                            -- Group 1 / 2
  sort_order    integer not null default 0,
  unique (course_id, code)
);

create table public.ch_chapters (
  id            uuid primary key default gen_random_uuid(),
  subject_id    uuid not null references public.ch_subjects(id) on delete cascade,
  no            integer not null,
  title         text not null,
  sort_order    integer not null default 0,
  unique (subject_id, no)
);

create table public.ch_topics (
  id            uuid primary key default gen_random_uuid(),
  chapter_id    uuid not null references public.ch_chapters(id) on delete cascade,
  title         text not null,
  sort_order    integer not null default 0
);

-- ── 4. Study content & question bank ────────────────────────────────────────
-- Content-version-controlled reference table for all learning artifacts.
create table public.ch_study_materials (
  id            uuid primary key default gen_random_uuid(),
  course_id     uuid references public.ch_courses(id) on delete cascade,
  subject_id    uuid references public.ch_subjects(id) on delete cascade,
  chapter_id    uuid references public.ch_chapters(id) on delete cascade,
  content_type  ch_content_type not null,
  title         text not null,
  scheme_version text not null default '2023',
  exam_attempt  text,
  applicable_finance_act text,
  assessment_year text,
  amendments    text,
  publication_date date,
  last_updated  timestamptz not null default now(),
  official_source_url text,       -- LINK to official PDF (never re-hosted)
  source_type   ch_source_type not null default 'icai_official',
  verification_status ch_verification_status not null default 'unverified',
  verified_by   uuid references public.ch_admin_roles(id),
  metadata      jsonb not null default '{}',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger ch_sm_touch before update on public.ch_study_materials
  for each row execute function public.ch_touch_updated_at();
create index on public.ch_study_materials (course_id, subject_id, content_type);
create index on public.ch_study_materials (verification_status);

-- Question bank: every question linked to source + content version.
create table public.ch_question_sources (
  id            uuid primary key default gen_random_uuid(),
  source_type   ch_source_type not null,
  official_url  text,
  label         text not null,
  created_at    timestamptz not null default now()
);

create table public.ch_questions (
  id            uuid primary key default gen_random_uuid(),
  subject_id    uuid references public.ch_subjects(id) on delete cascade,
  chapter_id    uuid references public.ch_chapters(id) on delete cascade,
  course_id     uuid references public.ch_courses(id) on delete cascade,
  source_id     uuid references public.ch_question_sources(id),
  q_type        ch_question_type not null,
  statement     text not null,
  marks         integer not null default 1,
  difficulty    text not null default 'medium',
  scheme_version text not null default '2023',
  exam_attempt  text,
  applicable_finance_act text,
  assessment_year text,
  amendments    text,
  study_material_edition text,
  verification_status ch_verification_status not null default 'unverified',
  tags          text[] not null default '{}',
  metadata      jsonb not null default '{}',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger ch_q_touch before update on public.ch_questions
  for each row execute function public.ch_touch_updated_at();
create index on public.ch_questions (subject_id, q_type);
create index on public.ch_questions using gin (tags gin_trgm_ops);
create index on public.ch_questions (verification_status);

create table public.ch_question_options (
  id            uuid primary key default gen_random_uuid(),
  question_id   uuid not null references public.ch_questions(id) on delete cascade,
  option_key    text not null,          -- A / B / C / D
  option_text   text not null,
  is_correct    boolean not null default false,
  sort_order    integer not null default 0
);

create table public.ch_answers (
  id            uuid primary key default gen_random_uuid(),
  question_id   uuid not null references public.ch_questions(id) on delete cascade,
  answer_text   text not null,
  explanation   text,
  answer_mode   text not null default 'human',  -- 'human' | 'ai_assisted'
  verified_by   uuid references public.ch_admin_roles(id),
  verification_status ch_verification_status not null default 'unverified',
  created_at    timestamptz not null default now()
);
-- AI-assisted answers are NEVER shown as ICAI's official evaluation.
-- answer_mode + verification_status make this explicit at every read.

-- ── 5. Practice: mock tests & attempts ───────────────────────────────────────
create table public.ch_mock_tests (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  course_id     uuid references public.ch_courses(id) on delete cascade,
  duration_min  integer not null default 60,
  total_marks   integer not null default 100,
  question_ids  uuid[] not null default '{}',
  scheme_version text not null default '2023',
  exam_attempt  text,
  verification_status ch_verification_status not null default 'unverified',
  created_by    uuid references public.ch_admin_roles(id),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger ch_mt_touch before update on public.ch_mock_tests
  for each row execute function public.ch_touch_updated_at();

create table public.ch_test_attempts (
  id            uuid primary key default gen_random_uuid(),
  student_id    uuid not null references public.ch_students(id) on delete cascade,
  mock_test_id  uuid references public.ch_mock_tests(id) on delete cascade,
  status        ch_attempt_status not null default 'in_progress',
  started_at    timestamptz not null default now(),
  submitted_at  timestamptz,
  total_score   integer,
  max_score      integer,
  percentile    numeric(5,2),
  weak_chapters text[] not null default '{}',
  ai_review     boolean not null default false,
  ai_review_note text
);

create table public.ch_test_responses (
  id            uuid primary key default gen_random_uuid(),
  attempt_id    uuid not null references public.ch_test_attempts(id) on delete cascade,
  question_id   uuid not null references public.ch_questions(id) on delete cascade,
  selected_keys text[],
  response_text text,
  is_correct    boolean,
  marks_obtained integer
);

-- ── 6. Knowledge base ───────────────────────────────────────────────────────
-- Law library — section-level, linked to official sources (never re-hosted PDFs).
create table public.ch_law_library (
  id            uuid primary key default gen_random_uuid(),
  act_name      text not null,            -- Companies Act 2013 ...
  act_year      integer,
  scheme_version text not null default '2023',
  section_no    text,
  section_title text,
  bare_act_text text,
  explanation   text,
  case_laws     jsonb not null default '[]',
  source_url    text,
  verification_status ch_verification_status not null default 'unverified',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger ch_law_touch before update on public.ch_law_library
  for each row execute function public.ch_touch_updated_at();
create index on public.ch_law_library (act_name);
create index on public.ch_law_library using gin (to_tsvector('english', bare_act_text || ' ' || explanation));

-- Tax library — Finance-act-aware provisions.
create table public.ch_tax_library (
  id            uuid primary key default gen_random_uuid(),
  act_name      text not null,            -- Income Tax Act 1961 / CGST Act 2017
  chapter       text,
  section_no    text,
  provision_title text,
  provision_text text,
  applicable_finance_act text,
  assessment_year text,
  amendments    text,
  scheme_version text not null default '2023',
  source_url    text,
  verification_status ch_verification_status not null default 'unverified',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger ch_tax_touch before update on public.ch_tax_library
  for each row execute function public.ch_touch_updated_at();
create index on public.ch_tax_library (act_name);

-- CA tool configs (calculator defaults, editable by admins without code changes).
create table public.ch_tool_configs (
  id            uuid primary key default gen_random_uuid(),
  tool_key      text not null unique,      -- 'gst','income-tax','tds' ...
  tool_name     text not null,
  group_name    text not null default 'General',
  default_params jsonb not null default '{}',
  sort_order    integer not null default 0,
  enabled       boolean not null default true
);

-- ── 7. Automation engine ─────────────────────────────────────────────────────
-- Source monitor: tracks ICAI sources for new content.
create table public.ch_source_monitor (
  id            uuid primary key default gen_random_uuid(),
  source_type   ch_source_type not null,
  source_url    text not null,
  label         text not null,
  last_checked  timestamptz,
  last_found    integer not null default 0,
  check_schedule text not null default 'daily',
  enabled       boolean not null default true
);

-- Ingestion log: every document the pipeline processed.
create table public.ch_ingestion_logs (
  id            uuid primary key default gen_random_uuid(),
  source_url    text not null,
  file_name     text,
  course_id     uuid references public.ch_courses(id) on delete set null,
  content_type  ch_content_type,
  status        text not null default 'queued',   -- queued/extracting/classified/verified/failed
  questions_extracted integer not null default 0,
  confidence    numeric(4,3),
  error_message text,
  created_at    timestamptz not null default now()
);

-- Content versions: full history of a piece of content across syllabus changes.
create table public.ch_content_versions (
  id            uuid primary key default gen_random_uuid(),
  target_table  text not null,            -- ch_study_materials / ch_questions ...
  target_id     uuid not null,
  version_label text not null,            -- '2023-nov26','2023-may27'
  scheme_version text not null,
  exam_attempt  text,
  applicable_finance_act text,
  assessment_year text,
  snapshot      jsonb not null default '{}',
  superseded_by uuid,
  created_at    timestamptz not null default now()
);

-- Draft verification queue — admin approval gate (NO 100% auto-publish).
create table public.ch_draft_queue (
  id            uuid primary key default gen_random_uuid(),
  ingestion_id  uuid references public.ch_ingestion_logs(id) on delete cascade,
  content_type  ch_content_type not null,
  draft_title   text not null,
  payload       jsonb not null,
  confidence    numeric(4,3) not null,
  status        text not null default 'pending',   -- pending/approved/rejected
  reviewed_by   uuid references public.ch_admin_roles(id),
  review_note   text,
  created_at    timestamptz not null default now(),
  decided_at    timestamptz
);
create index on public.ch_draft_queue (status);

-- ── 8. Student state: bookmarks, notes, revision, notifications ─────────────
create table public.ch_bookmarks (
  id            uuid primary key default gen_random_uuid(),
  student_id    uuid not null references public.ch_students(id) on delete cascade,
  target_type   text not null,            -- question / chapter / material
  target_id     uuid not null,
  note          text,
  created_at    timestamptz not null default now(),
  unique (student_id, target_type, target_id)
);

create table public.ch_student_notes (
  id            uuid primary key default gen_random_uuid(),
  student_id    uuid not null references public.ch_students(id) on delete cascade,
  target_type   text,
  target_id     uuid,
  content       text not null,
  created_at    timestamptz not null default now()
);

create table public.ch_revision_plans (
  id            uuid primary key default gen_random_uuid(),
  student_id    uuid not null references public.ch_students(id) on delete cascade,
  task_title    text not null,
  target_chapter_id uuid references public.ch_chapters(id) on delete set null,
  due_in_days   integer not null default 3,
  done          boolean not null default false,
  created_at    timestamptz not null default now()
);

create table public.ch_notifications (
  id            uuid primary key default gen_random_uuid(),
  student_id    uuid references public.ch_students(id) on delete cascade,
  kind          text not null,            -- exam / rtp / mtp / amendment / system
  title         text not null,
  body          text,
  link_url      text,
  read_at       timestamptz,
  created_at    timestamptz not null default now()
);

create table public.ch_announcements (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  body          text not null,
  kind          text not null default 'system',
  published_at  timestamptz not null default now()
);

-- ── 9. Row-Level Security ───────────────────────────────────────────────────
-- Reference / catalogue tables: read-public (students browse freely).
alter table public.ch_courses      enable row level security;
alter table public.ch_subjects     enable row level security;
alter table public.ch_chapters     enable row level security;
alter table public.ch_topics       enable row level security;
alter table public.ch_law_library  enable row level security;
alter table public.ch_tax_library  enable row level security;
alter table public.ch_tool_configs enable row level security;
alter table public.ch_announcements enable row level security;

-- Question bank: questions & answers read-public, but write only to editors/admins.
alter table public.ch_questions     enable row level security;
alter table public.ch_question_options enable row level security;
alter table public.ch_answers       enable row level security;
alter table public.ch_question_sources enable row level security;
alter table public.ch_study_materials enable row level security;

-- Authenticated content: students see their own data; staff see all.
alter table public.ch_students      enable row level security;
alter table public.ch_subscriptions enable row level security;
alter table public.ch_bookmarks     enable row level security;
alter table public.ch_student_notes enable row level security;
alter table public.ch_revision_plans enable row level security;
alter table public.ch_notifications enable row level security;
alter table public.ch_test_attempts   enable row level security;
alter table public.ch_test_responses  enable row level security;

-- Admin-only surfaces.
alter table public.ch_admin_roles   enable row level security;
alter table public.ch_mock_tests    enable row level security;
alter table public.ch_draft_queue   enable row level security;
alter table public.ch_ingestion_logs enable row level security;
alter table public.ch_source_monitor enable row level security;
alter table public.ch_content_versions enable row level security;

-- ── RLS policy helpers ───────────────────────────────────────────────────────
-- Is the caller a staff/admin?
create or replace function public.ch_is_staff()
returns boolean language sql stable set search_path = '' as $$
  select exists (
    select 1 from public.ch_admin_roles r
    where r.auth_uid = auth.jwt() ->> 'sub'
    and r.role in ('super_admin','content_editor','reviewer','instructor')
  );
$$;

-- Public read policies
do $$
declare t text;
begin
  for t in select unnest(array[
    'ch_courses','ch_subjects','ch_chapters','ch_topics','ch_law_library',
    'ch_tax_library','ch_tool_configs','ch_announcements'
  ]) loop
    execute format('create policy "%s_select_public" on public.%s for select to public using (true)', t, t);
  end loop;
end $$;

-- Authenticated read on question bank + study materials
do $$
declare t text;
begin
  for t in select unnest(array[
    'ch_questions','ch_question_options','ch_answers','ch_question_sources','ch_study_materials'
  ]) loop
    execute format('create policy "%s_select_auth" on public.%s for select to authenticated using (true)', t, t);
  end loop;
end $$;

-- Write policies on question bank / study materials: staff only
do $$
declare t text;
begin
  for t in select unnest(array[
    'ch_questions','ch_question_options','ch_answers','ch_question_sources',
    'ch_study_materials','ch_mock_tests','ch_tool_configs','ch_law_library','ch_tax_library'
  ]) loop
    execute format('create policy "%s_write_staff" on public.%s for all to authenticated using (public.ch_is_staff()) with check (public.ch_is_staff())', t, t);
  end loop;
end $$;

-- Student self-service policies
create policy "ch_students_self" on public.ch_students
  for all to authenticated using (auth.uid() = auth_uid) with check (auth.uid() = auth_uid);

create policy "ch_bookmarks_self" on public.ch_bookmarks
  for all to authenticated using (auth.uid() = (select auth_uid from public.ch_students where id = student_id)) with check (auth.uid() = (select auth_uid from public.ch_students where id = student_id));

create policy "ch_notes_self" on public.ch_student_notes
  for all to authenticated using (auth.uid() = (select auth_uid from public.ch_students where id = student_id)) with check (auth.uid() = (select auth_uid from public.ch_students where id = student_id));

create policy "ch_revision_self" on public.ch_revision_plans
  for all to authenticated using (auth.uid() = (select auth_uid from public.ch_students where id = student_id)) with check (auth.uid() = (select auth_uid from public.ch_students where id = student_id));

create policy "ch_attempts_self" on public.ch_test_attempts
  for all to authenticated using (auth.uid() = (select auth_uid from public.ch_students where id = student_id)) with check (auth.uid() = (select auth_uid from public.ch_students where id = student_id));

create policy "ch_responses_self" on public.ch_test_responses
  for select to authenticated using (attempt_id in (select id from public.ch_test_attempts));

create policy "ch_notif_self" on public.ch_notifications
  for all to authenticated using (auth.uid() = (select auth_uid from public.ch_students where id = student_id)) with check (auth.uid() = (select auth_uid from public.ch_students where id = student_id));

-- Staff-only admin & automation surfaces
create policy "ch_admin_roles_staff" on public.ch_admin_roles
  for all to authenticated using (public.ch_is_staff()) with check (public.ch_is_staff());

create policy "ch_draft_staff" on public.ch_draft_queue
  for all to authenticated using (public.ch_is_staff()) with check (public.ch_is_staff());

create policy "ch_ingestion_staff" on public.ch_ingestion_logs
  for select to authenticated using (public.ch_is_staff());

create policy "ch_source_monitor_staff" on public.ch_source_monitor
  for all to authenticated using (public.ch_is_staff()) with check (public.ch_is_staff());

create policy "ch_content_versions_staff" on public.ch_content_versions
  for all to authenticated using (public.ch_is_staff()) with check (public.ch_is_staff());

create policy "ch_subs_self" on public.ch_subscriptions
  for all to authenticated using (auth.uid() = (select auth_uid from public.ch_students where id = student_id)) with check (auth.uid() = (select auth_uid from public.ch_students where id = student_id));

-- ── 10. Full-text search (PostgreSQL) ───────────────────────────────────────
create or replace view public.ch_search as
select
  'question' as kind, id, statement as title, statement as body, subject_id::text as ref
  from public.ch_questions
  union all
select 'material', id, title, coalesce(explanation,''), course_id::text
  from public.ch_study_materials
  union all
select 'law', id, section_no || ' ' || coalesce(section_title,''), coalesce(bare_act_text,''), ''
  from public.ch_law_library
  union all
select 'tax', id, section_no || ' ' || coalesce(provision_title,''), coalesce(provision_text,''), ''
  from public.ch_tax_library;

create index on public.ch_search using gin (to_tsvector('english', title || ' ' || body));

-- Comment summary
comment on table public.ch_study_materials is
  'Content-version-controlled learning artifacts. Re-hosting prohibited ICAI PDFs are stored as metadata + official_source_url links only.';
comment on table public.ch_draft_queue is
  'Admin approval gate. The automation engine NEVER auto-publishes; low-confidence drafts land here for verification.';
comment on table public.ch_content_versions is
  'Immutable history preserving old & new syllabus separately — strict Content Version Control (no mixing).';
