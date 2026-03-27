-- Seed data for Mythic Tactics Builder
-- Run this AFTER schema.sql in the Supabase SQL Editor

-- Insert Units
INSERT INTO units (id, name, faction, stars, hp, attack, ability_descriptions, ability_trigger) VALUES
('athena', 'Athena', 'Olympus', 3, 1200, 80, '{"bronze": "Grants a small shield to self for 1 round", "silver": "Grants shield to self and taunts enemies for 2 rounds", "gold": "Grants shield to self and all frontline allies, taunts enemies for 3 rounds"}', 'deploy'),
('hercules', 'Hercules', 'Olympus', 4, 1500, 120, '{"bronze": "Gains +20 attack after each slay", "silver": "Gains +50 attack after each slay", "gold": "Gains +50 attack and +100 HP after each slay"}', 'slay'),
('apollo', 'Apollo', 'Olympus', 3, 600, 200, '{"bronze": "Deals 100% attack damage to the nearest enemy at start of combat", "silver": "Deals 150% attack damage to the nearest enemy at start of combat", "gold": "Deals 200% attack damage to the two nearest enemies at start of combat"}', 'startOfCombat'),
('artemis', 'Artemis', 'Olympus', 3, 550, 220, '{"bronze": "Attacks the lowest HP enemy instead of nearest", "silver": "Attacks the lowest HP enemy with +20% damage", "gold": "Attacks the lowest HP enemy with +40% damage and pierces shields"}', 'startOfCombat'),
('hera', 'Hera', 'Olympus', 2, 700, 60, '{"bronze": "Heals all allies for 50 HP at end of each turn", "silver": "Heals all allies for 100 HP at end of each turn", "gold": "Heals all allies for 150 HP and cleanses debuffs at end of each turn"}', 'endTurn'),
('aphrodite', 'Aphrodite', 'Olympus', 2, 650, 50, '{"bronze": "Reduces nearest enemy attack by 15% on deploy", "silver": "Reduces nearest enemy attack by 30% on deploy", "gold": "Reduces all enemies'' attack by 20% on deploy"}', 'deploy'),
('amaterasu', 'Amaterasu', 'Kami', 4, 700, 250, '{"bronze": "Deals AoE damage to all enemies equal to 50% attack", "silver": "Deals AoE damage to all enemies equal to 80% attack", "gold": "Deals AoE damage to all enemies equal to 100% attack and burns for 2 rounds"}', 'startOfCombat'),
('susanoo', 'Susanoo', 'Kami', 3, 1100, 130, '{"bronze": "Gains 100 HP shield when an ally dies", "silver": "Gains 200 HP shield when an ally dies", "gold": "Gains 300 HP shield and +20 attack when an ally dies"}', 'demise'),
('tsukuyomi', 'Tsukuyomi', 'Kami', 2, 600, 70, '{"bronze": "Grants stealth to one backline ally for 1 round on deploy", "silver": "Grants stealth to all backline allies for 1 round on deploy", "gold": "Grants stealth to all backline allies for 2 rounds on deploy"}', 'deploy'),
('gilgamesh', 'Gilgamesh', 'Babylon', 5, 900, 300, '{"bronze": "Attacks all enemies for 40% attack at start of combat", "silver": "Attacks all enemies for 60% attack at start of combat", "gold": "Attacks all enemies for 80% attack at start of combat and reduces their defense"}', 'startOfCombat'),
('enkidu', 'Enkidu', 'Babylon', 3, 1300, 90, '{"bronze": "Stuns nearest enemy for 1 round on deploy", "silver": "Stuns nearest two enemies for 1 round on deploy", "gold": "Stuns all enemies for 1 round on deploy"}', 'deploy'),
('ishtar', 'Ishtar', 'Babylon', 3, 500, 240, '{"bronze": "Deals 50% bonus damage to stunned targets", "silver": "Deals double damage to stunned targets", "gold": "Deals triple damage to stunned targets"}', 'startOfCombat'),
('sun_wukong', 'Sun Wukong', 'Shenzou', 4, 800, 260, '{"bronze": "Creates a clone with 30% stats on deploy", "silver": "Creates a clone with 50% stats on deploy", "gold": "Creates two clones with 50% stats on deploy"}', 'deploy'),
('nezha', 'Nezha', 'Shenzou', 3, 1050, 140, '{"bronze": "Deals 30 damage to adjacent enemies each round", "silver": "Deals 50 damage to adjacent enemies each round", "gold": "Deals 80 damage to all enemies each round"}', 'endTurn'),
('guanyin', 'Guanyin', 'Shenzou', 2, 750, 40, '{"bronze": "Revives the first ally to die with 15% HP", "silver": "Revives the first ally to die with 30% HP", "gold": "Revives the first two allies to die with 30% HP"}', 'demise'),
('thor', 'Thor', 'Yggdrasil', 4, 850, 230, '{"bronze": "Deals 150% attack to single target", "silver": "Deals 200% attack to single target, 50% to adjacent", "gold": "Deals 250% attack to single target, 100% to adjacent"}', 'startOfCombat'),
('odin', 'Odin', 'Yggdrasil', 5, 1000, 100, '{"bronze": "Buffs all allies attack by 10% at start of combat", "silver": "Buffs all allies attack by 20% at start of combat", "gold": "Buffs all allies attack by 30% and HP by 10% at start of combat"}', 'startOfCombat'),
('freya', 'Freya', 'Yggdrasil', 3, 580, 210, '{"bronze": "Gains +15 attack for each dead unit on the board", "silver": "Gains +30 attack for each dead unit on the board", "gold": "Gains +50 attack for each dead unit on the board"}', 'slay'),
('anubis', 'Anubis', 'Niles', 3, 650, 190, '{"bronze": "Instantly kills enemy below 10% HP", "silver": "Instantly kills enemy below 15% HP", "gold": "Instantly kills enemy below 20% HP"}', 'slay'),
('ra', 'Ra', 'Niles', 4, 900, 80, '{"bronze": "Revives self once with 25% HP upon death", "silver": "Revives self once with 50% HP upon death", "gold": "Revives self once with 75% HP upon death and heals nearby allies"}', 'reborn'),
('bastet', 'Bastet', 'Niles', 2, 450, 170, '{"bronze": "Attacks twice per round but at 50% damage", "silver": "Attacks twice per round at 60% damage", "gold": "Attacks three times per round at 50% damage"}', 'startOfCombat'),
('sphinx', 'Sphinx', 'Niles', 3, 1250, 70, '{"bronze": "Silences nearest enemy for 1 round on deploy", "silver": "Silences nearest enemy for 2 rounds on deploy", "gold": "Silences nearest two enemies for 2 rounds on deploy"}', 'deploy'),
('fenrir', 'Fenrir', 'Yggdrasil', 3, 1150, 110, '{"bronze": "Heals for 25% of damage dealt", "silver": "Heals for 50% of damage dealt", "gold": "Heals for 75% of damage dealt"}', 'slay'),
('marduk', 'Marduk', 'Babylon', 2, 800, 55, '{"bronze": "Grants +50 HP to all allies at start of combat", "silver": "Grants +100 HP to all allies at start of combat", "gold": "Grants +150 HP and +10 attack to all allies at start of combat"}', 'startOfCombat')
ON CONFLICT (id) DO NOTHING;

