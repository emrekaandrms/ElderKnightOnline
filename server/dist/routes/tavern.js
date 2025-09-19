"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tavernRouter = void 0;
const express_1 = require("express");
const data_1 = require("../data");
const state_1 = require("../state");
exports.tavernRouter = (0, express_1.Router)();
function jobSuccessChance(difficulty) {
    switch (difficulty) {
        case 'routine':
            return 0.95;
        case 'bold':
            return 0.82;
        case 'reckless':
            return 0.7;
        default:
            return 0.8;
    }
}
exports.tavernRouter.get('/jobs', (_req, res) => {
    res.json({ jobs: data_1.tavernJobs, stamina: (0, state_1.getHero)().stamina });
});
exports.tavernRouter.post('/jobs/:id/accept', (req, res) => {
    const job = data_1.tavernJobs.find((j) => j.id === req.params.id);
    if (!job) {
        return res.status(404).json({ error: 'Job not found' });
    }
    const hero = (0, state_1.getHero)();
    if (hero.stamina <= 0) {
        return res.status(400).json({ error: 'Hero is exhausted' });
    }
    const roll = Math.random();
    const success = roll <= jobSuccessChance(job.difficulty);
    const rewardGold = success ? job.rewardGold : Math.round(job.rewardGold * 0.3);
    const rewardXp = success ? job.rewardXp : Math.round(job.rewardXp * 0.2);
    const updated = (0, state_1.modifyHero)((current) => ({
        ...current,
        stamina: current.stamina - 1,
        gold: current.gold + rewardGold,
    }));
    res.json({
        job,
        success,
        roll,
        rewardGold,
        rewardXp,
        hero: updated,
        message: success
            ? 'Job completed! You return with stories and coin.'
            : 'The job went sideways, but you salvaged something.',
    });
});
//# sourceMappingURL=tavern.js.map