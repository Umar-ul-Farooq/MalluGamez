import crypto from 'node:crypto';
import type {
  Player,
  Room,
  RoomPublicState,
  SceneFreezeEventType,
  SceneFreezeGameState,
  SceneFreezePublicState,
  SceneFreezeRevealResult,
  SceneFreezeSettings,
} from '@chitram/shared';
import type { GameServer } from '../socket';
import {
  sceneFreezeDb,
  parseTimestampHMS,
  formatSecondsToHMS,
  validateSceneFreezeAnswer,
  type SceneFreezeMovieRecord,
} from '../db/SceneFreezeDatabase';

export class SceneFreezeEngine {
  private room: Room;
  private io: GameServer;
  private settings: SceneFreezeSettings;

  private sessionId: string;
  private roundNumber = 0;
  private fsmState: SceneFreezeGameState = 'WAITING_FOR_PLAYERS';
  private playerQueueIds: string[] = [];
  private activeQueueIdx = 0;
  private activePlayerId: string | null = null;

  private usedMovieIds = new Set<string>();
  private currentMovie: SceneFreezeMovieRecord | null = null;
  private currentChallengeToken: string | null = null;
  private videoDurationSeconds: number | null = null;
  private selectedTimestampSeconds: number | null = null;
  private selectedTimestampHms: string | null = null;

  private roundAnswered = false;
  private timerDeadlineMs: number | null = null;
  private lastResult: SceneFreezeRevealResult | null = null;
  private winnerId: string | null = null;
  private winnerName: string | null = null;
  private skipNotice: string | null = null;

  private metadataWaitTimer: NodeJS.Timeout | null = null;
  private seekFallbackTimer: NodeJS.Timeout | null = null;
  private roundTimer: NodeJS.Timeout | null = null;
  private tickInterval: NodeJS.Timeout | null = null;
  private nextTurnTimer: NodeJS.Timeout | null = null;
  private transitionTimer: NodeJS.Timeout | null = null;

  private consecutiveErrors = 0;
  private stopped = false;

  constructor(room: Room, io: GameServer, settings: SceneFreezeSettings) {
    this.room = room;
    this.io = io;
    this.settings = { ...settings };
    this.sessionId = `sf_${crypto.randomBytes(6).toString('hex')}`;
  }

  getSessionId(): string {
    return this.sessionId;
  }

  stop(): void {
    this.stopped = true;
    this.clearAllTimers();
    this.clearSecretMovieOnAllClients();
  }

  private clearAllTimers(): void {
    if (this.metadataWaitTimer) { clearTimeout(this.metadataWaitTimer); this.metadataWaitTimer = null; }
    if (this.seekFallbackTimer) { clearTimeout(this.seekFallbackTimer); this.seekFallbackTimer = null; }
    if (this.roundTimer) { clearTimeout(this.roundTimer); this.roundTimer = null; }
    if (this.tickInterval) { clearInterval(this.tickInterval); this.tickInterval = null; }
    if (this.nextTurnTimer) { clearTimeout(this.nextTurnTimer); this.nextTurnTimer = null; }
    if (this.transitionTimer) { clearTimeout(this.transitionTimer); this.transitionTimer = null; }
  }

  private isOnline(p: Player): boolean {
    return p.isOnline !== false;
  }

  private getNonHostPlayers(): Player[] {
    return this.room.players.filter((p) => !p.isHost && this.isOnline(p));
  }

  private isOpponentJudgedRound(): boolean {
    if (this.settings.mode === 'single') return false;
    return this.room.players.some(
      (p) => !p.isHost && this.isOnline(p) && p.id !== this.activePlayerId,
    );
  }

  private emitRoomUpdated(): void {
    const pubState = this.getPublicState();
    this.room.sceneFreezeState = pubState;
    const payload: RoomPublicState = {
      code: this.room.code,
      gameType: this.room.gameType,
      phase: this.room.phase,
      players: this.room.players,
      settings: this.room.settings,
      sceneFreezeSettings: this.settings,
      sceneFreezeState: pubState,
      currentRound: this.room.currentRound,
      currentDrawerId: this.room.currentDrawerId,
      sessionId: this.room.sessionId,
      hostToken: this.room.hostToken,
    };
    this.io.to(this.room.code).emit('room:updated', payload);
  }

