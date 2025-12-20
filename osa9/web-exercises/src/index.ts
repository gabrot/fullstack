import express from 'express';
import { calculateBmi } from './utils/bmi';
import { calculateExercises } from './utils/exercises';

const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const height = Number(req.query.height as string);
  const weight = Number(req.query.weight as string);

  if (!req.query.height || !req.query.weight || isNaN(height) || isNaN(weight)) {
    return res.status(400).json({ error: 'malformatted parameters' });
  }

  const bmi = calculateBmi(height, weight);
  return res.json({ weight, height, bmi });
});

app.post('/exercises', (req, res) => {
  const body = req.body as { daily_exercises?: unknown; target?: unknown };

  if (!body.daily_exercises || body.target === undefined) {
    return res.status(400).json({ error: 'parameters missing' });
  }

  if (!Array.isArray(body.daily_exercises) || typeof body.target !== 'number') {
    return res.status(400).json({ error: 'malformatted parameters' });
  }

  const daily = body.daily_exercises.map((d) => Number(d));
  if (daily.some((v) => isNaN(v))) {
    return res.status(400).json({ error: 'malformatted parameters' });
  }

  const result = calculateExercises(daily, body.target as number);
  return res.json(result);
});

const PORT = process.env.PORT || 3003;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
