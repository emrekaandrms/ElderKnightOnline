import { Router } from 'express';
import { enemyTemplates } from '../data';
import { getHero, modifyHero } from '../state';
import { simulateBattle } from '../systems/combat';

export const combatRouter = Router();

combatRouter.post('/arena/battle', (req, res) => {
  const hero = getHero();
  if (hero.stamina <= 0) {
    return res.status(400).json({ error: 'Hero is exhausted.' });
  }

  const seed = typeof req.body?.seed === 'number' ? req.body.seed : Date.now();
  const enemyId = req.body?.enemyId as string | undefined;
  const enemy = enemyId
    ? enemyTemplates.find((item) => item.id === enemyId)
    : enemyTemplates[Math.floor(Math.random() * enemyTemplates.length)];

  if (!enemy) {
    return res.status(404).json({ error: 'Enemy not found' });
  }

  const result = simulateBattle(hero, enemy, seed);

  const updated = modifyHero((current) => ({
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
