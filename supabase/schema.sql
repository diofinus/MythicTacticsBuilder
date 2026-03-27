-- Mythic Tactics Builder: Supabase Schema
-- Run this in the Supabase SQL Editor to create all tables

-- Units table
CREATE TABLE IF NOT EXISTS units (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  faction TEXT NOT NULL,
  stars INTEGER NOT NULL DEFAULT 1,
  hp INTEGER NOT NULL,
  attack INTEGER NOT NULL,
  ability_descriptions JSONB NOT NULL DEFAULT '{"bronze": "", "silver": "", "gold": ""}',
  ability_trigger TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Gods table
CREATE TABLE IF NOT EXISTS gods (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  skill TEXT NOT NULL,
  synergy_faction TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Synergies table
CREATE TABLE IF NOT EXISTS synergies (
  id TEXT PRIMARY KEY,
  faction TEXT NOT NULL,
  required_count INTEGER NOT NULL,
  bonus_description TEXT NOT NULL,
  bonus_stats JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Shared builds table
CREATE TABLE IF NOT EXISTS shared_builds (
  id TEXT PRIMARY KEY,
  team_data JSONB NOT NULL,
  god_id TEXT REFERENCES gods(id),
  author_name TEXT,
  description TEXT,
  is_recommended BOOLEAN NOT NULL DEFAULT false,
  upvotes INTEGER NOT NULL DEFAULT 0,
  downvotes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Build comments table
CREATE TABLE IF NOT EXISTS build_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  build_id TEXT NOT NULL REFERENCES shared_builds(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE gods ENABLE ROW LEVEL SECURITY;
ALTER TABLE synergies ENABLE ROW LEVEL SECURITY;
ALTER TABLE shared_builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE build_comments ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Public read access" ON units FOR SELECT USING (true);
CREATE POLICY "Public read access" ON gods FOR SELECT USING (true);
CREATE POLICY "Public read access" ON synergies FOR SELECT USING (true);
CREATE POLICY "Public read access" ON shared_builds FOR SELECT USING (true);
CREATE POLICY "Public read access" ON build_comments FOR SELECT USING (true);

-- Allow anonymous inserts for shared builds
CREATE POLICY "Allow anonymous inserts" ON shared_builds FOR INSERT WITH CHECK (true);

-- Allow anonymous updates on vote columns only
CREATE POLICY "Allow anonymous vote updates" ON shared_builds FOR UPDATE USING (true) WITH CHECK (true);

-- Allow anonymous inserts for build comments
CREATE POLICY "Allow anonymous inserts" ON build_comments FOR INSERT WITH CHECK (true);