  private emitEvent(type: SceneFreezeEventType, detail?: Record<string, unknown>): void {
    if (this.stopped) return;
    this.io.to(this.room.code).emit('scene-freeze:event', {
      type,
      sessionId: this.sessionId,
      detail,
    });
  }

  private clearSecretMovieOnAllClients(): void {
    this.io.to(this.room.code).emit('scene-freeze:secret-movie', null);
  }

  private emitSecretMovieToOpponents(): void {
    if (!this.currentMovie || !this.currentChallengeToken || !this.isOpponentJudgedRound()) {
      this.clearSecretMovieOnAllClients();
      return;
    }

    const secretPayload = {
      challengeId: this.currentChallengeToken,
      title: this.currentMovie.title,
      originalTitle: this.currentMovie.original_title,
      releaseYear: this.currentMovie.release_year,
    };

    for (const player of this.room.players) {
      if (!this.isOnline(player)) continue;
      if (player.isHost || player.id === this.activePlayerId) {
        this.io.to(player.id).emit('scene-freeze:secret-movie', null);
      } else {
        this.io.to(player.id).emit('scene-freeze:secret-movie', secretPayload);
      }
    }
  }

  updateSettings(partial: Partial<SceneFreezeSettings>): void {
    if (this.fsmState !== 'WAITING_FOR_PLAYERS') return;

    if (partial.mode && ['single', 'two-player', 'multiplayer'].includes(partial.mode)) {
      this.settings.mode = partial.mode;
    }
    if (partial.difficulty && ['easy', 'medium', 'hard', 'mixed'].includes(partial.difficulty)) {
      this.settings.difficulty = partial.difficulty;
    }
    if (partial.winningScore !== undefined) {
      const ws = Number(partial.winningScore);
      if (Number.isFinite(ws)) this.settings.winningScore = Math.min(20, Math.max(1, Math.round(ws)));
    }
    if (partial.roundDurationSeconds !== undefined) {
      const rd = Number(partial.roundDurationSeconds);
      if (Number.isFinite(rd)) this.settings.roundDurationSeconds = Math.min(90, Math.max(15, Math.round(rd)));
    }
    if (partial.pointsPerCorrect !== undefined) {
      const ppc = Number(partial.pointsPerCorrect);
      if (Number.isFinite(ppc)) this.settings.pointsPerCorrect = Math.min(10, Math.max(1, Math.round(ppc)));
    }

    this.room.sceneFreezeSettings = { ...this.settings };
  }

  startGame(): void {
    const joined = this.getNonHostPlayers();

    if (this.settings.mode === 'single') {
      if (joined.length === 0) {
        const tvHost = this.room.players.find((p) => p.isHost);
        if (!tvHost) throw new Error('No players available in room.');
        this.playerQueueIds = [tvHost.id];
      } else {
        this.playerQueueIds = [joined[0].id];
      }
    } else if (this.settings.mode === 'two-player') {
      if (joined.length < 2) {
        throw new Error('Two-Player mode needs 2 players to join via QR code or room code.');
      }
      this.playerQueueIds = joined.slice(0, 2).map((p) => p.id);
    } else {
      if (joined.length < 2) {
        throw new Error('Multiplayer mode needs at least 2 players to join (supports up to 8 players).');
      }
      this.playerQueueIds = joined.slice(0, 8).map((p) => p.id);
    }

    for (const p of this.room.players) {
      p.score = 0;
    }

    this.room.phase = 'playing';
    this.room.currentRound = 1;
    this.roundNumber = 1;
    this.activeQueueIdx = 0;
    this.activePlayerId = this.playerQueueIds[0] || null;
    this.usedMovieIds.clear();
    this.consecutiveErrors = 0;
    this.winnerId = null;
    this.winnerName = null;
    this.lastResult = null;
    this.skipNotice = null;
    this.fsmState = 'STARTING_GAME';

    this.emitEvent('game_started', { mode: this.settings.mode, playerCount: this.playerQueueIds.length });
    this.emitRoomUpdated();
    this.broadcastState();

    this.transitionTimer = setTimeout(() => {
      this.beginTurn();
    }, 350);
  }

