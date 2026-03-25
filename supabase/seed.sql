-- Seed data for Mythic Tactics Builder
-- Run this AFTER schema.sql in the Supabase SQL Editor

-- Insert Units
INSERT INTO units (id, name, cost, faction, class, stars, tier, hp, attack, ability_name, ability_description, ability_trigger) VALUES
('athena', 'Athena', 3, 'Olympus', 'Tank', 3, 'silver', 1200, 80, 'Aegis Shield', 'Grants shield to self and taunts enemies for 2 rounds', 'deploy'),
('hercules', 'Hercules', 4, 'Olympus', 'Tank', 4, 'gold', 1500, 120, 'Twelve Labors', 'Gains +50 attack after each slay', 'slay'),
('apollo', 'Apollo', 3, 'Olympus', 'DPS', 3, 'silver', 600, 200, 'Solar Arrow', 'Deals 150% attack damage to the nearest enemy at start of combat', 'startOfCombat'),
('artemis', 'Artemis', 3, 'Olympus', 'DPS', 3, 'silver', 550, 220, 'Moonlit Hunt', 'Attacks the lowest HP enemy instead of nearest', 'startOfCombat'),
('hera', 'Hera', 2, 'Olympus', 'Support', 2, 'bronze', 700, 60, 'Queen''s Blessing', 'Heals all allies for 100 HP at end of each turn', 'endTurn'),
('aphrodite', 'Aphrodite', 2, 'Olympus', 'Support', 2, 'bronze', 650, 50, 'Charm', 'Reduces nearest enemy attack by 30% on deploy', 'deploy'),
('amaterasu', 'Amaterasu', 4, 'Kami', 'DPS', 4, 'gold', 700, 250, 'Divine Light', 'Deals AoE damage to all enemies equal to 80% attack', 'startOfCombat'),
('susanoo', 'Susanoo', 3, 'Kami', 'Tank', 3, 'silver', 1100, 130, 'Storm Guard', 'Gains 200 HP shield when an ally dies', 'demise'),
('tsukuyomi', 'Tsukuyomi', 2, 'Kami', 'Support', 2, 'bronze', 600, 70, 'Moon Veil', 'Grants stealth to backline allies for 1 round on deploy', 'deploy'),
('gilgamesh', 'Gilgamesh', 5, 'Babylon', 'DPS', 5, 'gold', 900, 300, 'Gate of Babylon', 'Attacks all enemies for 60% attack at start of combat', 'startOfCombat'),
('enkidu', 'Enkidu', 3, 'Babylon', 'Tank', 3, 'silver', 1300, 90, 'Chains of Heaven', 'Stuns nearest enemy for 1 round on deploy', 'deploy'),
('ishtar', 'Ishtar', 3, 'Babylon', 'DPS', 3, 'silver', 500, 240, 'Venus Strike', 'Deals double damage to stunned targets', 'startOfCombat'),
('sun_wukong', 'Sun Wukong', 4, 'Shenzou', 'DPS', 4, 'gold', 800, 260, '72 Transformations', 'Creates a clone with 50% stats on deploy', 'deploy'),
('nezha', 'Nezha', 3, 'Shenzou', 'Tank', 3, 'silver', 1050, 140, 'Flaming Wheels', 'Deals 50 damage to adjacent enemies each round', 'endTurn'),
('guanyin', 'Guanyin', 2, 'Shenzou', 'Support', 2, 'bronze', 750, 40, 'Mercy', 'Revives the first ally to die with 30% HP', 'demise'),
('thor', 'Thor', 4, 'Yggdrasil', 'DPS', 4, 'gold', 850, 230, 'Mjolnir Strike', 'Deals 200% attack to single target, 50% to adjacent', 'startOfCombat'),
('odin', 'Odin', 5, 'Yggdrasil', 'Support', 5, 'gold', 1000, 100, 'Allfather''s Wisdom', 'Buffs all allies attack by 20% at start of combat', 'startOfCombat'),
('freya', 'Freya', 3, 'Yggdrasil', 'DPS', 3, 'silver', 580, 210, 'Valkyrie Rush', 'Gains +30 attack for each dead unit on the board', 'slay'),
('anubis', 'Anubis', 3, 'Niles', 'DPS', 3, 'silver', 650, 190, 'Death''s Judgment', 'Instantly kills enemy below 15% HP', 'slay'),
('ra', 'Ra', 4, 'Niles', 'Support', 4, 'gold', 900, 80, 'Solar Rebirth', 'Revives self once with 50% HP upon death', 'reborn'),
('bastet', 'Bastet', 2, 'Niles', 'DPS', 2, 'bronze', 450, 170, 'Feline Agility', 'Attacks twice per round but at 60% damage', 'startOfCombat'),
('sphinx', 'Sphinx', 3, 'Niles', 'Tank', 3, 'silver', 1250, 70, 'Riddle', 'Silences nearest enemy for 2 rounds on deploy', 'deploy'),
('fenrir', 'Fenrir', 3, 'Yggdrasil', 'Tank', 3, 'silver', 1150, 110, 'Devourer', 'Heals for 50% of damage dealt', 'slay'),
('marduk', 'Marduk', 2, 'Babylon', 'Support', 2, 'bronze', 800, 55, 'Order of Creation', 'Grants +100 HP to all allies at start of combat', 'startOfCombat')
ON CONFLICT (id) DO NOTHING;

