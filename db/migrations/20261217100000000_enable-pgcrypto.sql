-- Baseline (D-001 platform scaffold, no REQ): enable gen_random_uuid() for uuid primary keys (ADR-0001).
-- Up Migration
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Down Migration
DROP EXTENSION IF EXISTS pgcrypto;
