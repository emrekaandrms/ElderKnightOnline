"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tavernJobs = exports.enemyTemplates = exports.hero = void 0;
exports.hero = {
    id: 'hero-001',
    name: 'Kaelen',
    title: 'Chrono-Templar',
    faction: 'Celestial Order',
    gold: 1250,
    shards: 6,
    stamina: 8,
    maxStamina: 10,
    stats: {
        level: 9,
        might: 18,
        cunning: 12,
        aether: 15,
        resilience: 14,
        critRate: 0.12,
        shield: 20,
        resist: {
            physical: 0.08,
            arcane: 0.1,
            plasma: 0.15,
            holy: 0.2,
            void: -0.05,
        },
    },
    artifacts: [
        {
            id: 'artifact-001',
            name: 'Temporal Splinter',
            slot: 'weapon',
            rarity: 'mythic',
            basePower: 34,
            affinity: 'plasma',
            perks: [
                {
                    id: 'perk-haste',
                    description: '+4 Might while above 50% shield',
                    modify: { might: 4 },
                },
            ],
        },
        {
            id: 'artifact-002',
            name: 'Divine Aegis',
            slot: 'armor',
            rarity: 'rare',
            basePower: 22,
            affinity: 'holy',
            perks: [
                {
                    id: 'perk-shield',
                    description: 'Gain 5 shield at battle start',
                    modify: { shield: 5 },
                },
            ],
        },
    ],
};
exports.enemyTemplates = [
    { id: 'beast-arc', name: 'Arcwyrm Broodling', rank: 3, power: 16, flavor: 'arcane' },
    { id: 'beast-plasma', name: 'Forge Sentience', rank: 4, power: 20, flavor: 'plasma' },
    { id: 'beast-void', name: 'Umbral Seraph', rank: 5, power: 24, flavor: 'void' },
];
exports.tavernJobs = [
    {
        id: 'job-001',
        name: 'Guard the Chrono-Caravan',
        durationMinutes: 45,
        difficulty: 'routine',
        rewardGold: 180,
        rewardXp: 120,
        description: 'Escort merchants ferrying relics through unstable portals.',
    },
    {
        id: 'job-002',
        name: 'Cleanse the Rift Chapel',
        durationMinutes: 90,
        difficulty: 'bold',
        rewardGold: 320,
        rewardXp: 260,
        description: 'Seal void corruption leaking into the city cathedral.',
    },
    {
        id: 'job-003',
        name: 'Smuggle Plasma Coils',
        durationMinutes: 60,
        difficulty: 'reckless',
        rewardGold: 420,
        rewardXp: 310,
        description: 'Forge Syndicate requests discreet transport of off-world tech.',
    },
];
//# sourceMappingURL=data.js.map