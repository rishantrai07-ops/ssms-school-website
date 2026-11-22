-- ============================================================
-- SUNSHINE MODEL SCHOOL — DATABASE MIGRATION
-- Run this in your Supabase SQL Editor
-- ============================================================

-- ============================================================
-- 1. ADD MISSING COLUMNS TO contact_messages
-- (Adds phone, status, is_resolved — safe to run on existing table)
-- ============================================================

ALTER TABLE contact_messages
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'unread',
  ADD COLUMN IF NOT EXISTS is_resolved BOOLEAN NOT NULL DEFAULT FALSE;

-- ============================================================
-- 2. ADD MISSING COLUMNS TO admission
-- (Adds email, additional_info — safe to run on existing table)
-- ============================================================

ALTER TABLE admission
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS additional_info TEXT;

-- ============================================================
-- 3. CREATE silver_jubilee_timeline TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS silver_jubilee_timeline (
  id BIGSERIAL PRIMARY KEY,
  year TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 4. CREATE silver_jubilee_messages TABLE
-- (For alumni and congratulatory messages)
-- ============================================================

CREATE TABLE IF NOT EXISTS silver_jubilee_messages (
  id BIGSERIAL PRIMARY KEY,
  author_name TEXT NOT NULL,
  author_role TEXT,          -- e.g., "Class of 2015", "Alumni"
  message TEXT NOT NULL,
  image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  message_type TEXT NOT NULL DEFAULT 'alumni',  -- 'alumni' or 'congratulatory'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 5. CREATE silver_jubilee_gallery TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS silver_jubilee_gallery (
  id BIGSERIAL PRIMARY KEY,
  image_url TEXT NOT NULL,
  caption TEXT,
  year TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 6. CREATE faculty TABLE (if not exists)
-- ============================================================

CREATE TABLE IF NOT EXISTS faculty (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  subject TEXT,
  image_url TEXT,
  bio TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

-- Enable RLS on all sensitive tables
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admission ENABLE ROW LEVEL SECURITY;
ALTER TABLE silver_jubilee_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE silver_jubilee_gallery ENABLE ROW LEVEL SECURITY;

-- Public can INSERT into contact_messages (for form submissions)
DROP POLICY IF EXISTS "Public can insert contact messages" ON contact_messages;
CREATE POLICY "Public can insert contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

-- Only authenticated users (admins) can SELECT/UPDATE/DELETE contact messages
DROP POLICY IF EXISTS "Admins can manage contact messages" ON contact_messages;
CREATE POLICY "Admins can manage contact messages"
  ON contact_messages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Public can INSERT into admission table
DROP POLICY IF EXISTS "Public can insert admissions" ON admission;
CREATE POLICY "Public can insert admissions"
  ON admission FOR INSERT
  WITH CHECK (true);

-- Only authenticated users can SELECT/UPDATE/DELETE admissions
DROP POLICY IF EXISTS "Admins can manage admissions" ON admission;
CREATE POLICY "Admins can manage admissions"
  ON admission FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Public can read published silver jubilee messages
DROP POLICY IF EXISTS "Public can read published silver jubilee messages" ON silver_jubilee_messages;
CREATE POLICY "Public can read published silver jubilee messages"
  ON silver_jubilee_messages FOR SELECT
  USING (is_published = true);

-- Only authenticated users can manage silver jubilee messages
DROP POLICY IF EXISTS "Admins can manage silver jubilee messages" ON silver_jubilee_messages;
CREATE POLICY "Admins can manage silver jubilee messages"
  ON silver_jubilee_messages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Public can read published silver jubilee gallery
DROP POLICY IF EXISTS "Public can read published silver jubilee gallery" ON silver_jubilee_gallery;
CREATE POLICY "Public can read published silver jubilee gallery"
  ON silver_jubilee_gallery FOR SELECT
  USING (is_published = true);

-- Only authenticated users can manage silver jubilee gallery
DROP POLICY IF EXISTS "Admins can manage silver jubilee gallery" ON silver_jubilee_gallery;
CREATE POLICY "Admins can manage silver jubilee gallery"
  ON silver_jubilee_gallery FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================
-- 8. STORAGE BUCKETS
-- Run these in the Supabase SQL Editor or configure via dashboard:
-- ============================================================

-- NOTE: Create these storage buckets in your Supabase dashboard:
-- - "silver-jubilee" (private) — for Silver Jubilee content
-- - "gallery" (public) — for general school gallery images
-- Storage bucket creation is done via Supabase Dashboard > Storage > New Bucket

-- ============================================================
-- 9. VERIFY TABLES
-- ============================================================

SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
