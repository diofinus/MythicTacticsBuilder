import type { TeamSlot, SimulationResult, CombatEvent } from '@/types';

interface CombatUnit {
  name: string;
  hp: number;
  maxHp: number;
  attack: number;
  row: number;
  col: number;
  alive: boolean;
}

function cloneSlots(slots: TeamSlot[]): CombatUnit[] {
  return slots
    .filter((s) => s.unit !== null)
    .map((s) => ({
      name: s.unit!.name,
      hp: s.unit!.stats.hp,
      maxHp: s.unit!.stats.hp,
      attack: s.unit!.stats.attack,
      row: s.row,
      col: s.col,
      alive: true,
    }));
}

// Attack order: top-left → right → down (row 0 col 0, row 0 col 1, ..., row 1 col 2)
function sortByAttackOrder(units: CombatUnit[]): CombatUnit[] {
  return [...units].sort((a, b) => {
    if (a.row !== b.row) return a.row - b.row;
    return a.col - b.col;
  });
}

// Find nearest enemy: prefer same col, then adjacent, frontline first
function findNearestEnemy(attacker: CombatUnit, enemies: CombatUnit[]): CombatUnit | null {
  const alive = enemies.filter((e) => e.alive);
  if (alive.length === 0) return null;

  // Sort by distance (Manhattan), prefer frontline (row 0)
  alive.sort((a, b) => {
    const distA = Math.abs(a.col - attacker.col) + Math.abs(a.row - attacker.row);
    const distB = Math.abs(b.col - attacker.col) + Math.abs(b.row - attacker.row);
    if (distA !== distB) return distA - distB;
    return a.row - b.row; // prefer frontline
  });

  return alive[0];
}

export function runSimulation(
  teamSlots: TeamSlot[],
  enemySlots: TeamSlot[],
  hpBonus = 0,
  attackBonus = 0,
): SimulationResult {
  const team = cloneSlots(teamSlots);
  const enemies = cloneSlots(enemySlots);

  // Apply synergy bonuses to the player team
  for (const unit of team) {
    unit.hp += hpBonus;
    unit.maxHp += hpBonus;
    unit.attack += attackBonus;
  }

  const combatLog: CombatEvent[] = [];
  let round = 0;
  const maxRounds = 50;

  while (round < maxRounds) {
    round++;
    const teamAlive = team.filter((u) => u.alive);
    const enemiesAlive = enemies.filter((u) => u.alive);

    if (teamAlive.length === 0 || enemiesAlive.length === 0) break;

    // Team attacks
    for (const attacker of sortByAttackOrder(teamAlive)) {
      if (!attacker.alive) continue;
      const target = findNearestEnemy(attacker, enemies);
      if (!target) break;

      const damage = Math.max(1, attacker.attack);
      target.hp -= damage;
      const isKill = target.hp <= 0;
      if (isKill) target.alive = false;

      combatLog.push({
        round,
        attackerName: attacker.name,
        targetName: target.name,
        damage,
        targetRemainingHp: Math.max(0, target.hp),
        isKill,
      });
    }

    // Enemies attack
    for (const attacker of sortByAttackOrder(enemies.filter((u) => u.alive))) {
      if (!attacker.alive) continue;
      const target = findNearestEnemy(attacker, team);
      if (!target) break;

      const damage = Math.max(1, attacker.attack);
      target.hp -= damage;
      const isKill = target.hp <= 0;
      if (isKill) target.alive = false;

      combatLog.push({
        round,
        attackerName: `[Enemy] ${attacker.name}`,
        targetName: target.name,
        damage,
        targetRemainingHp: Math.max(0, target.hp),
        isKill,
      });
    }
  }

  const unitsRemaining = team.filter((u) => u.alive).length;
  const totalDamageDealt = combatLog
    .filter((e) => !e.attackerName.startsWith('[Enemy]'))
    .reduce((sum, e) => sum + e.damage, 0);

  const totalTeamHp = team.reduce((sum, u) => sum + u.maxHp, 0);
  const remainingHp = team.filter((u) => u.alive).reduce((sum, u) => sum + Math.max(0, u.hp), 0);
  const survivabilityScore = totalTeamHp > 0 ? Math.round((remainingHp / totalTeamHp) * 100) : 0;

  return {
    totalDamageDealt,
    unitsRemaining,
    totalRounds: round,
    combatLog,
    survivabilityScore,
    dpsScore: round > 0 ? Math.round(totalDamageDealt / round) : 0,
  };
}

