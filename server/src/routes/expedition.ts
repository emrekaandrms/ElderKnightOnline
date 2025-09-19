import { Router } from 'express';
import { runExpedition } from '../systems/expedition';
import { getHero, modifyHero } from '../state';

export const expeditionRouter = Router();

expeditionRouter.post('/', (req, res) => {
  const hero = getHero();
  if (hero.stamina < 2) {
    return res.status(400).json({ error: 'Not enough stamina for an expedition.' });
  }
  const seed = typeof req.body?.seed === 'number' ? req.body.seed : Date.now();
  const result = runExpedition(seed);
  const updated = modifyHero((current) => ({
    ...current,
    stamina: current.stamina - 2,
    gold: current.gold + result.rewards.gold,
    shards: current.shards + result.rewards.shards,
  }));
  res.json({ result, hero: updated });
});
