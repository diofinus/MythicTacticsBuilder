export type Faction =
  | 'Kami'
  | 'Babylon'
  | 'Olympus'
  | 'Shenzou'
  | 'Yggdrasil'
  | 'Niles'
  | 'Neutral';

export type UnitTier = 'bronze' | 'silver' | 'gold';

export type AbilityTrigger =
  | 'deploy'
  | 'slay'
  | 'reborn'
  | 'sell'
  | 'buy'
  | 'endTurn'
  | 'startOfCombat'
  | 'demise';

export interface AbilityDescriptions {
  bronze: string;
  silver: string;
  gold: string;
}

export interface UnitStats {
  hp: number;
  attack: number;
}

export interface Unit {
  id: string;
  name: string;
  faction: Faction;
  stars: number;
  stats: UnitStats;
  abilityDescriptions: AbilityDescriptions;
  abilityTrigger: AbilityTrigger;
  imageUrl?: string;
}
