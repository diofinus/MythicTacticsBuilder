import { supabase } from '../supabase';
import type { TeamComp } from '@/types';

export interface MetaPreset {
  id: string;
  name: string;
  description: string;
  teamData: TeamComp;
  tier: 'S' | 'A' | 'B' | 'C';
  tags: string[];
}

export async function fetchMetaPresets(): Promise<MetaPreset[]> {
  const { data, error } = await supabase
    .from('meta_presets')
    .select('*')
    .order('tier', { ascending: true });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    teamData: row.team_data as TeamComp,
    tier: row.tier as MetaPreset['tier'],
    tags: row.tags ?? [],
  }));
}
