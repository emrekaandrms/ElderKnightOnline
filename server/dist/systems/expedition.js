"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runExpedition = runExpedition;
const nanoid_1 = require("nanoid");
const data_1 = require("../data");
const combat_1 = require("./combat");
const random_1 = require("../utils/random");
const ROUTE_TILES = [
    "Shattered Keep",
    "Aether Bloom",
    "Cinder Forge",
    "Crystal Vale",
    "Umbral Gate",
    "Starlit Bastion",
];
function runExpedition(seed = Date.now()) {
    if (data_1.enemyTemplates.length === 0) {
        throw new Error("No enemies configured");
    }
    const expeditionId = (0, nanoid_1.nanoid)();
    const rng = (0, random_1.seededRandom)(seed);
    const stops = 3 + Math.floor(rng() * 2);
    const path = [];
    const encounterLog = [];
    let totalGold = 0;
    let totalShards = 0;
    for (let i = 0; i < stops; i += 1) {
        const tile = ROUTE_TILES[Math.floor(rng() * ROUTE_TILES.length)] ?? ROUTE_TILES[0];
        path.push(tile);
        const enemy = data_1.enemyTemplates[Math.floor(rng() * data_1.enemyTemplates.length)] ?? data_1.enemyTemplates[0];
        const battleSeed = Math.floor(rng() * 1000000);
        const battle = (0, combat_1.simulateBattle)(data_1.hero, enemy, battleSeed);
        encounterLog.push(battle);
        totalGold += enemy.rank * (battle.outcome === "victory" ? 90 : 40);
        totalShards += battle.outcome === "victory" ? 1 : 0;
    }
    const blueprintFound = rng() > 0.55 ? "Luminous Chainsaw" : undefined;
    return {
        expeditionId,
        path,
        rewards: {
            gold: Math.round(totalGold * (1 + rng() * 0.2)),
            shards: totalShards,
            artifactBlueprint: blueprintFound,
        },
        encounterLog,
    };
}
//# sourceMappingURL=expedition.js.map