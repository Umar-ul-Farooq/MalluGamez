import { Router } from 'express';
import {
  validateSceneFreezeAnswer,
  type SceneFreezeDatabase,
} from '../db/SceneFreezeDatabase';
import type { SceneFreezeChallengeRecord, SceneFreezeDifficulty } from '../db/migrations/001_init_scene_freeze';

interface SinglePlayerSession {
  sessionId: string;
  difficulty: SceneFreezeDifficulty | 'mixed';
  totalRounds: number;
  currentRound: number;
  score: number;
  timerSeconds: number;
  usedChallengeIds: Set<string>;
  currentChallenge: SceneFreezeChallengeRecord | null;
  roundAnswered: boolean;
  completed: boolean;
  createdAtMs: number;
}

/**
 * Authoritative backend API for Mode A (Single Player) of Scene Freeze.
 * Ensures secret movie titles and aliases are NEVER sent to the client before submission.
 */
export function createSceneFreezeSingleRouter(db: SceneFreezeDatabase) {
  const router = Router();
  const sessions = new Map<string, SinglePlayerSession>();

  function pickChallenge(session: SinglePlayerSession): SceneFreezeChallengeRecord | null {
    const eligible = db.listChallenges({
      difficulty: session.difficulty,
      activeOnly: true,
    });
    if (eligible.length === 0) return null;

    let unused = eligible.filter((c) => !session.usedChallengeIds.has(c.id));
    if (unused.length === 0) {
      // Only reuse after all eligible challenges in this session were exhausted
      session.usedChallengeIds.clear();
      unused = eligible;
    }
    const chosen = unused[Math.floor(Math.random() * unused.length)];
    session.usedChallengeIds.add(chosen.id);
    return chosen;
  }

  function sanitizeChallenge(c: SceneFreezeChallengeRecord | null) {
    if (!c) return null;
    return {
      challengeId: c.id,
      youtubeVideoId: c.youtube_video_id,
      timestampSeconds: c.timestamp_seconds,
      difficulty: c.difficulty,
      category: c.category ?? null,
    };
  }

  // Cleanup stale single-player sessions (> 6 hours old)
  function cleanupOldSessions() {
    const cutoff = Date.now() - 6 * 60 * 60 * 1000;
    for (const [id, s] of sessions.entries()) {
      if (s.createdAtMs < cutoff) sessions.delete(id);
    }
  }

  router.post('/start', (req, res) => {
    cleanupOldSessions();
    const difficulty: SceneFreezeDifficulty | 'mixed' = ['easy', 'medium', 'hard', 'mixed'].includes(
      req.body?.difficulty
    )
      ? req.body.difficulty
      : 'mixed';
    const totalRounds = Math.max(1, Math.min(30, Number(req.body?.totalRounds) || 5));
    const timerSeconds = Math.max(10, Math.min(120, Number(req.body?.timerSeconds) || 30));

    const eligible = db.listChallenges({ difficulty, activeOnly: true });
    if (eligible.length === 0) {
      res.status(400).json({
        error: 'No active movie scenes found in the database. Add and verify YouTube challenges in Admin first.',
      });
      return;
    }

    const sessionId = `sf1-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const session: SinglePlayerSession = {
      sessionId,
      difficulty,
      totalRounds,
      currentRound: 1,
      score: 0,
      timerSeconds,
      usedChallengeIds: new Set<string>(),
      currentChallenge: null,
      roundAnswered: false,
      completed: false,
      createdAtMs: Date.now(),
    };

    session.currentChallenge = pickChallenge(session);
    sessions.set(sessionId, session);

    res.json({
      sessionId,
      currentRound: session.currentRound,
      totalRounds: session.totalRounds,
      score: session.score,
      timerSeconds: session.timerSeconds,
      challenge: sanitizeChallenge(session.currentChallenge),
      completed: false,
    });
  });

  // Skip an unavailable / non-embeddable YouTube challenge cleanly without revealing its movie
  router.post('/skip-unavailable', (req, res) => {
    const { sessionId, challengeId } = req.body || {};
    const session = sessions.get(String(sessionId || ''));
    if (!session || session.completed) {
      res.status(404).json({ error: 'Active single-player session not found.' });
      return;
    }
    if (!session.currentChallenge || session.currentChallenge.id !== challengeId) {
      res.status(400).json({ error: 'Challenge mismatch.' });
      return;
    }

    const eligible = db.listChallenges({ difficulty: session.difficulty, activeOnly: true });
    const alternatives = eligible.filter((c) => !session.usedChallengeIds.has(c.id));
    if (alternatives.length === 0) {
      session.completed = true;
      session.currentChallenge = null;
      res.json({
        sessionId: session.sessionId,
        currentRound: session.currentRound,
        totalRounds: session.totalRounds,
        score: session.score,
        challenge: null,
        completed: true,
        notice: 'No remaining playable scenes available for this difficulty.',
      });
      return;
    }

    const replacement = alternatives[Math.floor(Math.random() * alternatives.length)];
    session.usedChallengeIds.add(replacement.id);
    session.currentChallenge = replacement;
    session.roundAnswered = false;

    res.json({
      sessionId: session.sessionId,
      currentRound: session.currentRound,
      totalRounds: session.totalRounds,
      score: session.score,
      challenge: sanitizeChallenge(replacement),
      completed: false,
    });
  });

  router.post('/submit', (req, res) => {
    const { sessionId, challengeId, guess, timedOut } = req.body || {};
    const session = sessions.get(String(sessionId || ''));
    if (!session || session.completed) {
      res.status(404).json({ error: 'Active single-player session not found.' });
      return;
    }
    if (!session.currentChallenge || session.currentChallenge.id !== challengeId) {
      res.status(400).json({ error: 'Challenge ID mismatch.' });
      return;
    }
    if (session.roundAnswered) {
      res.status(409).json({ error: 'Submission already recorded for this challenge.' });
      return;
    }

    const movie = db.getMovieById(session.currentChallenge.movie_id);
    if (!movie) {
      res.status(500).json({ error: 'Movie record missing for challenge.' });
      return;
    }

    session.roundAnswered = true;
    const isCorrect = !timedOut && typeof guess === 'string' && validateSceneFreezeAnswer(guess, movie);
    if (isCorrect) {
      session.score += 1;
    }

    res.json({
      sessionId: session.sessionId,
      challengeId: session.currentChallenge.id,
      isCorrect,
      pointsAwarded: isCorrect ? 1 : 0,
      score: session.score,
      reveal: {
        title: movie.title,
        originalTitle: movie.original_title,
        releaseYear: movie.release_year,
        director: movie.director,
      },
    });
  });

  router.post('/next', (req, res) => {
    const { sessionId } = req.body || {};
    const session = sessions.get(String(sessionId || ''));
    if (!session) {
      res.status(404).json({ error: 'Single-player session not found.' });
      return;
    }

    if (session.currentRound >= session.totalRounds) {
      session.completed = true;
      session.currentChallenge = null;
      res.json({
        sessionId: session.sessionId,
        currentRound: session.currentRound,
        totalRounds: session.totalRounds,
        score: session.score,
        challenge: null,
        completed: true,
      });
      return;
    }

    session.currentRound += 1;
    session.roundAnswered = false;
    session.currentChallenge = pickChallenge(session);

    res.json({
      sessionId: session.sessionId,
      currentRound: session.currentRound,
      totalRounds: session.totalRounds,
      score: session.score,
      challenge: sanitizeChallenge(session.currentChallenge),
      completed: false,
    });
  });

  return router;
}