  private beginTurn(): void {
    if (this.stopped || this.fsmState === 'GAME_COMPLETED') return;
    this.clearAllTimers();
    this.clearSecretMovieOnAllClients();

    const activePlayer = this.room.players.find((p) => p.id === this.activePlayerId);
    if (!activePlayer) {
      const next = this.findNextConnectedPlayerId();
      if (!next) {
        this.completeGame();
        return;
      }
      this.activePlayerId = next;
    }

    const chosenMovie = sceneFreezeDb.getRandomActiveMovie(this.usedMovieIds);
    if (!chosenMovie) {
      this.skipNotice = 'No active Malayalam movies in the library.';
      this.completeGame();
      return;
    }

    this.usedMovieIds.add(chosenMovie.id);
    this.currentMovie = chosenMovie;
    this.currentChallengeToken = `sfc_${crypto.randomBytes(5).toString('hex')}`;
    this.videoDurationSeconds = chosenMovie.duration_seconds ?? null;
    this.selectedTimestampSeconds = null;
    this.selectedTimestampHms = null;
    this.roundAnswered = false;
    this.timerDeadlineMs = null;
    this.lastResult = null;

    // Stage 1: Wait for active player to submit HH:MM:SS BEFORE sending videoId or loading YouTube iframe on TV
    this.fsmState = 'ENTERING_TIMESTAMP';
    this.emitEvent('challenge_selected', { challengeId: this.currentChallengeToken });
    this.emitEvent('timestamp_requested', {
      challengeId: this.currentChallengeToken,
      activePlayerId: this.activePlayerId,
    });
    this.broadcastState();
  }

  handleVideoStatus(
    socketId: string,
    payload: {
      sessionId: string;
      challengeId: string;
      status: 'loading' | 'metadata_ready' | 'seeking' | 'paused_ready' | 'error';
      durationSeconds?: number;
      errorCode?: number;
    },
  ): void {
    if (this.stopped) return;
    const sender = this.room.players.find((p) => p.id === socketId);
    if (!sender?.isHost) return;
    if (payload.sessionId !== this.sessionId) return;
    if (!this.currentChallengeToken || payload.challengeId !== this.currentChallengeToken) return;

    if (payload.status === 'error') {
      this.skipUnavailableChallenge(`YouTube playback restricted (code ${payload.errorCode ?? 'unknown'}).`);
      return;
    }

    if (payload.status === 'metadata_ready') {
      if (payload.durationSeconds && payload.durationSeconds > 0 && this.currentMovie) {
        const dur = Math.floor(payload.durationSeconds);
        this.videoDurationSeconds = dur;
        sceneFreezeDb.updateMovieDuration(this.currentMovie.id, dur);

        // If admin-added movie had no cached duration and player's timestamp exceeded actual duration,
        // return to Stage 1 cleanly without revealing the frame!
        if (
          this.fsmState === 'SEEKING_TO_TIMESTAMP'
          && this.selectedTimestampSeconds !== null
          && this.selectedTimestampSeconds >= dur
        ) {
          if (this.seekFallbackTimer) { clearTimeout(this.seekFallbackTimer); this.seekFallbackTimer = null; }
          const maxHms = formatSecondsToHMS(dur);
          this.selectedTimestampSeconds = null;
          this.selectedTimestampHms = null;
          this.fsmState = 'ENTERING_TIMESTAMP';
          if (this.activePlayerId) {
            this.io.to(this.activePlayerId).emit('scene-freeze:timestamp-error', {
              challengeId: this.currentChallengeToken,
              message: `Timestamp exceeds video duration (${maxHms}). Please enter an earlier HH:MM:SS timestamp.`,
              maxDurationHms: maxHms,
            });
          }
          this.broadcastState();
          return;
        }
      }
      return;
    }

    if (payload.status === 'seeking' && this.fsmState === 'SEEKING_TO_TIMESTAMP') {
      return;
    }

    if (payload.status === 'paused_ready') {
      if (this.seekFallbackTimer) {
        clearTimeout(this.seekFallbackTimer);
        this.seekFallbackTimer = null;
      }
      if (this.fsmState === 'SEEKING_TO_TIMESTAMP' || this.fsmState === 'PREPARING_GUESS') {
        this.consecutiveErrors = 0;
        this.skipNotice = null;
        this.enterGuessingState();
      }
    }
  }

