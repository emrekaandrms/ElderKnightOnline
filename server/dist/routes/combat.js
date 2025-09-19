"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.combatRouter = void 0;
const express_1 = require("express");
const data_1 = require("../data");
const state_1 = require("../state");
const combat_1 = require("../systems/combat");
exports.combatRouter = (0, express_1.Router)();
exports.combatRouter.post('/arena/battle', (req, res) => {
    const hero = (0, state_1.getHero)();
    if (hero.stamina <= 0) {
        return res.status(400).json({ error: 'Hero is exhausted.' });
    }
    const seed = typeof req.body?.seed === 'number' ? req.body.seed : Date.now();
    const enemyId = req.body?.enemyId;
    const enemy = enemyId
        ? data_1.enemyTemplates.find((item) => item.id === enemyId)
        : data_1.enemyTemplates[Math.floor(Math.random() * data_1.enemyTemplates.length)];
    if (!enemy) {
        return res.status(404).json({ error: 'Enemy not found' });
    }
    const result = (0, combat_1.simulateBattle)(hero, enemy, seed);
    const updated = (0, state_1.modifyHero)((current) => ({
        ...current,
        stamina: Math.max(0, current.stamina - 1),
        gold: current.gold + (result.outcome === 'victory' ? 150 : 60),
        shards: current.shards + (result.outcome === 'victory' ? 1 : 0),
    }));
    res.json({
        result,
        hero: updated,
    });
});
//# sourceMappingURL=combat.js.map