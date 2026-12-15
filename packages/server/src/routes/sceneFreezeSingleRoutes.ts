import { Router } from 'express';
import crypto from 'node:crypto';
import type { SceneFreezeDatabase } from '../db/SceneFreezeDatabase';
import {
  parseTimestampHMS,
  formatSecondsToHMS,
  validateSceneFreezeAnswer,
} from '../db/SceneFreezeDatabase';

interface SinglePlayerSession {
  sessionId: string;
  playerName: string;
  totalRounds: number;
  roundDurationSeconds: number;
  currentRound: number;
  score: number;
  correctCount: number;
  stage: 'ENTERING_TIMESTAMP' | 'GUESSING' | 'SHOWING_RESULT' | 'GAME_COMPLETED';
  usedMovieIds: Set<string>;
  currentMovieId: string | null;
  currentRoundToken: string | null;
  videoDurationSeconds: number | null;
  selectedTimestampSeconds: number | null;
  selectedTimestampHms: string | null;
  roundAnswered: boolean;
  roundDeadlineMs: number | null;
  lastReveal: {
    isCorrect: boolean;
    timedOut: boolean;
    submittedGuess: string | null;
    title: string;
    originalTitle: string;
    releaseYear: number;
    director?: string;
    pointsAwarded: number;
  } | null;
}

const singleSessions = new Map<string, SinglePlayerSession>();

function toPublicSingleState(s: SinglePlayerSession, db: SceneFreezeDatabase) {
  const movie = s.currentMovieId ? db.getMovie(s.currentMovieId) : undefined;
  return {
    sessionId: s.sessionId,
    playerName: s.playerName,
    totalRounds: s.totalRounds,
    roundDurationSeconds: s.roundDurationSeconds,
    currentRound: s.currentRound,
    score: s.score,
    correctCount: s.correctCount,
    stage: s.stage,
    finished: s.stage === 'GAME_COMPLETED',
    roundAnswered: s.roundAnswered,
    roundDeadlineMs: s.roundDeadlineMs,
    serverNowMs: Date.now(),
    // Stage 1 (ENTERING_TIMESTAMP): NEVER expose youtubeVideoId until valid timestamp is submitted!
    challenge: movie && s.stage !== 'GAME_COMPLETED'
      ? {
          challengeId: s.currentRoundToken || movie.id,
          movieId: s.stage === 'ENTERING_TIMESTAMP' ? '' : movie.id,
          youtubeVideoId: s.stage === 'ENTERING_TIMESTAMP' ? '' : movie.youtube_video_id,
          timestampSeconds: s.selectedTimestampSeconds,
          timestampHms: s.selectedTimestampHms,
          videoDurationSeconds: s.videoDurationSeconds ?? movie.duration_seconds ?? null,
        }
      : null,
    lastReveal: s.lastReveal,
  };
}

