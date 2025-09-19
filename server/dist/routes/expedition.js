"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expeditionRouter = void 0;
const express_1 = require("express");
const expedition_1 = require("../systems/expedition");
const state_1 = require("../state");
exports.expeditionRouter = (0, express_1.Router)();
exports.expeditionRouter.post('/', (req, res) => {
    const hero = (0, state_1.getHero)();
    if (hero.stamina < 2) {
        return res.status(400).json({ error: 'Not enough stamina for an expedition.' });
    }
    const seed = typeof req.body?.seed === 'number' ? req.body.seed : Date.now();
    const result = (0, expedition_1.runExpedition)(seed);
    const updated = (0, state_1.modifyHero)((current) => ({
        ...current,
        stamina: current.stamina - 2,
        gold: current.gold + result.rewards.gold,
        shards: current.shards + result.rewards.shards,
    }));
    res.json({ result, hero: updated });
});
//# sourceMappingURL=expedition.js.map