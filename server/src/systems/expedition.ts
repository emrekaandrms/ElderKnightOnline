import { nanoid } from "nanoid";
import { enemyTemplates, hero } from "../data";
import type { ExpeditionResult } from "../types";
import { simulateBattle } from "./combat";
import { seededRandom } from "../utils/random";

const ROUTE_TILES = [
  "Shattered Keep",
  "Aether Bloom",
  "Cinder Forge",
  "Crystal Vale",
  "Umbral Gate",
  "Starlit Bastion",
];

export function runExpedition(seed: number = Date.now()): ExpeditionResult {
  if (enemyTemplates.length === 0) {
    throw new Error("No enemies configured");
  }

  const expeditionId = nanoid();
  const rng = seededRandom(seed);
  const stops = 3 + Math.floor(rng() * 2);
  const path: string[] = [];
  const encounterLog = [];

  let totalGold = 0;
  let totalShards = 0;

  for (let i = 0; i < stops; i += 1) {
    const tile = ROUTE_TILES[Math.floor(rng() * ROUTE_TILES.length)] ?? ROUTE_TILES[0]!;
    path.push(tile);
    const enemy = enemyTemplates[Math.floor(rng() * enemyTemplates.length)] ?? enemyTemplates[0]!;
    const battleSeed = Math.floor(rng() * 1000000);
    const battle = simulateBattle(hero, enemy, battleSeed);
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
