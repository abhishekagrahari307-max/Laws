-- ════════════════════════════════════════════════════════════════════════════
-- Commerce Helper — Cloudflare D1 schema (SQLite port of the ch_* Postgres schema)
-- D1 is SQLite-based: no JSONB (use TEXT), no triggers (handle in Worker),
-- no RLS (handle auth in the Worker). Full-text search uses FTS5.
-- ════════════════════════════════════════════════════════════════════════════

-- ── Enums as TEXT with CHECK ─────────────────────────────────────────────────
-- (kept as text for portability; the Worker validates values)

-- ── 1. Learner & subscription ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ch_students (
  id            TEXT PRIMARY KEY,
  auth_uid      TEXT UNIQUE,
  full_name     TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT,
  level         TEXT NOT NULL DEFAULT 'foundation',
  group_name    TEXT,
  exam_attempt  TEXT,
  enrolled_at   TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now')),
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_subscriptions (
  id            TEXT PRIMARY KEY,
  student_id    TEXT NOT NULL REFERENCES ch_students(id) ON DELETE CASCADE,
  plan_code     TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'active',
  started_at    TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at    TEXT,
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_admin_roles (
  id            TEXT PRIMARY KEY,
  auth_uid      TEXT UNIQUE,
  role          TEXT NOT NULL,
  scope_courses TEXT NOT NULL DEFAULT '[]',
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ── 2. Course catalogue (extensible CA / CS / CMA / B.Com / M.Com) ──────────
CREATE TABLE IF NOT EXISTS ch_courses (
  id            TEXT PRIMARY KEY,
  code          TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  level         TEXT NOT NULL,
  is_live       INTEGER NOT NULL DEFAULT 0,
  short_desc    TEXT,
  scheme_version TEXT NOT NULL DEFAULT '2023',
  sort_order    INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_subjects (
  id            TEXT PRIMARY KEY,
  course_id     TEXT NOT NULL REFERENCES ch_courses(id) ON DELETE CASCADE,
  code          TEXT NOT NULL,
  name          TEXT NOT NULL,
  group_name    TEXT,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  UNIQUE (course_id, code)
);

CREATE TABLE IF NOT EXISTS ch_chapters (
  id            TEXT PRIMARY KEY,
  subject_id    TEXT NOT NULL REFERENCES ch_subjects(id) ON DELETE CASCADE,
  no            INTEGER NOT NULL,
  title         TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  UNIQUE (subject_id, no)
);

CREATE TABLE IF NOT EXISTS ch_topics (
  id            TEXT PRIMARY KEY,
  chapter_id    TEXT NOT NULL REFERENCES ch_chapters(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

-- ── 3. Study content & question bank ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ch_study_materials (
  id            TEXT PRIMARY KEY,
  course_id     TEXT REFERENCES ch_courses(id) ON DELETE CASCADE,
  subject_id    TEXT REFERENCES ch_subjects(id) ON DELETE CASCADE,
  chapter_id    TEXT REFERENCES ch_chapters(id) ON DELETE CASCADE,
  content_type  TEXT NOT NULL,
  title         TEXT NOT NULL,
  scheme_version TEXT NOT NULL DEFAULT '2023',
  exam_attempt  TEXT,
  applicable_finance_act TEXT,
  assessment_year TEXT,
  amendments    TEXT,
  publication_date TEXT,
  last_updated  TEXT NOT NULL DEFAULT (datetime('now')),
  official_source_url TEXT,
  source_type   TEXT NOT NULL DEFAULT 'icai_official',
  verification_status TEXT NOT NULL DEFAULT 'unverified',
  verified_by   TEXT,
  metadata      TEXT NOT NULL DEFAULT '{}',
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_sm_course ON ch_study_materials (course_id, subject_id, content_type);
CREATE INDEX IF NOT EXISTS idx_sm_status ON ch_study_materials (verification_status);

CREATE TABLE IF NOT EXISTS ch_question_sources (
  id            TEXT PRIMARY KEY,
  source_type   TEXT NOT NULL,
  official_url  TEXT,
  label         TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_questions (
  id            TEXT PRIMARY KEY,
  subject_id    TEXT REFERENCES ch_subjects(id) ON DELETE CASCADE,
  chapter_id    TEXT REFERENCES ch_chapters(id) ON DELETE CASCADE,
  course_id     TEXT REFERENCES ch_courses(id) ON DELETE CASCADE,
  source_id     TEXT REFERENCES ch_question_sources(id),
  q_type        TEXT NOT NULL,
  statement     TEXT NOT NULL,
  marks         INTEGER NOT NULL DEFAULT 1,
  difficulty    TEXT NOT NULL DEFAULT 'medium',
  scheme_version TEXT NOT NULL DEFAULT '2023',
  exam_attempt  TEXT,
  applicable_finance_act TEXT,
  assessment_year TEXT,
  amendments    TEXT,
  study_material_edition TEXT,
  verification_status TEXT NOT NULL DEFAULT 'unverified',
  tags          TEXT NOT NULL DEFAULT '[]',
  metadata      TEXT NOT NULL DEFAULT '{}',
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_q_subject ON ch_questions (subject_id, q_type);
CREATE INDEX IF NOT EXISTS idx_q_status ON ch_questions (verification_status);

CREATE TABLE IF NOT EXISTS ch_question_options (
  id            TEXT PRIMARY KEY,
  question_id   TEXT NOT NULL REFERENCES ch_questions(id) ON DELETE CASCADE,
  option_key    TEXT NOT NULL,
  option_text   TEXT NOT NULL,
  is_correct    INTEGER NOT NULL DEFAULT 0,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS ch_answers (
  id            TEXT PRIMARY KEY,
  question_id   TEXT NOT NULL REFERENCES ch_questions(id) ON DELETE CASCADE,
  answer_text   TEXT NOT NULL,
  explanation   TEXT,
  answer_mode   TEXT NOT NULL DEFAULT 'human',
  verified_by   TEXT,
  verification_status TEXT NOT NULL DEFAULT 'unverified',
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ── 4. Practice: mock tests & attempts ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS ch_mock_tests (
  id            TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  course_id     TEXT REFERENCES ch_courses(id) ON DELETE CASCADE,
  duration_min  INTEGER NOT NULL DEFAULT 60,
  total_marks   INTEGER NOT NULL DEFAULT 100,
  question_ids  TEXT NOT NULL DEFAULT '[]',
  scheme_version TEXT NOT NULL DEFAULT '2023',
  exam_attempt  TEXT,
  verification_status TEXT NOT NULL DEFAULT 'unverified',
  created_by    TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_test_attempts (
  id            TEXT PRIMARY KEY,
  student_id    TEXT NOT NULL REFERENCES ch_students(id) ON DELETE CASCADE,
  mock_test_id  TEXT REFERENCES ch_mock_tests(id) ON DELETE CASCADE,
  status        TEXT NOT NULL DEFAULT 'in_progress',
  started_at    TEXT NOT NULL DEFAULT (datetime('now')),
  submitted_at  TEXT,
  total_score   INTEGER,
  max_score     INTEGER,
  percentile    REAL,
  weak_chapters TEXT NOT NULL DEFAULT '[]',
  ai_review     INTEGER NOT NULL DEFAULT 0,
  ai_review_note TEXT
);

CREATE TABLE IF NOT EXISTS ch_test_responses (
  id            TEXT PRIMARY KEY,
  attempt_id    TEXT NOT NULL REFERENCES ch_test_attempts(id) ON DELETE CASCADE,
  question_id   TEXT NOT NULL REFERENCES ch_questions(id) ON DELETE CASCADE,
  selected_keys TEXT,
  response_text TEXT,
  is_correct    INTEGER,
  marks_obtained INTEGER
);

-- ── 5. Knowledge base ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ch_law_library (
  id            TEXT PRIMARY KEY,
  act_name      TEXT NOT NULL,
  act_year      INTEGER,
  scheme_version TEXT NOT NULL DEFAULT '2023',
  section_no    TEXT,
  section_title TEXT,
  bare_act_text TEXT,
  explanation   TEXT,
  case_laws     TEXT NOT NULL DEFAULT '[]',
  source_url    TEXT,
  verification_status TEXT NOT NULL DEFAULT 'unverified',
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_law_act ON ch_law_library (act_name);

CREATE TABLE IF NOT EXISTS ch_tax_library (
  id            TEXT PRIMARY KEY,
  act_name      TEXT NOT NULL,
  chapter       TEXT,
  section_no    TEXT,
  provision_title TEXT,
  provision_text TEXT,
  applicable_finance_act TEXT,
  assessment_year TEXT,
  amendments    TEXT,
  scheme_version TEXT NOT NULL DEFAULT '2023',
  source_url    TEXT,
  verification_status TEXT NOT NULL DEFAULT 'unverified',
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_tax_act ON ch_tax_library (act_name);

CREATE TABLE IF NOT EXISTS ch_tool_configs (
  id            TEXT PRIMARY KEY,
  tool_key      TEXT NOT NULL UNIQUE,
  tool_name     TEXT NOT NULL,
  group_name    TEXT NOT NULL DEFAULT 'General',
  default_params TEXT NOT NULL DEFAULT '{}',
  sort_order    INTEGER NOT NULL DEFAULT 0,
  enabled       INTEGER NOT NULL DEFAULT 1
);

-- ── 6. Automation engine ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ch_source_monitor (
  id            TEXT PRIMARY KEY,
  source_type   TEXT NOT NULL,
  source_url    TEXT NOT NULL,
  label         TEXT NOT NULL,
  last_checked  TEXT,
  last_found    INTEGER NOT NULL DEFAULT 0,
  check_schedule TEXT NOT NULL DEFAULT 'daily',
  enabled       INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS ch_ingestion_logs (
  id            TEXT PRIMARY KEY,
  source_url    TEXT NOT NULL,
  file_name     TEXT,
  course_id     TEXT,
  content_type  TEXT,
  status        TEXT NOT NULL DEFAULT 'queued',
  questions_extracted INTEGER NOT NULL DEFAULT 0,
  confidence    REAL,
  error_message TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_content_versions (
  id            TEXT PRIMARY KEY,
  target_table  TEXT NOT NULL,
  target_id     TEXT NOT NULL,
  version_label TEXT NOT NULL,
  scheme_version TEXT NOT NULL,
  exam_attempt  TEXT,
  applicable_finance_act TEXT,
  assessment_year TEXT,
  snapshot      TEXT NOT NULL DEFAULT '{}',
  superseded_by TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_draft_queue (
  id            TEXT PRIMARY KEY,
  ingestion_id  TEXT REFERENCES ch_ingestion_logs(id) ON DELETE CASCADE,
  content_type  TEXT NOT NULL,
  draft_title   TEXT NOT NULL,
  payload       TEXT NOT NULL,
  confidence    REAL NOT NULL,
  status        TEXT NOT NULL DEFAULT 'pending',
  reviewed_by   TEXT,
  review_note   TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  decided_at    TEXT
);
CREATE INDEX IF NOT EXISTS idx_draft_status ON ch_draft_queue (status);

-- ── 7. Student state ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ch_bookmarks (
  id            TEXT PRIMARY KEY,
  student_id    TEXT NOT NULL REFERENCES ch_students(id) ON DELETE CASCADE,
  target_type   TEXT NOT NULL,
  target_id     TEXT NOT NULL,
  note          TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (student_id, target_type, target_id)
);

CREATE TABLE IF NOT EXISTS ch_student_notes (
  id            TEXT PRIMARY KEY,
  student_id    TEXT NOT NULL REFERENCES ch_students(id) ON DELETE CASCADE,
  target_type   TEXT,
  target_id     TEXT,
  content       TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_revision_plans (
  id            TEXT PRIMARY KEY,
  student_id    TEXT NOT NULL REFERENCES ch_students(id) ON DELETE CASCADE,
  task_title    TEXT NOT NULL,
  target_chapter_id TEXT,
  due_in_days   INTEGER NOT NULL DEFAULT 3,
  done          INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_notifications (
  id            TEXT PRIMARY KEY,
  student_id    TEXT REFERENCES ch_students(id) ON DELETE CASCADE,
  kind          TEXT NOT NULL,
  title         TEXT NOT NULL,
  body          TEXT,
  link_url      TEXT,
  read_at       TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ch_announcements (
  id            TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  body          TEXT NOT NULL,
  kind          TEXT NOT NULL DEFAULT 'system',
  published_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ── 8. Full-text search (FTS5) ───────────────────────────────────────────────
-- Virtual table backed by ch_questions; auto-synced via the trigger below.
CREATE VIRTUAL TABLE IF NOT EXISTS ch_questions_fts USING fts5(
  statement, tags,
  content='ch_questions', content_rowid='rowid',
  tokenize='porter unicode61'
);

-- Keep the FTS index in sync with ch_questions
CREATE TRIGGER IF NOT EXISTS ch_questions_ai AFTER INSERT ON ch_questions BEGIN
  INSERT INTO ch_questions_fts(rowid, statement, tags)
  VALUES (new.rowid, new.statement, new.tags);
END;
CREATE TRIGGER IF NOT EXISTS ch_questions_ad AFTER DELETE ON ch_questions BEGIN
  INSERT INTO ch_questions_fts(ch_questions_fts, rowid, statement, tags)
  VALUES ('delete', old.rowid, old.statement, old.tags);
END;
CREATE TRIGGER IF NOT EXISTS ch_questions_au AFTER UPDATE ON ch_questions BEGIN
  INSERT INTO ch_questions_fts(ch_questions_fts, rowid, statement, tags)
  VALUES ('delete', old.rowid, old.statement, old.tags);
  INSERT INTO ch_questions_fts(rowid, statement, tags)
  VALUES (new.rowid, new.statement, new.tags);
END;