export function createSceneFreezeSingleRouter(db: SceneFreezeDatabase): Router {
  const router = Router();

  function pickNextMovie(session: SinglePlayerSession): boolean {
    const chosen = db.getRandomActiveMovie(session.usedMovieIds);
    if (!chosen) return false;
    session.usedMovieIds.add(chosen.id);
    session.currentMovieId = chosen.id;
    session.currentRoundToken = `sf1_${crypto.randomBytes(5).toString('hex')}`;
    session.videoDurationSeconds = chosen.duration_seconds ?? null;
    session.selectedTimestampSeconds = null;
    session.selectedTimestampHms = null;
    session.roundAnswered = false;
    session.roundDeadlineMs = null;
    session.lastReveal = null;
    session.stage = 'ENTERING_TIMESTAMP';
    return true;
  }

  // Start a solo Scene Freeze match
  router.post('/start', (req, res) => {
    const playerName = String(req.body?.playerName || 'Solo Cinephile').trim().slice(0, 24) || 'Solo Cinephile';
    const totalRounds = Math.min(20, Math.max(1, Number(req.body?.totalRounds || 5)));
    const roundDurationSeconds = Math.min(90, Math.max(15, Number(req.body?.roundDurationSeconds || 30)));

    const sessionId = `sf_solo_${crypto.randomBytes(6).toString('hex')}`;
    const session: SinglePlayerSession = {
      sessionId,
      playerName,
      totalRounds,
      roundDurationSeconds,
      currentRound: 1,
      score: 0,
      correctCount: 0,
      stage: 'ENTERING_TIMESTAMP',
      usedMovieIds: new Set(),
      currentMovieId: null,
      currentRoundToken: null,
      videoDurationSeconds: null,
      selectedTimestampSeconds: null,
      selectedTimestampHms: null,
      roundAnswered: false,
      roundDeadlineMs: null,
      lastReveal: null,
    };

    if (!pickNextMovie(session)) {
      return res.status(400).json({ error: 'No active Malayalam movies are available in the Scene Freeze library.' });
    }

    singleSessions.set(sessionId, session);
    return res.json(toPublicSingleState(session, db));
  });

  // Update live YouTube video duration from player metadata
  router.post('/metadata', (req, res) => {
    const { sessionId, challengeId, durationSeconds } = req.body || {};
    const session = singleSessions.get(String(sessionId || ''));
    if (!session || session.stage === 'GAME_COMPLETED') {
      return res.status(404).json({ error: 'Session not found.' });
    }
    if (challengeId !== session.currentRoundToken) {
      return res.json(toPublicSingleState(session, db));
    }

    const dur = Math.floor(Number(durationSeconds));
    if (Number.isFinite(dur) && dur > 0) {
      session.videoDurationSeconds = dur;
      if (session.currentMovieId) {
        db.updateMovieDuration(session.currentMovieId, dur);
      }
    }
    return res.json(toPublicSingleState(session, db));
  });

  // Validate and accept player-entered HH:MM:SS timestamp for the current round ONLY
  router.post('/submit-timestamp', (req, res) => {
    const { sessionId, challengeId, timestampHms } = req.body || {};
    const session = singleSessions.get(String(sessionId || ''));
    if (!session || session.stage !== 'ENTERING_TIMESTAMP') {
      return res.status(400).json({ error: 'Not currently waiting for a timestamp.' });
    }
    if (challengeId !== session.currentRoundToken) {
      return res.status(409).json({ error: 'Round token mismatch. Please refresh.' });
    }

    const parsed = parseTimestampHMS(String(timestampHms || ''));
    if (parsed.seconds === null) {
      return res.status(400).json({ error: parsed.error || 'Invalid HH:MM:SS timestamp.' });
    }

    const movie = session.currentMovieId ? db.getMovie(session.currentMovieId) : undefined;
    const maxDur = session.videoDurationSeconds ?? movie?.duration_seconds ?? null;

    if (!maxDur || maxDur <= 0) {
      return res.status(400).json({ error: 'Still reading video duration. Please wait a second and try again.' });
    }

    if (parsed.seconds >= maxDur) {
      return res.status(400).json({
        error: `Timestamp exceeds the movie duration (${formatSecondsToHMS(maxDur)}). Please enter an earlier HH:MM:SS timestamp.`,
      });
    }

    session.selectedTimestampSeconds = parsed.seconds;
    session.selectedTimestampHms = formatSecondsToHMS(parsed.seconds);
    session.stage = 'GUESSING';
    // Give buffer while TV seeks; refreshed cleanly when /frame-ready fires
    session.roundDeadlineMs = Date.now() + (session.roundDurationSeconds + 10) * 1000;

    return res.json(toPublicSingleState(session, db));
  });

  // Start exact round countdown once paused frame is visible
  router.post('/frame-ready', (req, res) => {
    const { sessionId, challengeId } = req.body || {};
    const session = singleSessions.get(String(sessionId || ''));
    if (!session || session.stage !== 'GUESSING' || session.roundAnswered) {
      return res.status(400).json({ error: 'Round not ready.' });
    }
    if (challengeId !== session.currentRoundToken) {
      return res.status(409).json({ error: 'Round mismatch.' });
    }
    session.roundDeadlineMs = Date.now() + session.roundDurationSeconds * 1000;
    return res.json(toPublicSingleState(session, db));
  });

  // Skip an unavailable/restricted YouTube video cleanly
  router.post('/skip-unavailable', (req, res) => {
    const { sessionId, challengeId } = req.body || {};
    const session = singleSessions.get(String(sessionId || ''));
    if (!session || session.stage === 'GAME_COMPLETED') {
      return res.status(404).json({ error: 'Session not found.' });
    }
    if (challengeId && session.currentRoundToken !== challengeId) {
      return res.json(toPublicSingleState(session, db));
    }

    if (!pickNextMovie(session)) {
      session.stage = 'GAME_COMPLETED';
      session.currentMovieId = null;
      return res.json({ ...toPublicSingleState(session, db), skippedNotice: 'No more eligible videos left.' });
    }
    return res.json({
      ...toPublicSingleState(session, db),
      skippedNotice: 'Skipped an unavailable YouTube video and loaded a fresh movie.',
    });
  });

  // Submit answer or timeout for current solo round
  router.post('/submit', (req, res) => {
    const { sessionId, challengeId, guess, timedOut } = req.body || {};
    const session = singleSessions.get(String(sessionId || ''));
    if (!session || session.stage === 'GAME_COMPLETED') {
      return res.status(404).json({ error: 'Session not found or already completed.' });
    }
    if (session.stage !== 'GUESSING' || session.roundAnswered) {
      return res.status(400).json({ error: 'Round is not accepting answers right now.' });
    }
    if (challengeId !== session.currentRoundToken) {
      return res.status(409).json({ error: 'Round mismatch — stale submission rejected.' });
    }

    const movie = session.currentMovieId ? db.getMovie(session.currentMovieId) : undefined;
    if (!movie) return res.status(500).json({ error: 'Movie data unavailable.' });

    const cleanGuess = typeof guess === 'string' ? guess.trim() : '';
    const isTimeout = Boolean(timedOut) || (session.roundDeadlineMs !== null && Date.now() > session.roundDeadlineMs + 1500);
    const isCorrect = !isTimeout && cleanGuess.length > 0 && validateSceneFreezeAnswer(cleanGuess, movie);
    const pointsAwarded = isCorrect ? 1 : 0;

    session.roundAnswered = true;
    session.stage = 'SHOWING_RESULT';
    session.score += pointsAwarded;
    if (isCorrect) session.correctCount += 1;

    session.lastReveal = {
      isCorrect,
      timedOut: isTimeout && !cleanGuess,
      submittedGuess: cleanGuess || null,
      title: movie.title,
      originalTitle: movie.original_title,
      releaseYear: movie.release_year,
      director: movie.director,
      pointsAwarded,
    };

    return res.json(toPublicSingleState(session, db));
  });

  // Advance solo session to next turn
  router.post('/next', (req, res) => {
    const { sessionId } = req.body || {};
    const session = singleSessions.get(String(sessionId || ''));
    if (!session) return res.status(404).json({ error: 'Session not found.' });

    if (session.stage === 'GAME_COMPLETED' || session.currentRound >= session.totalRounds) {
      session.stage = 'GAME_COMPLETED';
      session.currentMovieId = null;
      return res.json(toPublicSingleState(session, db));
    }

    session.currentRound += 1;
    if (!pickNextMovie(session)) {
      session.stage = 'GAME_COMPLETED';
      session.currentMovieId = null;
    }

    return res.json(toPublicSingleState(session, db));
  });

  return router;
}