  submitTimestamp(
    socketId: string,
    timestampHms: string,
    sessionId: string,
    challengeId: string,
  ): { accepted: boolean; message?: string } {
    if (this.stopped) return { accepted: false, message: 'Game session stopped.' };
    if (sessionId !== this.sessionId || challengeId !== this.currentChallengeToken) {
      return { accepted: false, message: 'Stale round token.' };
    }
    if (this.fsmState !== 'ENTERING_TIMESTAMP') {
      return { accepted: false, message: 'Not waiting for a timestamp right now.' };
    }
    if (socketId !== this.activePlayerId) {
      return { accepted: false, message: 'Only the active turn player can enter the timestamp.' };
    }

    const parsed = parseTimestampHMS(timestampHms);
    if (parsed.seconds === null) {
      const msg = parsed.error || 'Please enter a valid HH:MM:SS timestamp (e.g. 00:42:15).';
      this.io.to(socketId).emit('scene-freeze:timestamp-error', {
        challengeId,
        message: msg,
        maxDurationHms: this.videoDurationSeconds ? formatSecondsToHMS(this.videoDurationSeconds) : undefined,
      });
      return { accepted: false, message: msg };
    }

    const maxDuration = this.videoDurationSeconds ?? this.currentMovie?.duration_seconds ?? null;
    if (maxDuration && maxDuration > 0 && parsed.seconds >= maxDuration) {
      const maxHms = formatSecondsToHMS(maxDuration);
      const msg = `Timestamp exceeds video duration (${maxHms}). Please enter an earlier HH:MM:SS timestamp.`;
      this.io.to(socketId).emit('scene-freeze:timestamp-error', {
        challengeId,
        message: msg,
        maxDurationHms: maxHms,
      });
      return { accepted: false, message: msg };
    }

    this.selectedTimestampSeconds = parsed.seconds;
    this.selectedTimestampHms = formatSecondsToHMS(parsed.seconds);
    this.fsmState = 'SEEKING_TO_TIMESTAMP';
    this.emitEvent('timestamp_accepted', {
      challengeId,
      timestampHms: this.selectedTimestampHms,
    });
    this.broadcastState();

    // Do NOT reveal frame or start guessing timer if YouTube fails; wait for TV paused_ready
    // Safety fallback only if player stays stuck in seeking after 12s
    this.seekFallbackTimer = setTimeout(() => {
      if (this.fsmState === 'SEEKING_TO_TIMESTAMP' || this.fsmState === 'PREPARING_GUESS') {
        this.skipUnavailableChallenge('Timed out preparing the movie scene.');
      }
    }, 12000);

    return { accepted: true };
  }

  private skipUnavailableChallenge(reason: string): void {
    this.clearAllTimers();
    this.clearSecretMovieOnAllClients();
    this.consecutiveErrors += 1;
    this.skipNotice = `${reason} Selecting another movie...`;

    if (this.consecutiveErrors >= 6) {
      this.skipNotice = 'Unable to load an embeddable YouTube movie right now.';
      this.completeGame();
      return;
    }

    // Stay behind Stage 2 black screen while selecting another eligible movie;
    // keep player's timestamp if valid for the new movie, otherwise return cleanly to Stage 1
    const nextMovie = sceneFreezeDb.getRandomActiveMovie(this.usedMovieIds);
    if (!nextMovie) {
      this.completeGame();
      return;
    }

    this.usedMovieIds.add(nextMovie.id);
    this.currentMovie = nextMovie;
    this.currentChallengeToken = `sfc_${crypto.randomBytes(5).toString('hex')}`;
    this.videoDurationSeconds = nextMovie.duration_seconds ?? null;

    if (
      this.selectedTimestampSeconds !== null
      && (!this.videoDurationSeconds || this.selectedTimestampSeconds < this.videoDurationSeconds)
    ) {
      this.fsmState = 'SEEKING_TO_TIMESTAMP';
      this.broadcastState();
      this.seekFallbackTimer = setTimeout(() => {
        if (this.fsmState === 'SEEKING_TO_TIMESTAMP' || this.fsmState === 'PREPARING_GUESS') {
          this.skipUnavailableChallenge('Timed out preparing the replacement movie scene.');
        }
      }, 12000);
    } else {
      this.selectedTimestampSeconds = null;
      this.selectedTimestampHms = null;
      this.fsmState = 'ENTERING_TIMESTAMP';
      this.broadcastState();
    }
  }

