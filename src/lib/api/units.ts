import { supabase } from '../supabase';
import type { Unit, Faction, UnitClass } from '@/types';

interface UnitRow {
  id: string;
  name: string;
  cost: number;
  faction: Faction;
  class: UnitClass;
  stars: number;
  tier: string;
  hp: number;
  attack: number;
  ability_name: string;
  ability_description: string;
  ability_trigger: string;
  image_url: string | null;
}

function mapRow(row: UnitRow): Unit {
  return {
    id: row.id,
    name: row.name,
    cost: row.cost,
    faction: row.faction,
    class: row.class,
    stars: row.stars,
    tier: row.tier as Unit['tier'],
    stats: { hp: row.hp, attack: row.attack },
    ability: {
      name: row.ability_name,
      description: row.ability_description,
      trigger: row.ability_trigger as Unit['ability']['trigger'],
    },
    imageUrl: row.image_url ?? undefined,
  };
}

export async function fetchUnits(): Promise<Unit[]> {
  const { data, error } = await supabase
    .from('units')
    .select('*')
    .order('cost', { ascending: true });

  if (error) throw error;
  return (data as UnitRow[]).map(mapRow);
}

export async function fetchFactions(): Promise<Faction[]> {
  const { data, error } = await supabase
    .from('units')
    .select('faction')
    .order('faction');

  if (error) throw error;
  const unique = [...new Set((data as { faction: Faction }[]).map((r) => r.faction))];
  return unique;
}

export async function fetchUnitById(id: string): Promise<Unit | null> {
  const { data, error } = await supabase.from('units').select('*').eq('id', id).single();

  if (error) throw error;
  return data ? mapRow(data as UnitRow) : null;
}
