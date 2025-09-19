"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const hero_1 = require("./routes/hero");
const tavern_1 = require("./routes/tavern");
const combat_1 = require("./routes/combat");
const expedition_1 = require("./routes/expedition");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/hero', hero_1.heroRouter);
app.use('/tavern', tavern_1.tavernRouter);
app.use('/combat', combat_1.combatRouter);
app.use('/expeditions', expedition_1.expeditionRouter);
const PORT = process.env.PORT ?? 5174;
app.listen(PORT, () => {
    console.log(`RPG hybrid server running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map