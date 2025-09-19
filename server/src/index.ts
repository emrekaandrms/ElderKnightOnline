import express from 'express';
import cors from 'cors';
import { heroRouter } from './routes/hero';
import { tavernRouter } from './routes/tavern';
import { combatRouter } from './routes/combat';
import { expeditionRouter } from './routes/expedition';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/hero', heroRouter);
app.use('/tavern', tavernRouter);
app.use('/combat', combatRouter);
app.use('/expeditions', expeditionRouter);

const PORT = process.env.PORT ?? 5174;

app.listen(PORT, () => {
  console.log(`RPG hybrid server running on port ${PORT}`);
});