  private enterGuessingState(): void {
    if (this.stopped) return;
    if (this.seekFallbackTimer) { clearTimeout(this.seekFallbackTimer); this.seekFallbackTimer = null; }

    this.fsmState = 'PREPARING_GUESS';
    this.emitEvent('video_ready', { challengeId: this.currentChallengeToken });

    this.fsmState = 'GUESSING';
    const durationMs = this.settings.roundDurationSeconds * 1000;
    this.timerDeadlineMs = Date.now() + durationMs;

    this.emitEvent('guessing_started', {
      challengeId: this.currentChallengeToken,
      activePlayerId: this.activePlayerId,
      deadlineMs: this.timerDeadlineMs,
    });

    this.emitSecretMovieToOpponents();
    this.broadcastState();

    this.roundTimer = setTimeout(() => {
      this.handleTimeout();
    }, durationMs);

    this.tickInterval = setInterval(() => {
      if (!this.timerDeadlineMs || this.fsmState !== 'GUESSING') return;
      const remaining = Math.max(0, Math.ceil((this.timerDeadlineMs - Date.now()) / 1000));
      this.io.to(this.room.code).emit('timer:tick', { remaining });
    }, 1000);
  }

  judgeAnswer(
    socketId: string,
    isCorrect: boolean,
    sessionId: string,
    challengeId: string,
  ): { accepted: boolean; message: string } {
    if (this.stopped) return { accepted: false, message: 'Game session stopped.' };
    if (sessionId !== this.sessionId || challengeId !== this.currentChallengeToken) {
      return { accepted: false, message: 'Stale round event ignored.' };
    }
    if (this.fsmState !== 'GUESSING' || this.roundAnswered) {
      return { accepted: false, message: 'This turn is no longer open for judging.' };
    }
    if (!this.isOpponentJudgedRound()) {
      return { accepted: false, message: 'Single-player mode validates typed answers automatically.' };
    }

    const sender = this.room.players.find((p) => p.id === socketId);
    if (!sender || sender.isHost || socketId === this.activePlayerId) {
      return { accepted: false, message: 'Only opposing players can judge the active player’s spoken answer.' };
    }

    if (!this.currentMovie || !this.activePlayerId) {
      return { accepted: false, message: 'Active round state unavailable.' };
    }

    const activePlayer = this.room.players.find((p) => p.id === this.activePlayerId);
    const judgeLabel = isCorrect
      ? `Confirmed correct by ${sender.name}`
      : `Marked incorrect by ${sender.name}`;

    this.resolveRound(Boolean(isCorrect), false, judgeLabel, activePlayer);
    return { accepted: true, message: judgeLabel };
  }

  submitAnswer(
    socketId: string,
    guess: string,
    sessionId: string,
    challengeId: string,
  ): {
    earlyRejected?: boolean;
    challengeId: string;
    isCorrect: boolean;
    message: string;
    pointsAwarded: number;
  } {
    if (this.stopped || sessionId !== this.sessionId || challengeId !== (this.currentChallengeToken || '')) {
      return {
        earlyRejected: true,
        challengeId,
        isCorrect: false,
        message: 'Stale or invalid game session.',
        pointsAwarded: 0,
      };
    }

    if (this.isOpponentJudgedRound()) {
      return {
        earlyRejected: true,
        challengeId,
        isCorrect: false,
        message: 'Tell your answer aloud! Opponents confirm Correct or Incorrect on their phones.',
        pointsAwarded: 0,
      };
    }

    if (this.fsmState !== 'GUESSING' || this.roundAnswered) {
      return {
        earlyRejected: true,
        challengeId,
        isCorrect: false,
        message: 'This question has already closed.',
        pointsAwarded: 0,
      };
    }

    if (socketId !== this.activePlayerId) {
      return {
        earlyRejected: true,
        challengeId,
        isCorrect: false,
        message: 'Wait for your turn!',
        pointsAwarded: 0,
      };
    }

    const cleanGuess = (guess || '').trim();
    if (!cleanGuess) {
      return {
        earlyRejected: true,
        challengeId,
        isCorrect: false,
        message: 'Please type a movie title first.',
        pointsAwarded: 0,
      };
    }

    if (!this.currentMovie) {
      return {
        earlyRejected: true,
        challengeId,
        isCorrect: false,
        message: 'Movie record missing.',
        pointsAwarded: 0,
      };
    }

    const isCorrect = validateSceneFreezeAnswer(cleanGuess, this.currentMovie);
    const activePlayer = this.room.players.find((p) => p.id === this.activePlayerId);
    this.resolveRound(isCorrect, false, cleanGuess, activePlayer);

    return {
      earlyRejected: false,
      challengeId,
      isCorrect,
      message: isCorrect ? 'Correct!' : 'Incorrect!',
      pointsAwarded: isCorrect ? this.settings.pointsPerCorrect : 0,
    };
  }

