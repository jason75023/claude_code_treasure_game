import { Router, Response } from 'express';
import db from '../db';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, (req: AuthRequest, res: Response): void => {
  const { score, outcome } = req.body;

  if (typeof score !== 'number' || !['win', 'loss', 'tie'].includes(outcome)) {
    res.status(400).json({ error: 'Invalid score or outcome' });
    return;
  }

  try {
    const result = db
      .prepare('INSERT INTO game_scores (user_id, score, outcome) VALUES (?, ?, ?)')
      .run(req.user!.userId, score, outcome);

    const saved = db.prepare('SELECT * FROM game_scores WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(saved);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/me', requireAuth, (req: AuthRequest, res: Response): void => {
  try {
    const scores = db
      .prepare('SELECT id, score, outcome, saved_at FROM game_scores WHERE user_id = ? ORDER BY saved_at DESC')
      .all(req.user!.userId);
    res.json({ scores });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
