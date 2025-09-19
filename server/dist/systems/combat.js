"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulateBattle = simulateBattle;
const random_1 = require("../utils/random");
function computeHeroDamage(hero) {
    const weaponPower = hero.artifacts.reduce((acc, artifact) => acc + artifact.basePower, 0);
    return hero.stats.might * 1.4 + hero.stats.aether * 0.6 + weaponPower * 0.8;
}
function computeEnemyDamage(enemy) {
    return enemy.power * 3.2;
}
function simulateBattle(hero, enemy, seed) {
    const heroBaseDamage = computeHeroDamage(hero);
    const enemyBaseDamage = computeEnemyDamage(enemy);
    const rng = (0, random_1.seededRandom)(seed);
    const heroHpMax = 120 + hero.stats.resilience * 6 + hero.stats.shield;
    let heroHp = heroHpMax;
    const enemyHpMax = 100 + enemy.rank * 35;
    let enemyHp = enemyHpMax;
    const turns = [];
    let round = 1;
    while (heroHp > 0 && enemyHp > 0 && round <= 12) {
        const heroCrit = rng() < hero.stats.critRate;
        const heroDamage = heroBaseDamage * (heroCrit ? 1.8 : 1) * (0.85 + rng() * 0.3);
        enemyHp = Math.max(0, enemyHp - heroDamage);
        turns.push({
            actor: hero.name,
            action: heroCrit ? 'Chrono Strike (Crit)' : 'Chrono Strike',
            value: Math.round(heroDamage),
            target: enemy.name,
            remainingHp: Math.round(enemyHp),
        });
        if (enemyHp <= 0)
            break;
        const resistModifier = 1 - (hero.stats.resist[enemy.flavor] ?? 0);
        const enemyDamage = enemyBaseDamage * resistModifier * (0.6 + rng() * 0.5);
        heroHp = Math.max(0, heroHp - enemyDamage);
        turns.push({
            actor: enemy.name,
            action: 'Rift Assault',
            value: Math.round(enemyDamage),
            target: hero.name,
            remainingHp: Math.round(heroHp),
        });
        round += 1;
    }
    const outcome = enemyHp <= 0 ? 'victory' : 'defeat';
    return {
        seed,
        hero: {
            id: hero.id,
            name: hero.name,
            level: hero.stats.level,
        },
        enemy: {
            id: enemy.id,
            name: enemy.name,
            rank: enemy.rank,
        },
        turns,
        outcome,
    };
}
//# sourceMappingURL=combat.js.map