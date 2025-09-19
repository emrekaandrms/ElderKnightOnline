import { Router } from 'express';
import { getHero, modifyHero, resetHero } from '../state';

export const heroRouter = Router();

heroRouter.get('/', (_req, res) => {
  res.json(getHero());
});

heroRouter.patch('/', (req, res) => {
  const { name, title } = req.body ?? {};
  const updated = modifyHero((current) => ({
    ...current,
    name: name ?? current.name,
    title: title ?? current.title,
  }));
  res.json(updated);
});

heroRouter.post('/reset', (_req, res) => {
  const hero = resetHero();
  res.json(hero);
});