  private resolveRound(
    isCorrect: boolean,
    timedOut: boolean,
    submittedGuess: string | null,
    activePlayer?: Player,
  ): void {
    if (!this.currentMovie || !this.activePlayerId) return;
    this.roundAnswered = true;
    this.clearAllTimers();
    this.clearSecretMovieOnAllClients();

    this.fsmState = 'VALIDATING_ANSWER';
    this.emitEvent('answer_submitted', { challengeId: this.currentChallengeToken, playerId: this.activePlayerId });

    const pointsAwarded = isCorrect ? this.settings.pointsPerCorrect : 0;
    if (isCorrect && activePlayer) {
      activePlayer.score += pointsAwarded;
    }

    const playerName = activePlayer?.name || 'Player';
    this.lastResult = {
      isCorrect,
      timedOut,
      submittedGuess,
      playerId: this.activePlayerId,
      playerName,
      pointsAwarded,
      title: this.currentMovie.title,
      originalTitle: this.currentMovie.original_title,
      releaseYear: this.currentMovie.release_year,
      director: this.currentMovie.director,
    };

    this.fsmState = 'SHOWING_RESULT';
    this.emitEvent('answer_result', { isCorrect, pointsAwarded, playerId: this.activePlayerId });
    if (pointsAwarded > 0) {
      this.emitEvent('score_updated', { playerId: this.activePlayerId, newScore: activePlayer?.score ?? 0 });
    }

    if (this.currentChallengeToken) {
      this.io.to(this.room.code).emit('scene-freeze:answer-result', {
        challengeId: this.currentChallengeToken,
        isCorrect,
        message: isCorrect
          ? `${playerName} scored +${pointsAwarded}!`
          : timedOut
            ? `Time's up! Movie was ${this.currentMovie.title}.`
            : `Incorrect! Movie was ${this.currentMovie.title}.`,
        pointsAwarded,
      });
    }

    this.emitRoomUpdated();
    this.broadcastState();

    this.nextTurnTimer = setTimeout(() => {
      this.advanceToNextTurn();
    }, 4200);
  }

  private handleTimeout(): void {
    if (this.fsmState !== 'GUESSING' || this.roundAnswered || !this.currentMovie) return;
    const activePlayer = this.room.players.find((p) => p.id === this.activePlayerId);
    this.resolveRound(false, true, null, activePlayer);
  }

  advanceToNextTurn(): void {
    if (this.stopped || this.fsmState === 'GAME_COMPLETED') return;
    if (this.nextTurnTimer) {
      clearTimeout(this.nextTurnTimer);
      this.nextTurnTimer = null;
    }

    const topScorer = this.room.players
      .filter((p) => this.playerQueueIds.includes(p.id))
      .find((p) => p.score >= this.settings.winningScore);

    if (topScorer) {
      this.completeGame();
      return;
    }

    if (this.settings.mode === 'single' && this.roundNumber >= Math.max(5, this.settings.winningScore)) {
      this.completeGame();
      return;
    }

    this.fsmState = 'NEXT_PLAYER';
    this.roundNumber += 1;
    this.room.currentRound = this.roundNumber;

    const nextId = this.findNextConnectedPlayerId();
    if (!nextId) {
      this.completeGame();
      return;
    }

    this.activePlayerId = nextId;
    this.emitEvent('player_turn_changed', {
      activePlayerId: this.activePlayerId,
      roundNumber: this.roundNumber,
    });
    this.beginTurn();
  }

  private findNextConnectedPlayerId(): string | null {
    if (this.playerQueueIds.length === 0) return null;
    for (let step = 1; step <= this.playerQueueIds.length; step++) {
      const idx = (this.activeQueueIdx + step) % this.playerQueueIds.length;
      const pid = this.playerQueueIds[idx];
      const player = this.room.players.find((p) => p.id === pid && this.isOnline(p));
      if (player) {
        this.activeQueueIdx = idx;
        return pid;
      }
    }
    return null;
  }

  private completeGame(): void {
    this.clearAllTimers();
    this.clearSecretMovieOnAllClients();
    this.fsmState = 'GAME_COMPLETED';
    this.room.phase = 'game-end';

    const participants = this.room.players
      .filter((p) => this.playerQueueIds.includes(p.id))
      .sort((a, b) => b.score - a.score);

    const top = participants[0];
    this.winnerId = top?.id ?? null;
    this.winnerName = top?.name ?? null;

    this.emitEvent('game_completed', {
      winnerId: this.winnerId,
      winnerName: this.winnerName,
      scores: participants.map((p) => ({ id: p.id, name: p.name, score: p.score })),
    });

    this.emitRoomUpdated();
    this.broadcastState();
  }

