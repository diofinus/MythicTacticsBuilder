import type { TeamSlot, God, Synergy, ActiveSynergy, Faction } from '@/types';

const FACTIONS: Faction[] = [
  'Kami',
  'Babylon',
  'Olympus',
  'Shenzou',
  'Yggdrasil',
  'Niles',
  'Neutral',
];

export function calculateSynergies(
  slots: TeamSlot[],
  god: God | null,
  allSynergies: Synergy[],
): ActiveSynergy[] {
  const factionCounts = new Map<Faction, number>();

  for (const faction of FACTIONS) {
    factionCounts.set(faction, 0);
  }

  // Count units per faction
  for (const slot of slots) {
    if (slot.unit) {
      const current = factionCounts.get(slot.unit.faction) ?? 0;
      factionCounts.set(slot.unit.faction, current + 1);
    }
  }

  // God adds +1 to its synergy faction
  if (god) {
    const current = factionCounts.get(god.synergyFaction) ?? 0;
    factionCounts.set(god.synergyFaction, current + 1);
  }

  // Build active synergies grouped by faction
  const result: ActiveSynergy[] = [];

  for (const faction of FACTIONS) {
    const count = factionCounts.get(faction) ?? 0;
    if (count === 0) continue;

    // Get all synergy tiers for this faction, sorted by required count
    const factionSynergies = allSynergies
      .filter((s) => s.faction === faction)
      .sort((a, b) => a.requiredCount - b.requiredCount);

    if (factionSynergies.length === 0) continue;

    // Find the highest active synergy tier
    for (const synergy of factionSynergies) {
      result.push({
        synergy,
        currentCount: count,
        isActive: count >= synergy.requiredCount,
      });
    }
  }

  return result;
}

export function getActiveBonuses(synergies: ActiveSynergy[]): {
  totalHpBonus: number;
  totalAttackBonus: number;
} {
  let totalHpBonus = 0;
  let totalAttackBonus = 0;

  for (const s of synergies) {
    if (s.isActive) {
      totalHpBonus += s.synergy.bonusStats.hp ?? 0;
      totalAttackBonus += s.synergy.bonusStats.attack ?? 0;
    }
  }

  return { totalHpBonus, totalAttackBonus };
}
