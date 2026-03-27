import { supabase } from '../supabase';
import type { Unit, Faction, AbilityDescriptions, AbilityTrigger } from '@/types';

interface UnitRow {
  id: string;
  name: string;
  faction: Faction;
  stars: number;
  hp: number;
  attack: number;
  ability_descriptions: AbilityDescriptions;
  ability_trigger: string;
  image_url: string | null;
}

function mapRow(row: UnitRow): Unit {
  return {
    id: row.id,
    name: row.name,
    faction: row.faction,
    stars: row.stars,
    stats: { hp: row.hp, attack: row.attack },
    abilityDescriptions: row.ability_descriptions,
    abilityTrigger: row.ability_trigger as AbilityTrigger,
    imageUrl: row.image_url ?? undefined,
  };
}

export async function fetchUnits(): Promise<Unit[]> {
  const { data, error } = await supabase
    .from('units')
    .select('*')
    .order('name', { ascending: true });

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
