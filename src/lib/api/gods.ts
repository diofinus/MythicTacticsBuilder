import { supabase } from '../supabase';
import type { God, Faction, GodType } from '@/types';

interface GodRow {
  id: string;
  name: string;
  type: GodType;
  skill: string;
  synergy_faction: Faction;
  image_url: string | null;
}

function mapRow(row: GodRow): God {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    skill: row.skill,
    synergyFaction: row.synergy_faction,
    imageUrl: row.image_url ?? undefined,
  };
}

export async function fetchGods(): Promise<God[]> {
  const { data, error } = await supabase
    .from('gods')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;
  return (data as GodRow[]).map(mapRow);
}

export async function fetchGodById(id: string): Promise<God | null> {
  const { data, error } = await supabase.from('gods').select('*').eq('id', id).single();

  if (error) throw error;
  return data ? mapRow(data as GodRow) : null;
}
