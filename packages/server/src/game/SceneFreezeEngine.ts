import type {
  Room,
  Player,
  SceneFreezeSettings,
  SceneFreezePublicState,
  SceneFreezeGameState,
  SceneFreezeEventType,
  SceneFreezeMode,
  SceneFreezeDifficultyFilter,
} from '@chitram/shared';
import {
  sceneFreezeDb,
  validateSceneFreezeAnswer,
  type SceneFreezeDatabase,
} from '../db/SceneFreezeDatabase';
import type { SceneFreezeChallengeRecord } from '../db/migrations/001_init_scene_freeze';
import type { GameServer } from '../socket/index';

const VALID_MODES: SceneFreezeMode[] = ['single', 'two-player', 'multiplayer'];
const VALID_DIFFICULTIES: SceneFreezeDifficultyFilter[] = ['easy', 'medium', 'hard', 'mixed'];
const DEFAULT_RESULT_DELAY_MS = 3200;
const DEFAULT_TICK_INTERVAL_MS = 1000;
const DEFAULT_VIDEO_LOAD_TIMEOUT_MS = 15000;

export interface SceneFreezeEngineOptions {
  db?: SceneFreezeDatabase;
  resultDelayMs?: number;
  tickIntervalMs?: number;
  videoLoadTimeoutMs?: number;
}

export interface SceneFreezeAnswerOutcome {
  challengeId: string;
  isCorrect: boolean;
  message: string;
  pointsAwarded: number;
  earlyRejected?: boolean;
}

export class SceneFreezeEngine {
  private timerInterval: NodeJS.Timeout | null = null;
  private autoAdvanceTimer: NodeJS.Timeout | null = null;
  private videoLoadTimer: NodeJS.Timeout | null = null;
  private remainingSeconds = 0;

  private sessionId = '';
  private roundNumber = 0;
  private fsmState: SceneFreezeGameState = 'WAITING_FOR_PLAYERS';
  private playerQueueIds: string[] = [];
  private currentTurnIndex = 0;
  private activePlayerId: string | null = null;

  private usedChallengeIds = new Set<string>();
  private failedChallengeIds = new Set<string>();
  private currentChallenge: SceneFreezeChallengeRecord | null = null;
  private hasAnsweredCurrentChallenge = false;
  private stopped = false;

  private db: SceneFreezeDatabase;
  private resultDelayMs: number;
  private tickIntervalMs: number;
  private videoLoadTimeoutMs: number;

  constructor(
    private room: Room,
    private io: GameServer,
    private settings: SceneFreezeSettings,
    options?: SceneFreezeEngineOptions,
  ) {
    this.db = options?.db ?? sceneFreezeDb;
    this.resultDelayMs = options?.resultDelayMs ?? DEFAULT_RESULT_DELAY_MS;
    this.tickIntervalMs = options?.tickIntervalMs ?? DEFAULT_TICK_INTERVAL_MS;
    this.videoLoadTimeoutMs = options?.videoLoadTimeoutMs ?? DEFAULT_VIDEO_LOAD_TIMEOUT_MS;

    this.settings = {
      mode: VALID_MODES.includes(settings.mode) ? settings.mode : 'multiplayer',
      difficulty: VALID_DIFFICULTIES.includes(settings.difficulty) ? settings.difficulty : 'mixed',
      winningScore: Math.max(1, Math.min(30, Math.round(settings.winningScore || 5))),
      roundDurationSeconds: Math.max(10, Math.min(120, Math.round(settings.roundDurationSeconds || 30))),
      pointsPerCorrect: Math.max(1, Math.min(10, Math.round(settings.pointsPerCorrect || 1))),
    };
    this.room.sceneFreezeSettings = this.settings;
  }

  getSettings(): SceneFreezeSettings {
    return { ...this.settings };
  }

  getSessionId(): string {
    return this.sessionId;
  }

