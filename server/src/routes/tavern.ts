import { Router } from 'express';
import { tavernJobs } from '../data';
import { getHero, modifyHero } from '../state';

export const tavernRouter = Router();

function jobSuccessChance(difficulty: 'routine' | 'bold' | 'reckless'): number {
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

tavernRouter.get('/jobs', (_req, res) => {
  res.json({ jobs: tavernJobs, stamina: getHero().stamina });
});

tavernRouter.post('/jobs/:id/accept', (req, res) => {
  const job = tavernJobs.find((j) => j.id === req.params.id);
  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }
  const hero = getHero();
  if (hero.stamina <= 0) {
    return res.status(400).json({ error: 'Hero is exhausted' });
  }

  const roll = Math.random();
  const success = roll <= jobSuccessChance(job.difficulty);
  const rewardGold = success ? job.rewardGold : Math.round(job.rewardGold * 0.3);
  const rewardXp = success ? job.rewardXp : Math.round(job.rewardXp * 0.2);

  const updated = modifyHero((current) => ({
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
