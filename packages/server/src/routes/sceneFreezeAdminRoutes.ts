import { Router, type Request, type Response, type NextFunction } from 'express';
import type { SceneFreezeDatabase } from '../db/SceneFreezeDatabase';

function requireAdminPasscode(req: Request, res: Response, next: NextFunction) {
  const configured = (process.env.ADMIN_PASSCODE || '').trim();
  if (!configured) {
    next();
    return;
  }
  const provided = String(req.headers['x-admin-passcode'] || '');
  if (provided !== configured) {
    res.status(401).json({ error: 'Invalid or missing admin passcode.' });
    return;
  }
  next();
}

export function createSceneFreezeAdminRouter(db: SceneFreezeDatabase) {
  const router = Router();

  // Public safe stats (no movie titles or secrets exposed)
  router.get('/stats', (_req, res) => {
    res.json(db.getStats());
  });

  // Tells UI whether ADMIN_PASSCODE is required
  router.get('/admin/auth-status', (req, res) => {
    const configured = (process.env.ADMIN_PASSCODE || '').trim();
    const provided = String(req.headers['x-admin-passcode'] || '');
    res.json({
      requiresPasscode: Boolean(configured),
      authorized: !configured || provided === configured,
    });
  });

  router.use('/admin', requireAdminPasscode);

  // List all Malayalam movies and their associated challenges
  router.get('/admin/movies', (_req, res) => {
    res.json({
      movies: db.listMovies(),
      migrations: db.getMigrations(),
    });
  });

  // Create movie
  router.post('/admin/movies', (req, res) => {
    try {
      const movie = db.createMovie(req.body);
      res.status(201).json({ movie });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // Update movie
  router.put('/admin/movies/:id', (req, res) => {
    try {
      const movie = db.updateMovie(req.params.id, req.body);
      res.json({ movie });
    } catch (err: any) {
      res.status(err.message === 'Movie not found.' ? 404 : 400).json({ error: err.message });
    }
  });

  // Delete movie + its challenges
  router.delete('/admin/movies/:id', (req, res) => {
    const deleted = db.deleteMovie(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Movie not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Create challenge for a movie
  router.post('/admin/challenges', (req, res) => {
    try {
      const challenge = db.createChallenge(req.body);
      res.status(201).json({ challenge });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // Update challenge
  router.put('/admin/challenges/:id', (req, res) => {
    try {
      const challenge = db.updateChallenge(req.params.id, req.body);
      res.json({ challenge });
    } catch (err: any) {
      res.status(err.message === 'Challenge not found.' ? 404 : 400).json({ error: err.message });
    }
  });

  // Toggle active/inactive
  router.patch('/admin/challenges/:id/toggle', (req, res) => {
    try {
      const challenge = db.toggleChallenge(req.params.id);
      res.json({ challenge });
    } catch (err: any) {
      res.status(err.message === 'Challenge not found.' ? 404 : 400).json({ error: err.message });
    }
  });

  // Delete challenge
  router.delete('/admin/challenges/:id', (req, res) => {
    const deleted = db.deleteChallenge(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Challenge not found.' });
      return;
    }
    res.json({ ok: true });
  });

  return router;
}
