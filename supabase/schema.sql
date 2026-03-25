-- Mythic Tactics Builder: Supabase Schema
-- Run this in the Supabase SQL Editor to create all tables

-- Units table
CREATE TABLE IF NOT EXISTS units (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  cost INTEGER NOT NULL DEFAULT 1,
  faction TEXT NOT NULL,
  class TEXT NOT NULL,
  stars INTEGER NOT NULL DEFAULT 1,
  tier TEXT NOT NULL DEFAULT 'bronze',
  hp INTEGER NOT NULL,
  attack INTEGER NOT NULL,
  ability_name TEXT NOT NULL,
  ability_description TEXT NOT NULL,
  ability_trigger TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Gods table
CREATE TABLE IF NOT EXISTS gods (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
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
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Meta presets table
CREATE TABLE IF NOT EXISTS meta_presets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  team_data JSONB NOT NULL,
  god_id TEXT REFERENCES gods(id),
  tier TEXT NOT NULL CHECK (tier IN ('S', 'A', 'B', 'C')),
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE gods ENABLE ROW LEVEL SECURITY;
ALTER TABLE synergies ENABLE ROW LEVEL SECURITY;
ALTER TABLE shared_builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE meta_presets ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Public read access" ON units FOR SELECT USING (true);
CREATE POLICY "Public read access" ON gods FOR SELECT USING (true);
CREATE POLICY "Public read access" ON synergies FOR SELECT USING (true);
CREATE POLICY "Public read access" ON shared_builds FOR SELECT USING (true);
CREATE POLICY "Public read access" ON meta_presets FOR SELECT USING (true);

-- Allow anonymous inserts for shared builds
CREATE POLICY "Allow anonymous inserts" ON shared_builds FOR INSERT WITH CHECK (true);