-- Insert Gods
INSERT INTO gods (id, name, skill, synergy_faction) VALUES
('zeus', 'Zeus', 'Increases all Olympus units'' attack by 25%', 'Olympus'),
('izanagi', 'Izanagi', 'Kami units gain reborn: revive once with 20% HP', 'Kami'),
('tiamat', 'Tiamat', 'Babylon units deal 30% bonus damage on first attack', 'Babylon'),
('jade_emperor', 'Jade Emperor', 'Shenzou units gain +200 HP and 10% damage reduction', 'Shenzou'),
('odin_god', 'Odin (God)', 'Yggdrasil units gain +15% attack and heal 50 HP per round', 'Yggdrasil'),
('osiris', 'Osiris', 'Niles units revive once with 25% HP upon first death', 'Niles'),
('prometheus', 'Prometheus', 'All units gain +10% attack regardless of faction', 'Neutral')
ON CONFLICT (id) DO NOTHING;

-- Synergies table kept empty for now (no synergies in current game version)

-- Insert Recommended Builds (IDs 1-1000000 reserved for recommended)
INSERT INTO shared_builds (id, team_data, god_id, author_name, description, is_recommended) VALUES
('1', '{
  "id": "1",
  "name": "Olympus Frontline",
  "god": {"id": "zeus", "name": "Zeus", "skill": "Increases all Olympus units'' attack by 25%", "synergyFaction": "Olympus"},
  "slots": [
    {"row": 0, "col": 0, "tier": "silver", "unit": {"id": "athena", "name": "Athena", "faction": "Olympus", "stars": 3, "stats": {"hp": 1200, "attack": 80}, "abilityDescriptions": {"bronze": "Grants a small shield to self for 1 round", "silver": "Grants shield to self and taunts enemies for 2 rounds", "gold": "Grants shield to self and all frontline allies, taunts enemies for 3 rounds"}, "abilityTrigger": "deploy"}},
    {"row": 0, "col": 1, "tier": "gold", "unit": {"id": "hercules", "name": "Hercules", "faction": "Olympus", "stars": 4, "stats": {"hp": 1500, "attack": 120}, "abilityDescriptions": {"bronze": "Gains +20 attack after each slay", "silver": "Gains +50 attack after each slay", "gold": "Gains +50 attack and +100 HP after each slay"}, "abilityTrigger": "slay"}},
    {"row": 0, "col": 2, "tier": "bronze", "unit": {"id": "hera", "name": "Hera", "faction": "Olympus", "stars": 2, "stats": {"hp": 700, "attack": 60}, "abilityDescriptions": {"bronze": "Heals all allies for 50 HP at end of each turn", "silver": "Heals all allies for 100 HP at end of each turn", "gold": "Heals all allies for 150 HP and cleanses debuffs at end of each turn"}, "abilityTrigger": "endTurn"}},
    {"row": 1, "col": 0, "tier": "silver", "unit": {"id": "apollo", "name": "Apollo", "faction": "Olympus", "stars": 3, "stats": {"hp": 600, "attack": 200}, "abilityDescriptions": {"bronze": "Deals 100% attack damage to the nearest enemy at start of combat", "silver": "Deals 150% attack damage to the nearest enemy at start of combat", "gold": "Deals 200% attack damage to the two nearest enemies at start of combat"}, "abilityTrigger": "startOfCombat"}},
    {"row": 1, "col": 1, "tier": "silver", "unit": {"id": "artemis", "name": "Artemis", "faction": "Olympus", "stars": 3, "stats": {"hp": 550, "attack": 220}, "abilityDescriptions": {"bronze": "Attacks the lowest HP enemy instead of nearest", "silver": "Attacks the lowest HP enemy with +20% damage", "gold": "Attacks the lowest HP enemy with +40% damage and pierces shields"}, "abilityTrigger": "startOfCombat"}},
    {"row": 1, "col": 2, "tier": "bronze", "unit": {"id": "aphrodite", "name": "Aphrodite", "faction": "Olympus", "stars": 2, "stats": {"hp": 650, "attack": 50}, "abilityDescriptions": {"bronze": "Reduces nearest enemy attack by 15% on deploy", "silver": "Reduces nearest enemy attack by 30% on deploy", "gold": "Reduces all enemies'' attack by 20% on deploy"}, "abilityTrigger": "deploy"}}
  ],
  "synergies": [],
  "createdAt": "2026-01-01T00:00:00.000Z"
}', 'zeus', 'MTB Team', 'Full Olympus lineup with Zeus god. Tanks up front, DPS and support in the back.', true),
('2', '{
  "id": "2",
  "name": "Babylon Burst",
  "god": {"id": "tiamat", "name": "Tiamat", "skill": "Babylon units deal 30% bonus damage on first attack", "synergyFaction": "Babylon"},
  "slots": [
    {"row": 0, "col": 0, "tier": "silver", "unit": {"id": "enkidu", "name": "Enkidu", "faction": "Babylon", "stars": 3, "stats": {"hp": 1300, "attack": 90}, "abilityDescriptions": {"bronze": "Stuns nearest enemy for 1 round on deploy", "silver": "Stuns nearest two enemies for 1 round on deploy", "gold": "Stuns all enemies for 1 round on deploy"}, "abilityTrigger": "deploy"}},
    {"row": 0, "col": 1, "tier": "bronze", "unit": {"id": "marduk", "name": "Marduk", "faction": "Babylon", "stars": 2, "stats": {"hp": 800, "attack": 55}, "abilityDescriptions": {"bronze": "Grants +50 HP to all allies at start of combat", "silver": "Grants +100 HP to all allies at start of combat", "gold": "Grants +150 HP and +10 attack to all allies at start of combat"}, "abilityTrigger": "startOfCombat"}},
    {"row": 0, "col": 2, "tier": "bronze", "unit": null},
    {"row": 1, "col": 0, "tier": "gold", "unit": {"id": "gilgamesh", "name": "Gilgamesh", "faction": "Babylon", "stars": 5, "stats": {"hp": 900, "attack": 300}, "abilityDescriptions": {"bronze": "Attacks all enemies for 40% attack at start of combat", "silver": "Attacks all enemies for 60% attack at start of combat", "gold": "Attacks all enemies for 80% attack at start of combat and reduces their defense"}, "abilityTrigger": "startOfCombat"}},
    {"row": 1, "col": 1, "tier": "silver", "unit": {"id": "ishtar", "name": "Ishtar", "faction": "Babylon", "stars": 3, "stats": {"hp": 500, "attack": 240}, "abilityDescriptions": {"bronze": "Deals 50% bonus damage to stunned targets", "silver": "Deals double damage to stunned targets", "gold": "Deals triple damage to stunned targets"}, "abilityTrigger": "startOfCombat"}},
    {"row": 1, "col": 2, "tier": "bronze", "unit": null}
  ],
  "synergies": [],
  "createdAt": "2026-01-01T00:00:00.000Z"
}', 'tiamat', 'MTB Team', 'Babylon burst comp. Enkidu stuns, Ishtar doubles damage on stunned targets, Gilgamesh AoEs.', true),
('3', '{
  "id": "3",
  "name": "Yggdrasil Sustain",
  "god": {"id": "odin_god", "name": "Odin (God)", "skill": "Yggdrasil units gain +15% attack and heal 50 HP per round", "synergyFaction": "Yggdrasil"},
  "slots": [
    {"row": 0, "col": 0, "tier": "silver", "unit": {"id": "fenrir", "name": "Fenrir", "faction": "Yggdrasil", "stars": 3, "stats": {"hp": 1150, "attack": 110}, "abilityDescriptions": {"bronze": "Heals for 25% of damage dealt", "silver": "Heals for 50% of damage dealt", "gold": "Heals for 75% of damage dealt"}, "abilityTrigger": "slay"}},
    {"row": 0, "col": 1, "tier": "gold", "unit": {"id": "odin", "name": "Odin", "faction": "Yggdrasil", "stars": 5, "stats": {"hp": 1000, "attack": 100}, "abilityDescriptions": {"bronze": "Buffs all allies attack by 10% at start of combat", "silver": "Buffs all allies attack by 20% at start of combat", "gold": "Buffs all allies attack by 30% and HP by 10% at start of combat"}, "abilityTrigger": "startOfCombat"}},
    {"row": 0, "col": 2, "tier": "bronze", "unit": null},
    {"row": 1, "col": 0, "tier": "gold", "unit": {"id": "thor", "name": "Thor", "faction": "Yggdrasil", "stars": 4, "stats": {"hp": 850, "attack": 230}, "abilityDescriptions": {"bronze": "Deals 150% attack to single target", "silver": "Deals 200% attack to single target, 50% to adjacent", "gold": "Deals 250% attack to single target, 100% to adjacent"}, "abilityTrigger": "startOfCombat"}},
    {"row": 1, "col": 1, "tier": "silver", "unit": {"id": "freya", "name": "Freya", "faction": "Yggdrasil", "stars": 3, "stats": {"hp": 580, "attack": 210}, "abilityDescriptions": {"bronze": "Gains +15 attack for each dead unit on the board", "silver": "Gains +30 attack for each dead unit on the board", "gold": "Gains +50 attack for each dead unit on the board"}, "abilityTrigger": "slay"}},
    {"row": 1, "col": 2, "tier": "bronze", "unit": null}
  ],
  "synergies": [],
  "createdAt": "2026-01-01T00:00:00.000Z"
}', 'odin_god', 'MTB Team', 'Yggdrasil sustain comp. Fenrir lifesteal + Odin god healing keeps the team alive while Thor and Freya scale.', true)
ON CONFLICT (id) DO NOTHING;
