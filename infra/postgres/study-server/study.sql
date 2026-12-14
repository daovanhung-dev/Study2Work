-- Study Server PostgreSQL bootstrap.
-- Run against an existing, empty Study database as a role that can create objects in public.
-- This file creates tables/indexes only; it does not create roles/databases, seed data, or drop data.

BEGIN;
SET LOCAL search_path TO public;

-- 01. ACCOUNT & USER

CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    avatar_url TEXT NULL,
    phone VARCHAR(20) NULL,
    bio TEXT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(64) NOT NULL UNIQUE,
    expires_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_expires_at ON refresh_tokens(expires_at);

-- 02. COURSE & DISCOVERY

CREATE TABLE IF NOT EXISTS categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL,
    description TEXT NULL,
    locale VARCHAR(20) NOT NULL DEFAULT 'vi-VN',
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

CREATE INDEX IF NOT EXISTS idx_categories_status_locale
    ON categories(status, locale);

-- 03. COURSE & LEARNING

CREATE TABLE IF NOT EXISTS courses (
    id BIGSERIAL PRIMARY KEY,
    mentor_id BIGINT REFERENCES users(id),
    name VARCHAR(200) NOT NULL,
    description TEXT NULL,
    thumbnail_url TEXT NULL,
    price NUMERIC(12,2) DEFAULT 0,
    status VARCHAR(20) DEFAULT 'DRAFT',
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

-- API #76 DERIVED fallback: the AC-32 diagram requires course status + audit.
-- This legacy BIGINT candidate does not prove the live schema or deployment.
CREATE TABLE IF NOT EXISTS course_status_audit_logs (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
    actor_user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    previous_status VARCHAR(20) NULL,
    new_status VARCHAR(20) NOT NULL,
    changed_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_course_status_audit_logs_course_changed
    ON course_status_audit_logs(course_id, changed_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS idx_course_status_audit_logs_actor_changed
    ON course_status_audit_logs(actor_user_id, changed_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS lessons (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id),
    name VARCHAR(200) NOT NULL,
    content TEXT NULL,
    video_url TEXT NULL,
    sort_order INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'DRAFT',
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS resources (
    id BIGSERIAL PRIMARY KEY,
    lesson_id BIGINT REFERENCES lessons(id),
    name VARCHAR(200) NOT NULL,
    resource_type VARCHAR(20) NOT NULL,
    url TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    visibility VARCHAR(16) NOT NULL DEFAULT 'PRIVATE'
        CHECK (visibility IN ('PUBLIC', 'PRIVATE')),
    storage_key TEXT NULL
);

CREATE TABLE IF NOT EXISTS enrollments (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    course_id BIGINT REFERENCES courses(id),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    enrolled_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP NULL
);

CREATE TABLE IF NOT EXISTS uploads (
    id BIGSERIAL PRIMARY KEY,
    owner_id BIGINT NOT NULL REFERENCES users(id),
    purpose VARCHAR(20) NOT NULL CHECK (purpose IN ('SUBMISSION', 'LECTURE')),
    course_id BIGINT REFERENCES courses(id),
    storage_key TEXT NOT NULL UNIQUE,
    file_name TEXT NOT NULL,
    url TEXT NOT NULL,
    content_type TEXT NOT NULL,
    size_bytes BIGINT NOT NULL CHECK (size_bytes >= 0),
    status VARCHAR(20) NOT NULL DEFAULT 'UPLOADED' CHECK (status = 'UPLOADED')
);

CREATE INDEX IF NOT EXISTS idx_uploads_owner_purpose_course
    ON uploads(owner_id, purpose, course_id);

CREATE TABLE IF NOT EXISTS lesson_uploads (
    lesson_id BIGINT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    upload_id BIGINT NOT NULL REFERENCES uploads(id),
    asset_position BIGINT NOT NULL CHECK (asset_position >= 0),
    PRIMARY KEY (lesson_id, upload_id),
    UNIQUE (lesson_id, asset_position)
);

CREATE TABLE IF NOT EXISTS contents (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id),
    content_type TEXT NOT NULL,
    title TEXT NOT NULL,
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object'),
    status TEXT NOT NULL,
    parent_id BIGINT NULL,
    content_order INTEGER NOT NULL,
    deleted_at TIMESTAMP NULL,
    UNIQUE (id, course_id),
    FOREIGN KEY (parent_id, course_id) REFERENCES contents(id, course_id)
);

CREATE INDEX IF NOT EXISTS idx_contents_course_tree
    ON contents(course_id, parent_id, content_order, id)
    WHERE deleted_at IS NULL;

CREATE TABLE IF NOT EXISTS content_versions (
    content_id BIGINT NOT NULL,
    version_no BIGINT NOT NULL CHECK (version_no > 0),
    course_id BIGINT NOT NULL,
    content_type TEXT NOT NULL,
    title TEXT NOT NULL,
    payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object'),
    status TEXT NOT NULL,
    parent_id BIGINT NULL,
    content_order INTEGER NOT NULL,
    archived_by BIGINT NOT NULL REFERENCES users(id),
    archived_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (content_id, version_no),
    FOREIGN KEY (content_id, course_id) REFERENCES contents(id, course_id),
    FOREIGN KEY (parent_id, course_id) REFERENCES contents(id, course_id)
);

-- API #80 DERIVED fallback: append review outcomes for legacy BIGINT Content rows.
-- This source artifact does not prove the live schema or migration deployment.
CREATE TABLE IF NOT EXISTS content_review_audit_logs (
    id BIGSERIAL PRIMARY KEY,
    content_id BIGINT NOT NULL REFERENCES contents(id) ON DELETE RESTRICT,
    actor_user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    previous_status TEXT NOT NULL,
    new_status TEXT NOT NULL,
    reason TEXT NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_content_review_audit_logs_content_recorded
    ON content_review_audit_logs(content_id, recorded_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS idx_content_review_audit_logs_actor_recorded
    ON content_review_audit_logs(actor_user_id, recorded_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS lesson_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    lesson_id BIGINT REFERENCES lessons(id),
    status VARCHAR(20) DEFAULT 'NOT_STARTED',
    progress_percent SMALLINT DEFAULT 0,
    position_seconds INTEGER NOT NULL DEFAULT 0 CHECK(position_seconds >= 0),
    last_accessed_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    CONSTRAINT uq_lesson_progress_user_lesson UNIQUE (user_id, lesson_id)
);

-- 04. ASSESSMENT

CREATE TABLE IF NOT EXISTS quizzes (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id),
    name VARCHAR(200) NOT NULL,
    description TEXT NULL,
    passing_score NUMERIC(5,2) DEFAULT 0,
    time_limit_minutes INT NULL,
    status VARCHAR(20) DEFAULT 'DRAFT',
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS quiz_questions (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT REFERENCES quizzes(id),
    question_text TEXT NOT NULL,
    question_type VARCHAR(24) NOT NULL DEFAULT 'SINGLE_CHOICE'
        CONSTRAINT ck_quiz_questions_question_type CHECK (
            question_type IN ('SINGLE_CHOICE', 'MULTIPLE_CHOICE', 'TRUE_FALSE')
        ),
    sort_order INT DEFAULT 0,
    score NUMERIC(5,2) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS quiz_choices (
    id BIGSERIAL PRIMARY KEY,
    question_id BIGINT REFERENCES quiz_questions(id),
    choice_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT REFERENCES quizzes(id),
    user_id BIGINT REFERENCES users(id),
    started_at TIMESTAMP NOT NULL,
    submitted_at TIMESTAMP NULL,
    score NUMERIC(6,2) NULL,
    status VARCHAR(20) DEFAULT 'IN_PROGRESS'
);

CREATE TABLE IF NOT EXISTS quiz_answers (
    id BIGSERIAL PRIMARY KEY,
    attempt_id BIGINT REFERENCES quiz_attempts(id),
    question_id BIGINT REFERENCES quiz_questions(id),
    choice_id BIGINT REFERENCES quiz_choices(id),
    is_correct BOOLEAN NOT NULL,
    score_received NUMERIC(5,2) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS assignments (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id),
    name VARCHAR(200) NOT NULL,
    description TEXT NULL,
    due_at TIMESTAMP NULL,
    max_score NUMERIC(6,2) DEFAULT 10,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS assignment_submissions (
    id BIGSERIAL PRIMARY KEY,
    assignment_id BIGINT REFERENCES assignments(id),
    user_id BIGINT REFERENCES users(id),
    content TEXT NULL,
    file_url TEXT NULL,
    submitted_at TIMESTAMP NOT NULL,
    score NUMERIC(6,2) NULL,
    feedback TEXT NULL,
    status VARCHAR(20) DEFAULT 'SUBMITTED'
);

-- 05. INTERACTION & SYSTEM

CREATE TABLE IF NOT EXISTS discussions (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id),
    user_id BIGINT REFERENCES users(id),
    parent_id BIGINT NULL REFERENCES discussions(id),
    content TEXT NOT NULL,
    title TEXT NOT NULL DEFAULT '',
    status VARCHAR(20) DEFAULT 'ACTIVE',
    moderation_status VARCHAR(20) NOT NULL DEFAULT 'VISIBLE'
        CHECK (moderation_status IN ('VISIBLE', 'HIDDEN', 'LOCKED')),
    deleted_at TIMESTAMPTZ NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

-- API #97 DERIVED fallback: keep report records in the Study database and link by BIGINT.
-- This legacy DDL candidate does not prove live schema, report ingestion, or deployment.
CREATE TABLE IF NOT EXISTS discussion_reports (
    id BIGSERIAL PRIMARY KEY,
    discussion_id BIGINT NOT NULL REFERENCES discussions(id) ON DELETE RESTRICT,
    reporter_user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    reason_code VARCHAR(80) NOT NULL,
    severity VARCHAR(24) NOT NULL,
    status VARCHAR(24) NOT NULL DEFAULT 'OPEN'
        CHECK (status IN ('OPEN', 'IN_REVIEW', 'RESOLVED', 'DISMISSED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_discussion_reports_queue_filter_created
    ON discussion_reports(status, reason_code, severity, created_at DESC, discussion_id);

CREATE INDEX IF NOT EXISTS idx_discussion_reports_discussion_status_created
    ON discussion_reports(discussion_id, status, created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS notifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NULL REFERENCES users(id),
    sender_id BIGINT NULL REFERENCES users(id),
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    type VARCHAR(30) NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL,
    operation_id UUID NULL
);

-- API #63 fallback: one delivery-outbox row per notification/channel.
-- This checked-in BIGINT schema does not prove live deployment or worker availability.
CREATE TABLE IF NOT EXISTS notification_deliveries (
    id BIGSERIAL PRIMARY KEY,
    notification_id BIGINT NOT NULL REFERENCES notifications(id) ON DELETE CASCADE,
    channel VARCHAR(16) NOT NULL CHECK (channel IN ('PUSH', 'EMAIL')),
    status VARCHAR(16) NOT NULL DEFAULT 'QUEUED'
        CHECK (status IN ('QUEUED', 'SENT', 'FAILED')),
    queued_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (notification_id, channel)
);

CREATE INDEX IF NOT EXISTS idx_notification_deliveries_status_queued
    ON notification_deliveries(status, queued_at, id);

CREATE TABLE IF NOT EXISTS orders (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    course_id BIGINT NOT NULL REFERENCES courses(id),
    amount NUMERIC(12,2) NOT NULL CHECK(amount > 0),
    currency VARCHAR(3) NOT NULL DEFAULT 'VND',
    payment_provider VARCHAR(50) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_orders_pending_user_course
    ON orders(user_id,course_id) WHERE status='PENDING';

CREATE TABLE IF NOT EXISTS payments (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    course_id BIGINT REFERENCES courses(id),
    order_id BIGINT UNIQUE REFERENCES orders(id),
    amount NUMERIC(12,2) NOT NULL,
    provider VARCHAR(50) NOT NULL,
    transaction_code VARCHAR(100) UNIQUE,
    status VARCHAR(20) DEFAULT 'PENDING',
    paid_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL
);

-- API #58 fallback: BIGINT support model aligned with the legacy Study Server
-- users/courses/uploads keys. This checked-in schema does not prove live deployment.
CREATE TABLE IF NOT EXISTS support_requests (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
    student_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    status VARCHAR(24) NOT NULL DEFAULT 'OPEN'
        CHECK (status IN ('OPEN', 'IN_PROGRESS', 'WAITING_LEARNER', 'RESOLVED', 'CANCELLED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMPTZ NULL
);

CREATE INDEX IF NOT EXISTS idx_support_requests_course_status_created
    ON support_requests(course_id, status, created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS support_messages (
    id BIGSERIAL PRIMARY KEY,
    request_id BIGINT NOT NULL REFERENCES support_requests(id) ON DELETE RESTRICT,
    author_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_support_messages_request_created
    ON support_messages(request_id, created_at, id);

CREATE TABLE IF NOT EXISTS support_message_uploads (
    message_id BIGINT NOT NULL REFERENCES support_messages(id) ON DELETE RESTRICT,
    upload_id BIGINT NOT NULL REFERENCES uploads(id) ON DELETE RESTRICT,
    asset_position BIGINT NOT NULL CHECK (asset_position >= 0),
    PRIMARY KEY (message_id, upload_id),
    UNIQUE (message_id, asset_position)
);

CREATE INDEX IF NOT EXISTS idx_support_message_uploads_message_position
    ON support_message_uploads(message_id, asset_position);

-- Schema additions consolidated from Study migrations 012 and 015-020.
-- Historical schema-qualified migrations are normalized to the public Study schema.

CREATE TABLE IF NOT EXISTS lesson_status_audit_logs (
    id BIGSERIAL PRIMARY KEY,
    lesson_id BIGINT NOT NULL REFERENCES lessons(id) ON DELETE RESTRICT,
    actor_user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    previous_status VARCHAR(20) NULL,
    new_status VARCHAR(20) NOT NULL,
    changed_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_lesson_status_audit_logs_lesson_changed
    ON lesson_status_audit_logs(lesson_id, changed_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS idx_lesson_status_audit_logs_actor_changed
    ON lesson_status_audit_logs(actor_user_id, changed_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS orders (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
    currency VARCHAR(3) NOT NULL DEFAULT 'VND' CHECK (currency = 'VND'),
    payment_provider VARCHAR(80) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'PAID', 'CANCELLED', 'FAILED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_orders_user_course_created
    ON orders(user_id, course_id, created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS notification_recipients (
    notification_id BIGINT NOT NULL
        REFERENCES notifications(id) ON DELETE CASCADE,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    read_at TIMESTAMPTZ NULL,
    PRIMARY KEY (notification_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_notification_recipients_user_read
    ON notification_recipients(user_id, is_read, notification_id);

CREATE TABLE IF NOT EXISTS user_achievements (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id BIGINT NULL REFERENCES courses(id) ON DELETE SET NULL,
    achievement_code VARCHAR(80) NOT NULL,
    title VARCHAR(200) NOT NULL,
    awarded_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_user_achievements_user_course_awarded
    ON user_achievements(user_id, course_id, awarded_at DESC, id DESC);

-- Future API #99/#100 support. WARN is an audit event; HIDE/LOCK update moderation_status.
-- API #100 records deleted_at and a DELETE audit event; discussion rows are retained.
CREATE TABLE IF NOT EXISTS discussion_moderation_events (
    id BIGSERIAL PRIMARY KEY,
    discussion_id BIGINT NOT NULL REFERENCES discussions(id) ON DELETE RESTRICT,
    actor_user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    action VARCHAR(16) NOT NULL
        CHECK (action IN ('HIDE', 'LOCK', 'WARN', 'DELETE')),
    reason TEXT NULL,
    previous_moderation_status VARCHAR(20) NULL
        CHECK (previous_moderation_status IS NULL
            OR previous_moderation_status IN ('VISIBLE', 'HIDDEN', 'LOCKED')),
    new_moderation_status VARCHAR(20) NULL
        CHECK (new_moderation_status IS NULL
            OR new_moderation_status IN ('VISIBLE', 'HIDDEN', 'LOCKED')),
    trace_id UUID NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CHECK (action = 'DELETE' OR NULLIF(BTRIM(reason), '') IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS idx_discussion_moderation_events_discussion_created
    ON discussion_moderation_events(discussion_id, created_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS idx_discussion_moderation_events_actor_created
    ON discussion_moderation_events(actor_user_id, created_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS idx_discussion_moderation_events_trace
    ON discussion_moderation_events(trace_id)
    WHERE trace_id IS NOT NULL;

-- Future API #103 support. UUID IDs match the current Study Operation model.
-- request_data stores normalized filters/format; result stores completed-operation metadata.
CREATE TABLE IF NOT EXISTS study_operations (
    id UUID PRIMARY KEY,
    kind VARCHAR(64) NOT NULL CHECK (BTRIM(kind) <> ''),
    status VARCHAR(32) NOT NULL CHECK (BTRIM(status) <> ''),
    owner_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    request_data JSONB NOT NULL DEFAULT '{}'::JSONB
        CHECK (jsonb_typeof(request_data) = 'object'),
    result JSONB NULL
        CHECK (result IS NULL OR jsonb_typeof(result) = 'object'),
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMPTZ NULL,
    CHECK (completed_at IS NULL OR completed_at >= submitted_at)
);

CREATE INDEX IF NOT EXISTS idx_study_operations_owner_submitted
    ON study_operations(owner_id, submitted_at DESC, id);

CREATE INDEX IF NOT EXISTS idx_study_operations_status_submitted
    ON study_operations(status, submitted_at, id);

-- File bytes stay in local/object storage; only expiring artifact metadata is persisted here.
-- A signed/download URL is generated by application code and is not stored in this table.
CREATE TABLE IF NOT EXISTS study_export_assets (
    id UUID PRIMARY KEY,
    operation_id UUID NOT NULL UNIQUE
        REFERENCES study_operations(id) ON DELETE RESTRICT,
    format VARCHAR(8) NOT NULL CHECK (format IN ('CSV', 'XLSX', 'PDF')),
    storage_key TEXT NOT NULL UNIQUE,
    checksum_sha256 CHAR(64) NOT NULL
        CHECK (checksum_sha256 ~ '^[0-9A-Fa-f]{64}$'),
    size_bytes BIGINT NOT NULL CHECK (size_bytes >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMPTZ NOT NULL CHECK (expires_at > created_at)
);

CREATE INDEX IF NOT EXISTS idx_study_export_assets_expires_at
    ON study_export_assets(expires_at);

COMMIT;
