"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.heroRouter = void 0;
const express_1 = require("express");
const state_1 = require("../state");
exports.heroRouter = (0, express_1.Router)();
exports.heroRouter.get('/', (_req, res) => {
    res.json((0, state_1.getHero)());
});
exports.heroRouter.patch('/', (req, res) => {
    const { name, title } = req.body ?? {};
    const updated = (0, state_1.modifyHero)((current) => ({
        ...current,
        name: name ?? current.name,
        title: title ?? current.title,
    }));
    res.json(updated);
});
exports.heroRouter.post('/reset', (_req, res) => {
    const hero = (0, state_1.resetHero)();
    res.json(hero);
});
//# sourceMappingURL=hero.js.map