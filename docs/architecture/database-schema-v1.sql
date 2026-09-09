-- Digital Guardian — Database Schema v1
-- Phase 0: reviewed for Phase 1 implementation (PostgreSQL / Aurora)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone           VARCHAR(20) UNIQUE,
    email           VARCHAR(255) UNIQUE,
    tier            VARCHAR(20) NOT NULL DEFAULT 'free',
    locale          VARCHAR(10) NOT NULL DEFAULT 'en',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at      TIMESTAMPTZ
);

CREATE TABLE checks (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    check_type      VARCHAR(20) NOT NULL,
    category_hint   VARCHAR(40),
    content_hash    VARCHAR(64) NOT NULL,
    risk_score      SMALLINT NOT NULL,
    risk_level      VARCHAR(20) NOT NULL,
    scam_category   VARCHAR(100),
    result_json     JSONB NOT NULL,
    client_ip_hash  VARCHAR(64),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at      TIMESTAMPTZ
);

CREATE INDEX idx_checks_user_id ON checks(user_id);
CREATE INDEX idx_checks_created_at ON checks(created_at DESC);

CREATE TABLE check_feedback (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    check_id        UUID NOT NULL REFERENCES checks(id) ON DELETE CASCADE,
    helpful         BOOLEAN NOT NULL,
    comment         TEXT,
    reported_incorrect BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE scam_intel (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scam_type       VARCHAR(50) NOT NULL,
    attack_vector   VARCHAR(30) NOT NULL,
    claimed_org     TEXT[],
    language        VARCHAR(20) NOT NULL,
    threat_patterns TEXT[] NOT NULL,
    patterns_json   JSONB,
    reporting_route JSONB,
    source          VARCHAR(50),
    last_verified   DATE NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE phone_reputation (
    phone_e164      VARCHAR(20) PRIMARY KEY,
    report_count    INT NOT NULL DEFAULT 0,
    scam_types      TEXT[],
    first_seen      TIMESTAMPTZ,
    last_seen       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE domain_reputation (
    domain          VARCHAR(255) PRIMARY KEY,
    risk_level      VARCHAR(20) NOT NULL,
    report_count    INT NOT NULL DEFAULT 0,
    last_seen       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE family_contacts (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    protector_user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    protected_user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    relationship        VARCHAR(30) NOT NULL,
    consent_at          TIMESTAMPTZ,
    alerts_enabled      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (protector_user_id, protected_user_id)
);

CREATE TABLE family_invites (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    token                   VARCHAR(32) UNIQUE NOT NULL,
    protector_user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    protected_phone_e164    VARCHAR(20) NOT NULL,
    relationship            VARCHAR(30) NOT NULL,
    status                  VARCHAR(20) NOT NULL DEFAULT 'pending',
    expires_at              TIMESTAMPTZ NOT NULL,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_family_invites_token ON family_invites(token);

CREATE TABLE alerts (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    protected_user_id   UUID NOT NULL REFERENCES users(id),
    contact_user_id     UUID NOT NULL REFERENCES users(id),
    check_id            UUID REFERENCES checks(id),
    alert_type          VARCHAR(30) NOT NULL,
    sent_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    acknowledged_at     TIMESTAMPTZ
);

CREATE TABLE subscriptions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tier            VARCHAR(20) NOT NULL,
    store           VARCHAR(20) NOT NULL,
    receipt_id      VARCHAR(255),
    expires_at      TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE devices (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    platform        VARCHAR(10) NOT NULL,
    push_token      TEXT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, platform)
);
