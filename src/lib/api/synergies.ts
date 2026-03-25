import { supabase } from '../supabase';
import type { Synergy, Faction, SynergyBonus } from '@/types';

interface SynergyRow {
  id: string;
  faction: Faction;
  required_count: number;
  bonus_description: string;
  bonus_stats: SynergyBonus;
}

function mapRow(row: SynergyRow): Synergy {
  return {
    id: row.id,
    faction: row.faction,
    requiredCount: row.required_count,
    bonusDescription: row.bonus_description,
    bonusStats: row.bonus_stats,
  };
}

export async function fetchSynergies(): Promise<Synergy[]> {
  const { data, error } = await supabase
    .from('synergies')
    .select('*')
    .order('faction', { ascending: true });

  if (error) throw error;
  return (data as SynergyRow[]).map(mapRow);
}