-- Insert Gods
INSERT INTO gods (id, name, type, skill, synergy_faction) VALUES
('zeus', 'Zeus', 'Offensive', 'Increases all Olympus units'' attack by 25%', 'Olympus'),
('izanagi', 'Izanagi', 'Utility', 'Kami units gain reborn: revive once with 20% HP', 'Kami'),
('tiamat', 'Tiamat', 'Offensive', 'Babylon units deal 30% bonus damage on first attack', 'Babylon'),
('jade_emperor', 'Jade Emperor', 'Defensive', 'Shenzou units gain +200 HP and 10% damage reduction', 'Shenzou'),
('odin_god', 'Odin (God)', 'Utility', 'Yggdrasil units gain +15% attack and heal 50 HP per round', 'Yggdrasil'),
('osiris', 'Osiris', 'Defensive', 'Niles units revive once with 25% HP upon first death', 'Niles'),
('prometheus', 'Prometheus', 'Utility', 'All units gain +10% attack regardless of faction', 'Neutral')
ON CONFLICT (id) DO NOTHING;

-- Insert Synergies
INSERT INTO synergies (id, faction, required_count, bonus_description, bonus_stats) VALUES
('olympus-2', 'Olympus', 2, '+10% attack for all Olympus units', '{"attack": 20, "description": "+10% attack for Olympus units"}'),
('olympus-4', 'Olympus', 4, '+25% attack and +100 HP for all Olympus units', '{"attack": 50, "hp": 100, "description": "+25% attack and +100 HP for Olympus units"}'),
('kami-2', 'Kami', 2, '+15% attack for all Kami units', '{"attack": 25, "description": "+15% attack for Kami units"}'),
('kami-3', 'Kami', 3, '+15% attack and reborn for Kami units', '{"attack": 25, "hp": 150, "description": "+15% attack and reborn for Kami units"}'),
('babylon-2', 'Babylon', 2, '+20% first strike damage for Babylon units', '{"attack": 30, "description": "+20% first strike damage for Babylon units"}'),
('babylon-4', 'Babylon', 4, '+40% attack and stun on first hit for Babylon units', '{"attack": 60, "hp": 50, "description": "+40% attack and stun for Babylon units"}'),
('shenzou-2', 'Shenzou', 2, '+150 HP for all Shenzou units', '{"hp": 150, "description": "+150 HP for Shenzou units"}'),
('shenzou-3', 'Shenzou', 3, '+150 HP and +10% damage reduction for Shenzou units', '{"hp": 200, "attack": 15, "description": "+150 HP and damage reduction for Shenzou units"}'),
('yggdrasil-2', 'Yggdrasil', 2, '+10% attack and heal 30 HP/round for Yggdrasil units', '{"attack": 20, "hp": 50, "description": "+10% attack and healing for Yggdrasil units"}'),
('yggdrasil-4', 'Yggdrasil', 4, '+25% attack and heal 80 HP/round for Yggdrasil units', '{"attack": 50, "hp": 120, "description": "+25% attack and healing for Yggdrasil units"}'),
('niles-2', 'Niles', 2, '+100 HP and lifesteal for Niles units', '{"hp": 100, "description": "+100 HP and lifesteal for Niles units"}'),
('niles-4', 'Niles', 4, '+200 HP and reborn for Niles units', '{"hp": 200, "attack": 30, "description": "+200 HP and reborn for Niles units"}')
ON CONFLICT (id) DO NOTHING;
