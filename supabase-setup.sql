-- ============================================================
-- Craya V1 License System - Supabase Database Setup
-- ============================================================
-- This migration creates the public.licenses table and seeds
-- a test key for development/validation purposes.
-- ============================================================

-- 1. Enable pgcrypto extension for UUID generation
create extension if not exists pgcrypto;

-- 2. Create the public.licenses table
create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  license_key text not null unique,
  customer_name text,
  customer_email text,
  max_machines integer not null default 2,
  machines jsonb not null default '[]'::jsonb,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

-- 3. Insert test license key (CRYA-TEST-2026-0001)
--    This key is for development validation only.
--    It has 2-PC max, 0 machines activated, and active status.
insert into public.licenses (license_key, customer_name, customer_email, max_machines, machines, status)
values (
  'CRYA-TEST-2026-0001',
  'Test User',
  'test@example.com',
  2,
  '[]'::jsonb,
  'active'
)
on conflict (license_key) do nothing;

-- 4. Create index for faster license_key lookups (used by /api/license/* routes)
create index if not exists idx_licenses_key on public.licenses (license_key);

-- 5. Create index for status lookups (used by status checks)
create index if not exists idx_licenses_status on public.licenses (status);

-- 6. Grant permissions for the public role (essential for Next.js serverless functions)
grant all on public.licenses to public;
grant usage on schema public to public;

-- ============================================================
-- Summary
-- ============================================================
-- Table: public.licenses
--   - id: uuid (auto-generated)
--   - license_key: text (unique, e.g., CRYA-TEST-2026-0001)
--   - customer_name: text (optional)
--   - customer_email: text (optional)
--   - max_machines: integer (default 2 = 2-PC limit)
--   - machines: jsonb (array of machine IDs, default '[]')
--   - status: text (default 'active')
--   - created_at: timestamptz (default now())
--
-- API Routes that use this table:
--   - POST /api/license/generate       → inserts new key
--   - POST /api/license/activate       → adds machine ID to machines array
--   - GET  /api/license/status         → reads status without modifying machines
--   - GET  /api/license/slots          → reads remaining slots (max_machines - machines.length)
-- ============================================================