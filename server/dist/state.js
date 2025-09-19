"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHero = getHero;
exports.modifyHero = modifyHero;
exports.resetHero = resetHero;
const data_1 = require("./data");
let heroState = JSON.parse(JSON.stringify(data_1.hero));
function getHero() {
    return heroState;
}
function modifyHero(updater) {
    heroState = updater(heroState);
    return heroState;
}
function resetHero() {
    heroState = JSON.parse(JSON.stringify(data_1.hero));
    return heroState;
}
//# sourceMappingURL=state.js.map