  getRemainingSeconds(): number {
    return this.remainingSeconds;
  }

  getPublicState(): SceneFreezePublicState {
    if (!this.room.sceneFreezeState) {
      return {
        sessionId: this.sessionId,
        roundNumber: 0,
        fsmState: 'WAITING_FOR_PLAYERS',
        mode: this.settings.mode,
        difficulty: this.settings.difficulty,
        winningScore: this.settings.winningScore,
        roundDurationSeconds: this.settings.roundDurationSeconds,
        pointsPerCorrect: this.settings.pointsPerCorrect,
        playerQueueIds: [],
        activePlayerId: null,
        activePlayerName: null,
        currentChallenge: null,
        hasAnsweredCurrentChallenge: false,
        timerDeadlineMs: null,
        lastResult: null,
        winnerId: null,
        winnerName: null,
        skipNotice: null,
      };
    }

    return {
      ...this.room.sceneFreezeState,
      playerQueueIds: [...this.room.sceneFreezeState.playerQueueIds],
    };
  }

  updateSettings(patch: Partial<SceneFreezeSettings>) {
    if (this.room.phase !== 'lobby') return;

    this.settings = {
      mode: patch.mode !== undefined && VALID_MODES.includes(patch.mode) ? patch.mode : this.settings.mode,
      difficulty:
        patch.difficulty !== undefined && VALID_DIFFICULTIES.includes(patch.difficulty)
          ? patch.difficulty
          : this.settings.difficulty,
      winningScore:
        patch.winningScore !== undefined
          ? Math.max(1, Math.min(30, Math.round(patch.winningScore)))
          : this.settings.winningScore,
      roundDurationSeconds:
        patch.roundDurationSeconds !== undefined
          ? Math.max(10, Math.min(120, Math.round(patch.roundDurationSeconds)))
          : this.settings.roundDurationSeconds,
      pointsPerCorrect:
        patch.pointsPerCorrect !== undefined
          ? Math.max(1, Math.min(10, Math.round(patch.pointsPerCorrect)))
          : this.settings.pointsPerCorrect,
    };
    this.room.sceneFreezeSettings = this.settings;
  }

  // ─── Game Lifecycle ─────────────────────────────────────────────────────────

