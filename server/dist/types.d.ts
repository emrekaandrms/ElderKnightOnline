export type DamageFlavor = 'physical' | 'arcane' | 'plasma' | 'holy' | 'void';
export interface HeroStats {
    level: number;
    might: number;
    cunning: number;
    aether: number;
    resilience: number;
    critRate: number;
    shield: number;
    resist: Record<DamageFlavor, number>;
}
export interface ArtifactPerk {
    id: string;
    description: string;
    modify: Partial<HeroStats>;
}
export interface Artifact {
    id: string;
    name: string;
    slot: 'weapon' | 'armor' | 'trinket';
    rarity: 'common' | 'rare' | 'mythic' | 'relic';
    basePower: number;
    affinity: DamageFlavor;
    perks: ArtifactPerk[];
}
export interface Hero {
    id: string;
    name: string;
    title: string;
    faction: string;
    stats: HeroStats;
    artifacts: Artifact[];
    stamina: number;
    maxStamina: number;
    gold: number;
    shards: number;
}
export interface Enemy {
    id: string;
    name: string;
    rank: number;
    power: number;
    flavor: DamageFlavor;
}
export interface BattleTurnEntry {
    actor: string;
    action: string;
    value: number;
    target: string;
    remainingHp: number;
}
export interface BattleLog {
    seed: number;
    hero: HeroSummary;
    enemy: EnemySummary;
    turns: BattleTurnEntry[];
    outcome: 'victory' | 'defeat';
}
export interface HeroSummary {
    id: string;
    name: string;
    level: number;
}
export interface EnemySummary {
    id: string;
    name: string;
    rank: number;
}
export interface TavernJob {
    id: string;
    name: string;
    durationMinutes: number;
    difficulty: 'routine' | 'bold' | 'reckless';
    rewardGold: number;
    rewardXp: number;
    description: string;
}
export interface ExpeditionResult {
    expeditionId: string;
    path: string[];
    rewards: {
        gold: number;
        shards: number;
        artifactBlueprint?: string;
    };
    encounterLog: BattleLog[];
}
//# sourceMappingURL=types.d.ts.map