/*
# SRS Engineers - Complete Database Schema

## Overview
Creates the full backend schema for SRS Engineers website: admin authentication,
project portfolio, quote requests, contact messages, and certifications.

## New Tables

1. **admins** - Admin user accounts for dashboard access
   - id (uuid PK), name, email (unique), password_hash, role, created_at
   - No public RLS access; managed via service role in API routes

2. **projects** - Portfolio projects showcased on the website
   - id (uuid PK), title, slug (unique), location, project_value, work_type,
     description, image, gallery_images (array), client_name, completion_date,
     featured (bool), created_at, updated_at
   - Public read access; write via service role only

3. **quote_requests** - Quote enquiry form submissions
   - id (uuid PK), name, company, phone, email, city, requirement,
     created_at, status (enum: new/contacted/closed)
   - Public insert; read via service role only

4. **contact_messages** - Contact form submissions
   - id (uuid PK), name, email, phone, subject, message,
     created_at, status (enum: new/read/replied/closed)
   - Public insert; read via service role only

5. **certifications** - Company certifications and licenses
   - id (uuid PK), title, issuer, year, pdf_url, image_url, created_at
   - Public read; write via service role only

## Security
- RLS enabled on all tables
- admins: no anon access (service role only)
- projects, certifications: anon SELECT only (public read)
- quote_requests, contact_messages: anon INSERT only (public can submit)
- All admin operations (create/update/delete/read enquiries) use service role key in API routes

## Notes
- Status enums use text with CHECK constraints for flexibility
- gallery_images stored as text[] (PostgreSQL array)
- Slug is unique for SEO-friendly project URLs
- Indexes on commonly queried columns (slug, featured, status, created_at)
*/

-- ============ ADMINS TABLE ============
CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  role text NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- No policies for admins table = no anon/authenticated access.
-- All admin operations go through API routes using service role key.

-- ============ PROJECTS TABLE ============
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  location text NOT NULL,
  project_value text NOT NULL,
  work_type text NOT NULL,
  description text,
  image text,
  gallery_images text[] DEFAULT '{}',
  client_name text,
  completion_date date,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Public can read projects
DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT
  TO anon, authenticated USING (true);

-- No insert/update/delete policies = only service role can modify

-- Indexes
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects (slug);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects (featured);
CREATE INDEX IF NOT EXISTS idx_projects_work_type ON projects (work_type);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects (created_at DESC);

-- ============ QUOTE_REQUESTS TABLE ============
CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  phone text NOT NULL,
  email text NOT NULL,
  city text NOT NULL,
  requirement text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

-- Public can insert quote requests
DROP POLICY IF EXISTS "public_insert_quotes" ON quote_requests;
CREATE POLICY "public_insert_quotes" ON quote_requests FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- No select/update/delete policies = only service role can read/modify

CREATE INDEX IF NOT EXISTS idx_quotes_status ON quote_requests (status);
CREATE INDEX IF NOT EXISTS idx_quotes_created_at ON quote_requests (created_at DESC);

-- ============ CONTACT_MESSAGES TABLE ============
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'closed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public can insert contact messages
DROP POLICY IF EXISTS "public_insert_contacts" ON contact_messages;
CREATE POLICY "public_insert_contacts" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- No select/update/delete policies = only service role can read/modify

CREATE INDEX IF NOT EXISTS idx_contacts_status ON contact_messages (status);
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contact_messages (created_at DESC);

-- ============ CERTIFICATIONS TABLE ============
CREATE TABLE IF NOT EXISTS certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  issuer text,
  year text,
  pdf_url text,
  image_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;

-- Public can read certifications
DROP POLICY IF EXISTS "public_read_certs" ON certifications;
CREATE POLICY "public_read_certs" ON certifications FOR SELECT
  TO anon, authenticated USING (true);

-- No insert/update/delete policies = only service role can modify

CREATE INDEX IF NOT EXISTS idx_certs_created_at ON certifications (created_at DESC);

-- ============ UPDATED_AT TRIGGER FOR PROJECTS ============
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS projects_updated_at ON projects;
CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
