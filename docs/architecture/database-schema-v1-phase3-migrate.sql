-- Phase 3 migration for existing PostgreSQL databases (run once on production VM)
-- Usage:
--   docker exec -i dg-postgres psql -U digitalguardian -d digitalguardian < docs/architecture/database-schema-v1-phase3-migrate.sql

CREATE TABLE IF NOT EXISTS family_invites (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    token                   VARCHAR(32) UNIQUE NOT NULL,
    protector_user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    protected_phone_e164    VARCHAR(20) NOT NULL,
    relationship            VARCHAR(30) NOT NULL,
    status                  VARCHAR(20) NOT NULL DEFAULT 'pending',
    expires_at              TIMESTAMPTZ NOT NULL,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_family_invites_token ON family_invites(token);

CREATE UNIQUE INDEX IF NOT EXISTS idx_devices_user_platform ON devices(user_id, platform);