  restartGame(): void {
    this.clearAllTimers();
    this.clearSecretMovieOnAllClients();
    this.sessionId = `sf_${crypto.randomBytes(6).toString('hex')}`;
    this.roundNumber = 0;
    this.fsmState = 'WAITING_FOR_PLAYERS';
    this.currentMovie = null;
    this.currentChallengeToken = null;
    this.videoDurationSeconds = null;
    this.selectedTimestampSeconds = null;
    this.selectedTimestampHms = null;
    this.lastResult = null;
    this.winnerId = null;
    this.winnerName = null;
    this.skipNotice = null;
    this.room.phase = 'lobby';
    this.room.currentRound = 1;
    for (const p of this.room.players) {
      p.score = 0;
    }

    this.emitRoomUpdated();
    this.broadcastState();
  }

  handlePlayerReconnect(oldSocketId: string, newSocketId: string, player: Player): void {
    const idx = this.playerQueueIds.indexOf(oldSocketId);
    if (idx !== -1) {
      this.playerQueueIds[idx] = newSocketId;
    }
    if (this.activePlayerId === oldSocketId) {
      this.activePlayerId = newSocketId;
    }
    if (this.lastResult && this.lastResult.playerId === oldSocketId) {
      this.lastResult.playerId = newSocketId;
    }
    if (this.winnerId === oldSocketId) {
      this.winnerId = newSocketId;
    }

    this.io.to(newSocketId).emit('scene-freeze:state', this.getPublicState());

    if (
      this.fsmState === 'GUESSING'
      && this.isOpponentJudgedRound()
      && !player.isHost
      && newSocketId !== this.activePlayerId
      && this.currentMovie
      && this.currentChallengeToken
    ) {
      this.io.to(newSocketId).emit('scene-freeze:secret-movie', {
        challengeId: this.currentChallengeToken,
        title: this.currentMovie.title,
        originalTitle: this.currentMovie.original_title,
        releaseYear: this.currentMovie.release_year,
      });
    } else {
      this.io.to(newSocketId).emit('scene-freeze:secret-movie', null);
    }

    this.broadcastState();
  }

  getPublicState(): SceneFreezePublicState {
    const activePlayer = this.room.players.find((p) => p.id === this.activePlayerId);
    const hideSecret = this.fsmState !== 'SHOWING_RESULT' && this.fsmState !== 'GAME_COMPLETED';
    const revealData = hideSecret ? this.lastResult : this.lastResult;

    // Stage 1 (ENTERING_TIMESTAMP): NEVER expose youtubeVideoId to TV or phones yet!
    const exposeVideo =
      this.fsmState !== 'WAITING_FOR_PLAYERS'
      && this.fsmState !== 'STARTING_GAME'
      && this.fsmState !== 'SELECTING_CHALLENGE'
      && this.fsmState !== 'LOADING_VIDEO'
      && this.fsmState !== 'ENTERING_TIMESTAMP';

    return {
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
      activePlayerName: activePlayer?.name ?? null,
      currentChallenge: this.currentMovie && this.currentChallengeToken && this.fsmState !== 'GAME_COMPLETED'
        ? {
            challengeId: this.currentChallengeToken,
            movieId: exposeVideo ? this.currentMovie.id : '',
            youtubeVideoId: exposeVideo ? this.currentMovie.youtube_video_id : '',
            timestampSeconds: this.selectedTimestampSeconds,
            timestampHms: this.selectedTimestampHms,
            videoDurationSeconds: this.videoDurationSeconds ?? this.currentMovie.duration_seconds ?? null,
          }
        : null,
      hasAnsweredCurrentChallenge: this.roundAnswered,
      timerDeadlineMs: this.timerDeadlineMs,
      serverNowMs: Date.now(),
      lastResult: revealData,
      winnerId: this.winnerId,
      winnerName: this.winnerName,
      skipNotice: this.skipNotice,
    };
  }

  private broadcastState(): void {
    if (this.stopped) return;
    const pub = this.getPublicState();
    this.room.sceneFreezeState = pub;
    this.io.to(this.room.code).emit('scene-freeze:state', pub);
  }
}