  startGame() {
    this.stopTimers();
    this.stopped = false;
    this.usedChallengeIds.clear();
    this.failedChallengeIds.clear();

    const participants = this.room.players.filter((p) => !p.isHost);
    if (this.settings.mode === 'single') {
      if (participants.length < 1) {
        throw new Error('At least 1 player must join to start Single Player mode.');
      }
    } else if (this.settings.mode === 'two-player') {
      if (participants.length !== 2) {
        throw new Error('Two-Player mode requires exactly 2 joined players.');
      }
    } else {
      if (participants.length < 3 || participants.length > 8) {
        throw new Error('Multiplayer mode requires 3–8 joined players.');
      }
    }

    const eligible = this.db.listChallenges({ difficulty: this.settings.difficulty, activeOnly: true });
    if (eligible.length === 0) {
      throw new Error(
        'No active verified YouTube movie scenes in database. Open Admin to add challenges first.'
      );
    }

    for (const p of this.room.players) {
      p.score = 0;
    }

    this.sessionId = `sf-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.room.sessionId = this.sessionId;
    this.room.phase = 'playing';
    this.roundNumber = 0;
    this.playerQueueIds =
      this.settings.mode === 'single' ? [participants[0].id] : participants.map((p) => p.id);
    this.currentTurnIndex = 0;
    this.activePlayerId = this.playerQueueIds[0] ?? null;

    this.fsmState = 'STARTING_GAME';
    this.initPublicState();
    this.emitLifecycleEvent('game_started', {
      mode: this.settings.mode,
      playerCount: this.playerQueueIds.length,
    });
    this.broadcastRoom();
    this.io.to(this.room.code).emit('game:started', this.getPublicRoom());

    this.selectChallengeForTurn();
  }

  restartGame() {
    this.stopTimers();
    this.startGame();
  }

  private initPublicState() {
    this.room.sceneFreezeState = {
      sessionId: this.sessionId,
      roundNumber: this.roundNumber,
      fsmState: this.fsmState,
      mode: this.settings.mode,
      difficulty: this.settings.difficulty,
      winningScore: this.settings.winningScore,
      roundDurationSeconds: this.settings.roundDurationSeconds,
      pointsPerCorrect: this.settings.pointsPerCorrect,
      playerQueueIds: [...this.playerQueueIds],
      activePlayerId: this.activePlayerId,
      activePlayerName: this.getPlayerName(this.activePlayerId),
      currentChallenge: null,
      hasAnsweredCurrentChallenge: false,
      timerDeadlineMs: null,
      lastResult: null,
      winnerId: null,
      winnerName: null,
      skipNotice: null,
    };
  }

  private selectChallengeForTurn(skipNotice: string | null = null) {
    if (this.stopped || this.room.phase !== 'playing') return;

    this.stopTimers();
    this.hasAnsweredCurrentChallenge = false;
    this.fsmState = 'SELECTING_CHALLENGE';

    const state = this.room.sceneFreezeState!;
    state.fsmState = 'SELECTING_CHALLENGE';
    state.hasAnsweredCurrentChallenge = false;
    state.timerDeadlineMs = null;
    state.lastResult = null;
    state.skipNotice = skipNotice;

    // Pick eligible challenge not in failedChallengeIds and not yet used unless exhausted
    const allEligible = this.db
      .listChallenges({ difficulty: this.settings.difficulty, activeOnly: true })
      .filter((c) => !this.failedChallengeIds.has(c.id));

    if (allEligible.length === 0) {
      // No playable YouTube videos remain -> complete game safely without revealing answers
      state.skipNotice = 'No playable YouTube movie challenges remain (unavailable or embedding disabled).';
      this.completeGame();
      return;
    }

    let pool = allEligible.filter((c) => !this.usedChallengeIds.has(c.id));
    if (pool.length === 0) {
      this.usedChallengeIds.clear();
      pool = allEligible;
    }

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.usedChallengeIds.add(chosen.id);
    this.currentChallenge = chosen;

    if (!skipNotice) {
      this.roundNumber += 1;
    } else if (this.roundNumber === 0) {
      this.roundNumber = 1;
    }

    this.fsmState = 'LOADING_VIDEO';
    state.roundNumber = this.roundNumber;
    state.fsmState = 'LOADING_VIDEO';
    state.activePlayerId = this.activePlayerId;
    state.activePlayerName = this.getPlayerName(this.activePlayerId);
    state.currentChallenge = {
      challengeId: chosen.id,
      youtubeVideoId: chosen.youtube_video_id,
      timestampSeconds: chosen.timestamp_seconds,
      difficulty: chosen.difficulty,
      category: chosen.category,
    };

    this.broadcastState();
    this.emitLifecycleEvent('challenge_selected', {
      challengeId: chosen.id,
      roundNumber: this.roundNumber,
      activePlayerId: this.activePlayerId,
    });
    this.emitLifecycleEvent('video_loading', { challengeId: chosen.id });

    this.armVideoLoadSafetyTimeout(chosen.id);
  }

  // ─── TV Video Lifecycle Synchronization ─────────────────────────────────────

  handleVideoStatus(
    socketId: string,
    payload: {
      sessionId: string;
      challengeId: string;
      status: 'loading' | 'seeking' | 'paused_ready' | 'error';
      errorCode?: number;
    }
  ) {
    const state = this.room.sceneFreezeState;
    if (
      this.stopped ||
      this.room.phase !== 'playing' ||
      !state ||
      !this.currentChallenge ||
      payload.sessionId !== this.sessionId ||
      payload.challengeId !== this.currentChallenge.id
    ) {
      return;
    }

    const sender = this.room.players.find((p) => p.id === socketId);
    if (!sender?.isHost) return;

    if (
      state.fsmState !== 'LOADING_VIDEO' &&
      state.fsmState !== 'SEEKING_TO_TIMESTAMP' &&
      state.fsmState !== 'PREPARING_GUESS'
    ) {
      return;
    }

    if (payload.status === 'loading') {
      this.fsmState = 'LOADING_VIDEO';
      state.fsmState = 'LOADING_VIDEO';
      this.broadcastState();
      return;
    }

    if (payload.status === 'seeking') {
      this.fsmState = 'SEEKING_TO_TIMESTAMP';
      state.fsmState = 'SEEKING_TO_TIMESTAMP';
      this.broadcastState();
      return;
    }

    if (payload.status === 'error') {
      this.clearVideoLoadTimeout();
      this.failedChallengeIds.add(this.currentChallenge.id);
      console.warn(
        `[SceneFreeze:${this.room.code}] YouTube challenge ${this.currentChallenge.id} failed (code ${payload.errorCode ?? 'unknown'}). Skipping without revealing title.`
      );
      this.selectChallengeForTurn(
        'Video unavailable or embedding restricted — skipped automatically to another scene.'
      );
      return;
    }

    if (payload.status === 'paused_ready') {
      this.clearVideoLoadTimeout();
      this.fsmState = 'PREPARING_GUESS';
      state.fsmState = 'PREPARING_GUESS';
      state.skipNotice = null;
      this.broadcastState();
      this.emitLifecycleEvent('video_ready', { challengeId: this.currentChallenge.id });

      // Transition immediately to active GUESSING and start authoritative countdown
      this.fsmState = 'GUESSING';
      state.fsmState = 'GUESSING';
      state.timerDeadlineMs = Date.now() + this.settings.roundDurationSeconds * 1000;
      this.broadcastState();
      this.emitLifecycleEvent('guessing_started', {
        challengeId: this.currentChallenge.id,
        activePlayerId: this.activePlayerId,
        durationSeconds: this.settings.roundDurationSeconds,
      });

      this.startCountdown(this.settings.roundDurationSeconds, () => {
        this.handleGuessTimeout();
      });
    }
  }

  // ─── Answer Submission & Turn Advancement ───────────────────────────────────

  submitAnswer(
    socketId: string,
    rawGuess: string,
    clientSessionId: string,
    clientChallengeId: string
  ): SceneFreezeAnswerOutcome {
    const state = this.room.sceneFreezeState;
    if (
      this.stopped ||
      this.room.phase !== 'playing' ||
      !state ||
      !this.currentChallenge
    ) {
      return {
        challengeId: clientChallengeId,
        isCorrect: false,
        message: 'No active challenge right now.',
        pointsAwarded: 0,
        earlyRejected: true,
      };
    }

    if (clientSessionId !== this.sessionId || clientChallengeId !== this.currentChallenge.id) {
      return {
        challengeId: clientChallengeId,
        isCorrect: false,
        message: 'Challenge session mismatch or round already ended.',
        pointsAwarded: 0,
        earlyRejected: true,
      };
    }

    if (state.fsmState !== 'GUESSING') {
      return {
        challengeId: this.currentChallenge.id,
        isCorrect: false,
        message: 'Wait until the scene frame is paused and guessing begins.',
        pointsAwarded: 0,
        earlyRejected: true,
      };
    }

    if (socketId !== this.activePlayerId) {
      return {
        challengeId: this.currentChallenge.id,
        isCorrect: false,
        message: `It is ${state.activePlayerName ?? 'another player'}'s turn!`,
        pointsAwarded: 0,
        earlyRejected: true,
      };
    }

    if (this.hasAnsweredCurrentChallenge) {
      return {
        challengeId: this.currentChallenge.id,
        isCorrect: false,
        message: 'You already submitted an answer for this scene.',
        pointsAwarded: 0,
        earlyRejected: true,
      };
    }

    const trimmed = rawGuess.trim();
    if (!trimmed) {
      return {
        challengeId: this.currentChallenge.id,
        isCorrect: false,
        message: 'Please enter a movie title before submitting.',
        pointsAwarded: 0,
        earlyRejected: true,
      };
    }

    // Lock challenge & stop countdown immediately (prevents duplicate submissions & race conditions)
    this.hasAnsweredCurrentChallenge = true;
    this.stopTimerInterval();
    this.fsmState = 'VALIDATING_ANSWER';
    state.fsmState = 'VALIDATING_ANSWER';
    state.hasAnsweredCurrentChallenge = true;
    state.timerDeadlineMs = null;
    this.broadcastState();

    this.emitLifecycleEvent('answer_submitted', {
      playerId: socketId,
      challengeId: this.currentChallenge.id,
    });

    const movie = this.db.getMovieById(this.currentChallenge.movie_id);
    if (!movie) {
      this.selectChallengeForTurn('Scene metadata missing — moving to next scene.');
      return {
        challengeId: this.currentChallenge.id,
        isCorrect: false,
        message: 'Challenge unavailable.',
        pointsAwarded: 0,
      };
    }

    const isCorrect = validateSceneFreezeAnswer(trimmed, movie);
    const pointsAwarded = isCorrect ? this.settings.pointsPerCorrect : 0;

    const player = this.room.players.find((p) => p.id === socketId);
    if (player && pointsAwarded > 0) {
      player.score += pointsAwarded;
    }

    this.fsmState = 'SHOWING_RESULT';
    state.fsmState = 'SHOWING_RESULT';
    state.lastResult = {
      isCorrect,
      timedOut: false,
      submittedGuess: trimmed,
      playerId: socketId,
      playerName: player?.name ?? 'Player',
      pointsAwarded,
      title: movie.title,
      originalTitle: movie.original_title,
      releaseYear: movie.release_year,
      director: movie.director,
    };

    const outcome: SceneFreezeAnswerOutcome = {
      challengeId: this.currentChallenge.id,
      isCorrect,
      pointsAwarded,
      message: isCorrect
        ? `Correct! "${movie.original_title}" (+${pointsAwarded} pt${pointsAwarded > 1 ? 's' : ''})`
        : `Incorrect! The movie was "${movie.original_title}".`,
    };

    this.io.to(this.room.code).emit('scene-freeze:answer-result', outcome);
    this.emitLifecycleEvent('answer_result', {
      playerId: socketId,
      isCorrect,
      pointsAwarded,
    });
    if (pointsAwarded > 0) {
      this.emitLifecycleEvent('score_updated', {
        playerId: socketId,
        score: player?.score ?? 0,
      });
    }

    this.broadcastState();
    this.broadcastRoom();

    this.schedulePostResultTransition(player ?? null);
    return outcome;
  }

  private handleGuessTimeout() {
    const state = this.room.sceneFreezeState;
    if (
      this.stopped ||
      this.room.phase !== 'playing' ||
      !state ||
      state.fsmState !== 'GUESSING' ||
      this.hasAnsweredCurrentChallenge ||
      !this.currentChallenge
    ) {
      return;
    }

    this.hasAnsweredCurrentChallenge = true;
    this.stopTimerInterval();

    const movie = this.db.getMovieById(this.currentChallenge.movie_id);
    const activePlayer = this.room.players.find((p) => p.id === this.activePlayerId) ?? null;

    this.fsmState = 'SHOWING_RESULT';
    state.fsmState = 'SHOWING_RESULT';
    state.hasAnsweredCurrentChallenge = true;
    state.timerDeadlineMs = null;
    state.lastResult = {
      isCorrect: false,
      timedOut: true,
      submittedGuess: null,
      playerId: this.activePlayerId ?? '',
      playerName: activePlayer?.name ?? 'Player',
      pointsAwarded: 0,
      title: movie?.title ?? '',
      originalTitle: movie?.original_title ?? '',
      releaseYear: movie?.release_year ?? 0,
      director: movie?.director,
    };

    const outcome: SceneFreezeAnswerOutcome = {
      challengeId: this.currentChallenge.id,
      isCorrect: false,
      pointsAwarded: 0,
      message: `Time's up! The movie was "${movie?.original_title ?? 'Unknown'}".`,
    };

    this.io.to(this.room.code).emit('scene-freeze:answer-result', outcome);
    this.emitLifecycleEvent('answer_result', {
      playerId: this.activePlayerId,
      isCorrect: false,
      timedOut: true,
      pointsAwarded: 0,
    });
    this.broadcastState();

    this.schedulePostResultTransition(activePlayer);
  }

  private schedulePostResultTransition(activePlayer: Player | null) {
    this.stopAutoAdvanceTimer();
    this.autoAdvanceTimer = setTimeout(() => {
      if (this.stopped || this.room.phase !== 'playing') return;

      // Check win / completion condition
      if (this.settings.mode === 'single') {
        if (this.roundNumber >= this.settings.winningScore) {
          this.completeGame();
          return;
        }
      } else if (activePlayer && activePlayer.score >= this.settings.winningScore) {
        this.completeGame();
        return;
      }

      this.advanceToNextTurn();
    }, this.resultDelayMs);
  }

  advanceToNextTurn() {
    const state = this.room.sceneFreezeState;
    if (this.stopped || this.room.phase !== 'playing' || !state) return;

    this.fsmState = 'NEXT_PLAYER';
    state.fsmState = 'NEXT_PLAYER';
    this.broadcastState();

    if (this.playerQueueIds.length > 0) {
      this.currentTurnIndex = (this.currentTurnIndex + 1) % this.playerQueueIds.length;
      this.activePlayerId = this.playerQueueIds[this.currentTurnIndex];
    } else {
      this.activePlayerId = null;
    }

    state.activePlayerId = this.activePlayerId;
    state.activePlayerName = this.getPlayerName(this.activePlayerId);
    this.emitLifecycleEvent('player_turn_changed', {
      activePlayerId: this.activePlayerId,
      activePlayerName: state.activePlayerName,
    });

    this.selectChallengeForTurn();
  }

  private completeGame() {
    this.stopTimers();
    this.fsmState = 'GAME_COMPLETED';
    this.room.phase = 'game-end';

    const participants = this.room.players.filter((p) => !p.isHost);
    const leaderboard = [...participants].sort((a, b) => b.score - a.score);
    const topPlayer = leaderboard[0] ?? null;

    if (this.room.sceneFreezeState) {
      this.room.sceneFreezeState.fsmState = 'GAME_COMPLETED';
      this.room.sceneFreezeState.activePlayerId = null;
      this.room.sceneFreezeState.activePlayerName = null;
      this.room.sceneFreezeState.timerDeadlineMs = null;
      this.room.sceneFreezeState.winnerId = topPlayer?.id ?? null;
      this.room.sceneFreezeState.winnerName = topPlayer?.name ?? null;
    }

    this.broadcastState();
    this.emitLifecycleEvent('game_completed', {
      winnerId: topPlayer?.id ?? null,
      winnerName: topPlayer?.name ?? null,
    });
    this.io.to(this.room.code).emit('game:end', { leaderboard });
    this.broadcastRoom();
  }

  // ─── Reconnection & Cleanup ─────────────────────────────────────────────────

  handlePlayerReconnect(oldSocketId: string, newSocketId: string, _player: Player) {
    this.playerQueueIds = this.playerQueueIds.map((id) => (id === oldSocketId ? newSocketId : id));
    if (this.activePlayerId === oldSocketId) {
      this.activePlayerId = newSocketId;
    }

    if (this.room.sceneFreezeState) {
      this.room.sceneFreezeState.playerQueueIds = [...this.playerQueueIds];
      if (this.room.sceneFreezeState.activePlayerId === oldSocketId) {
        this.room.sceneFreezeState.activePlayerId = newSocketId;
        this.room.sceneFreezeState.activePlayerName = this.getPlayerName(newSocketId);
      }
      if (this.room.sceneFreezeState.winnerId === oldSocketId) {
        this.room.sceneFreezeState.winnerId = newSocketId;
      }
      if (this.room.sceneFreezeState.lastResult?.playerId === oldSocketId) {
        this.room.sceneFreezeState.lastResult.playerId = newSocketId;
      }
    }

    this.io.to(newSocketId).emit('scene-freeze:state', this.getPublicState());
    this.io.to(newSocketId).emit('timer:tick', { remaining: this.remainingSeconds });
  }

  stop() {
    this.stopped = true;
    this.stopTimers();
  }

  destroy() {
    this.stop();
  }

  // ─── Internal Helpers ───────────────────────────────────────────────────────

  private getPlayerName(playerId: string | null): string | null {
    if (!playerId) return null;
    return this.room.players.find((p) => p.id === playerId)?.name ?? null;
  }

  private broadcastState() {
    if (!this.room.sceneFreezeState) return;
    this.io.to(this.room.code).emit('scene-freeze:state', this.getPublicState());
  }

  private emitLifecycleEvent(type: SceneFreezeEventType, detail?: Record<string, unknown>) {
    this.io.to(this.room.code).emit('scene-freeze:event', {
      type,
      sessionId: this.sessionId,
      detail,
    });
  }

  private getPublicRoom() {
    const { currentWord: _cw, ...pub } = this.room;
    return pub;
  }

  private broadcastRoom() {
    this.io.to(this.room.code).emit('room:updated', this.getPublicRoom());
  }

  private startCountdown(durationSeconds: number, onComplete: () => void) {
    this.stopTimerInterval();
    this.remainingSeconds = durationSeconds;
    this.io.to(this.room.code).emit('timer:tick', { remaining: this.remainingSeconds });

    this.timerInterval = setInterval(() => {
      if (this.stopped || this.fsmState !== 'GUESSING') return;
      this.remainingSeconds -= 1;
      this.io
        .to(this.room.code)
        .emit('timer:tick', { remaining: Math.max(0, this.remainingSeconds) });

      if (this.remainingSeconds <= 0) {
        this.stopTimerInterval();
        onComplete();
      }
    }, this.tickIntervalMs);
  }

  private armVideoLoadSafetyTimeout(challengeId: string) {
    this.clearVideoLoadTimeout();
    this.videoLoadTimer = setTimeout(() => {
      if (
        this.stopped ||
        this.room.phase !== 'playing' ||
        !this.currentChallenge ||
        this.currentChallenge.id !== challengeId
      ) {
        return;
      }
      if (
        this.fsmState === 'LOADING_VIDEO' ||
        this.fsmState === 'SEEKING_TO_TIMESTAMP'
      ) {
        this.failedChallengeIds.add(challengeId);
        this.selectChallengeForTurn(
          'Video timed out loading/seeking — skipped cleanly to another scene.'
        );
      }
    }, this.videoLoadTimeoutMs);
  }

  private clearVideoLoadTimeout() {
    if (this.videoLoadTimer) {
      clearTimeout(this.videoLoadTimer);
      this.videoLoadTimer = null;
    }
  }

  private stopTimerInterval() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  private stopAutoAdvanceTimer() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
      this.autoAdvanceTimer = null;
    }
  }

  private stopTimers() {
    this.stopTimerInterval();
    this.stopAutoAdvanceTimer();
    this.clearVideoLoadTimeout();
  }
}
