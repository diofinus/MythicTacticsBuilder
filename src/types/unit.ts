export type Faction =
  | 'Kami'
  | 'Babylon'
  | 'Olympus'
  | 'Shenzou'
  | 'Yggdrasil'
  | 'Niles'
  | 'Neutral';

export type UnitClass = 'Tank' | 'DPS' | 'Support';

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

export interface Ability {
  name: string;
  description: string;
  trigger: AbilityTrigger;
}

export interface UnitStats {
  hp: number;
  attack: number;
}

export interface Unit {
  id: string;
  name: string;
  cost: number;
  faction: Faction;
  class: UnitClass;
  stars: number;
  tier: UnitTier;
  stats: UnitStats;
  ability: Ability;
  imageUrl?: string;
}
