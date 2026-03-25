export interface CombatEvent {
  round: number;
  attackerName: string;
  targetName: string;
  damage: number;
  targetRemainingHp: number;
  abilityTriggered?: string;
  isKill: boolean;
}

export interface SimulationResult {
  totalDamageDealt: number;
  unitsRemaining: number;
  totalRounds: number;
  combatLog: CombatEvent[];
  survivabilityScore: number; // 0-100
  dpsScore: number; // total damage / rounds
}
