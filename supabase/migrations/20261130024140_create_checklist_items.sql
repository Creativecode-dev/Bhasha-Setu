/*
# Create checklist_items table for per-user document checklists

1. New Tables
- `checklist_items`: one row per document on a user's checklist for a government service.
  - `id` (uuid, primary key, auto-generated)
  - `user_id` (uuid, not null, defaults to the signed-in user via auth.uid(), references auth.users)
  - `service_id` (text, not null) — which service the checklist is for, e.g. 'income'
  - `item_key` (text, not null) — stable key for the document, e.g. 'official-0'
  - `checked` (boolean, not null, default false)
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
  - Unique constraint on (user_id, service_id, item_key) so each document appears once per user per service.

2. Modified Tables
- None.

3. Security
- RLS enabled on `checklist_items`.
- Grant SELECT, INSERT, UPDATE, DELETE to `authenticated` only (app has sign-in).
- Four owner-scoped policies (select/insert/update/delete) using auth.uid() = user_id.
- No anon access: visitors who are not signed in keep using the browser-local checklist.

4. Notes
- user_id has DEFAULT auth.uid() so frontend inserts can omit it and still satisfy RLS.
- Checklist progress syncs per signed-in user; item labels come from the app knowledge base, not the DB.
*/

CREATE TABLE IF NOT EXISTS checklist_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  service_id text NOT NULL,
  item_key text NOT NULL,
  checked boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, service_id, item_key)
);

CREATE INDEX IF NOT EXISTS idx_checklist_items_user_service
  ON checklist_items (user_id, service_id);

ALTER TABLE checklist_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON checklist_items TO authenticated;

DROP POLICY IF EXISTS "Users can view own checklist items" ON checklist_items;
CREATE POLICY "Users can view own checklist items"
ON checklist_items FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own checklist items" ON checklist_items;
CREATE POLICY "Users can insert own checklist items"
ON checklist_items FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own checklist items" ON checklist_items;
CREATE POLICY "Users can update own checklist items"
ON checklist_items FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own checklist items" ON checklist_items;
CREATE POLICY "Users can delete own checklist items"
ON checklist_items FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