// Auto-generate a dummy enemy team for solo simulation
export function generateDummyEnemyTeam(teamSlots: TeamSlot[]): TeamSlot[] {
  const filledSlots = teamSlots.filter((s) => s.unit !== null);
  const avgHp =
    filledSlots.reduce((sum, s) => sum + (s.unit?.stats.hp ?? 0), 0) /
    Math.max(filledSlots.length, 1);
  const avgAtk =
    filledSlots.reduce((sum, s) => sum + (s.unit?.stats.attack ?? 0), 0) /
    Math.max(filledSlots.length, 1);

  return [
    {
      row: 0,
      col: 0,
      tier: 'bronze' as const,
      unit: {
        id: 'dummy-1',
        name: 'Training Dummy',
        faction: 'Neutral',
        stars: 1,
        stats: { hp: Math.round(avgHp * 1.2), attack: Math.round(avgAtk * 0.8) },
        abilityDescriptions: { bronze: 'No ability', silver: 'No ability', gold: 'No ability' },
        abilityTrigger: 'deploy' as const,
      },
    },
    {
      row: 0,
      col: 1,
      tier: 'bronze' as const,
      unit: {
        id: 'dummy-2',
        name: 'Training Dummy',
        faction: 'Neutral',
        stars: 1,
        stats: { hp: Math.round(avgHp * 1.2), attack: Math.round(avgAtk * 0.8) },
        abilityDescriptions: { bronze: 'No ability', silver: 'No ability', gold: 'No ability' },
        abilityTrigger: 'deploy' as const,
      },
    },
    {
      row: 0,
      col: 2,
      tier: 'bronze' as const,
      unit: {
        id: 'dummy-3',
        name: 'Training Dummy',
        faction: 'Neutral',
        stars: 1,
        stats: { hp: Math.round(avgHp * 1.2), attack: Math.round(avgAtk * 0.8) },
        abilityDescriptions: { bronze: 'No ability', silver: 'No ability', gold: 'No ability' },
        abilityTrigger: 'deploy' as const,
      },
    },
    {
      row: 1,
      col: 0,
      tier: 'bronze' as const,
      unit: {
        id: 'dummy-4',
        name: 'Training Striker',
        faction: 'Neutral',
        stars: 1,
        stats: { hp: Math.round(avgHp * 0.7), attack: Math.round(avgAtk * 1.1) },
        abilityDescriptions: { bronze: 'No ability', silver: 'No ability', gold: 'No ability' },
        abilityTrigger: 'deploy' as const,
      },
    },
    {
      row: 1,
      col: 1,
      tier: 'bronze' as const,
      unit: {
        id: 'dummy-5',
        name: 'Training Striker',
        faction: 'Neutral',
        stars: 1,
        stats: { hp: Math.round(avgHp * 0.7), attack: Math.round(avgAtk * 1.1) },
        abilityDescriptions: { bronze: 'No ability', silver: 'No ability', gold: 'No ability' },
        abilityTrigger: 'deploy' as const,
      },
    },
    {
      row: 1,
      col: 2,
      tier: 'bronze' as const,
      unit: {
        id: 'dummy-6',
        name: 'Training Striker',
        faction: 'Neutral',
        stars: 1,
        stats: { hp: Math.round(avgHp * 0.7), attack: Math.round(avgAtk * 1.1) },
        abilityDescriptions: { bronze: 'No ability', silver: 'No ability', gold: 'No ability' },
        abilityTrigger: 'deploy' as const,
      },
    },
  ];
}
