import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SceneFreezePublicState } from '@chitram/shared';
import { getSocket } from '../lib/socket';
import { useGameStore } from '../store/gameStore';

function formatSecs(secs?: number | null): string {
  if (!secs || secs <= 0) return '—';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export default function SceneFreezeMobileScreen() {
  const navigate = useNavigate();
  const { room, myId, sceneFreezeState, reset } = useGameStore();
  const sfState: SceneFreezePublicState | undefined = sceneFreezeState ?? room?.sceneFreezeState;

  const [timestampInput, setTimestampInput] = useState('00:30:00');
  const [timestampError, setTimestampError] = useState('');
  const [guess, setGuess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [secretMovie, setSecretMovie] = useState<{
    challengeId: string;
    title: string;
    originalTitle: string;
    releaseYear: number;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setTimestampError('');
    setGuess('');
    setSubmitting(false);
    setSecretMovie(null);
  }, [sfState?.currentChallenge?.challengeId]);

  useEffect(() => {
    const sock = getSocket();
    const onTsError = (payload: { challengeId: string; message: string }) => {
      setSubmitting(false);
      setTimestampError(payload.message);
    };
    const onSecretMovie = (payload: {
      challengeId: string;
      title: string;
      originalTitle: string;
      releaseYear: number;
    } | null) => {
      setSecretMovie(payload);
    };
    const onRoomReset = () => {
      setSecretMovie(null);
      reset();
      navigate('/');
    };

    sock.on('scene-freeze:timestamp-error', onTsError);
    sock.on('scene-freeze:secret-movie', onSecretMovie);
    sock.on('room:reset', onRoomReset);
    return () => {
      sock.off('scene-freeze:timestamp-error', onTsError);
      sock.off('scene-freeze:secret-movie', onSecretMovie);
      sock.off('room:reset', onRoomReset);
    };
  }, [navigate, reset]);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (!sfState || sfState.fsmState !== 'GUESSING' || !sfState.timerDeadlineMs) {
      setCountdown(0);
      return;
    }

    const remMs = sfState.serverNowMs
      ? Math.max(0, sfState.timerDeadlineMs - sfState.serverNowMs)
      : Math.max(0, sfState.timerDeadlineMs - Date.now());
    const localDeadline = Date.now() + remMs;

    const tick = () => {
      setCountdown(Math.max(0, Math.ceil((localDeadline - Date.now()) / 1000)));
    };
    tick();
    timerRef.current = setInterval(tick, 250);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [sfState?.fsmState, sfState?.timerDeadlineMs]);

  if (!room) {
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white flex items-center justify-center p-6">
        <p className="text-white/60 text-center">Connecting to Scene Freeze room…</p>
      </div>
    );
  }

  const sock = getSocket();
  const me = room.players.find((p) => p.id === myId);
  const joinedPlayers = room.players.filter((p) => !p.isHost);

  if (room.phase === 'lobby' || !sfState || sfState.fsmState === 'WAITING_FOR_PLAYERS') {
    const mode = sfState?.mode ?? room.sceneFreezeSettings?.mode ?? 'multiplayer';
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white p-6 flex flex-col justify-center max-w-md mx-auto">
        <div className="bg-white/5 border border-white/15 rounded-3xl p-6 space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center mx-auto text-3xl">
            🎬
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-amber-300 font-extrabold">Room {room.code}</p>
            <h1 className="text-2xl font-black mt-1">Scene Freeze Lobby</h1>
            <p className="text-xs text-white/60 mt-1">
              Joined as <span className="font-bold text-white">{me?.name || 'Player'}</span> • Mode:{' '}
              <span className="uppercase text-amber-200 font-bold">{mode}</span>
            </p>
          </div>

          <div className="rounded-2xl bg-black/40 border border-white/10 p-4 text-left text-xs text-white/75 space-y-2">
            <p className="font-bold text-amber-300">How this works:</p>
            <p>1. On your turn, enter any <span className="font-mono text-white">HH:MM:SS</span> timestamp.</p>
            <p>2. TV freezes an actual Malayalam movie scene at that timestamp.</p>
            <p>3. Say the movie name aloud! Opponents verify Correct / Incorrect on their phones.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {joinedPlayers.map((p) => (
              <span key={p.id} className={`px-3 py-1 rounded-full text-xs font-bold border ${p.id === myId ? 'bg-amber-400/20 border-amber-400 text-amber-200' : 'bg-black/35 border-white/10 text-white/75'}`}>
                {p.name}
              </span>
            ))}
          </div>

          <p className="text-xs text-white/50 animate-pulse">Waiting for host to start on TV…</p>
        </div>
      </div>
    );
  }

  const isMyTurn = sfState.activePlayerId === myId;
  const nonHostOpponentsExist = sfState.mode !== 'single'
    && room.players.some((p) => !p.isHost && p.isOnline !== false && p.id !== sfState.activePlayerId);
  const sortedPlayers = room.players
    .filter((p) => sfState.playerQueueIds.includes(p.id) || !p.isHost)
    .sort((a, b) => b.score - a.score);

  function handleSubmitTimestamp(e: React.FormEvent) {
    e.preventDefault();
    if (!sfState?.currentChallenge || !timestampInput.trim()) return;
    setTimestampError('');
    setSubmitting(true);
    sock.emit('scene-freeze:submit-timestamp', {
      sessionId: sfState.sessionId,
      challengeId: sfState.currentChallenge.challengeId,
      timestampHms: timestampInput.trim(),
    });
    setTimeout(() => setSubmitting(false), 1200);
  }

  function handleJudge(isCorrect: boolean) {
    if (!sfState?.currentChallenge || submitting) return;
    setSubmitting(true);
    sock.emit('scene-freeze:judge-answer', {
      sessionId: sfState.sessionId,
      challengeId: sfState.currentChallenge.challengeId,
      isCorrect,
    });
  }

  function handleSubmitSingleGuess(e: React.FormEvent) {
    e.preventDefault();
    if (!guess.trim() || !sfState?.currentChallenge || submitting) return;
    setSubmitting(true);
    sock.emit('scene-freeze:submit-answer', {
      guess: guess.trim(),
      sessionId: sfState.sessionId,
      challengeId: sfState.currentChallenge.challengeId,
    });
  }

  if (sfState.fsmState === 'GAME_COMPLETED') {
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white p-5 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full bg-white/5 border border-amber-400/25 rounded-3xl p-6 space-y-5 text-center">
          <div className="text-5xl">🏆</div>
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-300 font-bold">Game Over</p>
            <h1 className="text-2xl font-black mt-1">
              👑 {sfState.winnerName ? `${sfState.winnerName} Wins!` : 'Finished!'}
            </h1>
          </div>
          <div className="space-y-2 text-left">
            {sortedPlayers.map((p, idx) => (
              <div
                key={p.id}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl border ${p.id === myId ? 'bg-amber-400/15 border-amber-400' : 'bg-black/35 border-white/10'}`}
              >
                <span className="font-bold text-sm">#{idx + 1} {p.name}</span>
                <span className="font-black text-amber-300">{p.score} pts</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => { reset(); navigate('/'); }}
            className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 font-bold text-sm"
          >
            🏠 Return Home
          </button>
        </div>
      </div>
    );
  }

  const maxDurHms = formatSecs(sfState.currentChallenge?.videoDurationSeconds);

  return (
    <div className="min-h-screen bg-[#0c0a09] text-white p-5 flex flex-col justify-between gap-5 max-w-md mx-auto">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-amber-300 font-extrabold">
            🎬 Scene Freeze • Turn #{sfState.roundNumber}
          </p>
          <p className="text-sm font-bold text-white mt-0.5">
            {me?.name || 'Player'} <span className="text-amber-300">({me?.score ?? 0} pts)</span>
          </p>
        </div>
        {sfState.fsmState === 'GUESSING' && (
          <div className={`px-3 py-1.5 rounded-xl border font-black text-base ${countdown <= 7 ? 'bg-red-500/20 border-red-400 text-red-300' : 'bg-white/10 border-white/20'}`}>
            ⏱️ {countdown}s
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {(sfState.fsmState === 'LOADING_VIDEO' || sfState.fsmState === 'SELECTING_CHALLENGE' || sfState.fsmState === 'STARTING_GAME') && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-3">
            <div className="w-9 h-9 rounded-full border-4 border-amber-400 border-t-transparent animate-spin mx-auto" />
            <h2 className="text-lg font-black">Checking Random Movie…</h2>
            <p className="text-xs text-white/60">
              TV is verifying an embeddable Malayalam film before asking {sfState.activePlayerName} for a timestamp.
            </p>
          </div>
        )}

        {sfState.fsmState === 'ENTERING_TIMESTAMP' && (
          isMyTurn ? (
            <form onSubmit={handleSubmitTimestamp} className="bg-white/5 border border-amber-400/35 rounded-3xl p-6 space-y-4">
              <div className="text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-extrabold uppercase">
                  ⏱️ Step 1: Enter Timestamp
                </span>
                <h2 className="text-xl font-black mt-2">Pick any scene timestamp (HH:MM:SS)</h2>
                <p className="text-xs text-white/60 mt-1">
                  Enter a timestamp between <span className="font-mono text-white">00:00:01</span> and{' '}
                  <span className="font-mono text-amber-300">{maxDurHms}</span>. The TV will freeze right on that frame!
                </p>
              </div>

              <input
                type="text"
                value={timestampInput}
                onChange={(e) => {
                  setTimestampInput(e.target.value);
                  setTimestampError('');
                }}
                placeholder="HH:MM:SS (e.g. 00:42:15)"
                required
                className="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/20 text-white text-center font-mono text-xl font-black focus:border-amber-400 focus:outline-none"
              />

              <div className="grid grid-cols-3 gap-2 text-xs">
                {['00:15:00', '00:45:00', '01:15:00'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => { setTimestampInput(preset); setTimestampError(''); }}
                    className="py-2 rounded-xl bg-white/10 hover:bg-white/20 font-mono font-bold text-white/80"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {timestampError && (
                <div className="rounded-xl bg-red-500/20 border border-red-400/40 px-3.5 py-2.5 text-xs font-bold text-red-200 text-center">
                  {timestampError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black transition disabled:opacity-50"
              >
                {submitting ? 'Validating Timestamp…' : 'Freeze Scene at Timestamp'}
              </button>
            </form>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-3">
              <div className="text-4xl">⏱️</div>
              <h2 className="text-xl font-black text-amber-300">{sfState.activePlayerName}’s Turn</h2>
              <p className="text-sm text-white/70">
                Waiting for <span className="font-bold text-white">{sfState.activePlayerName}</span> to enter an <span className="font-mono">HH:MM:SS</span> timestamp…
              </p>
            </div>
          )
        )}

        {(sfState.fsmState === 'SEEKING_TO_TIMESTAMP' || sfState.fsmState === 'PREPARING_GUESS') && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-3">
            <div className="w-9 h-9 rounded-full border-4 border-amber-400 border-t-transparent animate-spin mx-auto" />
            <h2 className="text-lg font-black">Seeking TV to {sfState.currentChallenge?.timestampHms}…</h2>
            <p className="text-xs text-white/60">Eyes on the TV screen — timer starts once the frame locks!</p>
          </div>
        )}

        {sfState.fsmState === 'GUESSING' && (
          isMyTurn ? (
            nonHostOpponentsExist ? (
              <div className="bg-gradient-to-br from-amber-500/20 to-indigo-500/15 border border-amber-400/50 rounded-3xl p-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center mx-auto text-3xl">
                  🗣️
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-extrabold uppercase">
                  Your Turn – Speak Aloud!
                </span>
                <h2 className="text-2xl font-black text-white">Look at the TV & Name the Movie Aloud!</h2>
                <p className="text-xs text-white/70 leading-relaxed">
                  No typing needed! Say the Malayalam movie title out loud before {countdown}s expires. Your friends will tap Correct or Incorrect on their phones.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitSingleGuess} className="bg-white/5 border border-amber-400/35 rounded-3xl p-6 space-y-4">
                <div className="text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-extrabold uppercase">
                    Solo Turn — Name the Movie
                  </span>
                  <h2 className="text-xl font-black mt-2">Which Malayalam movie is on TV?</h2>
                </div>
                <input
                  type="text"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder="Type English or മലയാളം title…"
                  disabled={submitting || sfState.hasAnsweredCurrentChallenge}
                  className="w-full px-4 py-3.5 rounded-2xl bg-black/60 border border-white/20 text-white text-base font-bold focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!guess.trim() || submitting || sfState.hasAnsweredCurrentChallenge}
                  className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black disabled:opacity-45"
                >
                  Submit Movie Answer →
                </button>
              </form>
            )
          ) : (
            <div className="bg-white/5 border border-emerald-400/35 rounded-3xl p-6 space-y-4 text-center">
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                Opponent Verification • Judge {sfState.activePlayerName}’s Answer
              </p>

              {secretMovie ? (
                <div className="rounded-2xl bg-black/50 border border-amber-400/40 p-4 space-y-1">
                  <p className="text-[11px] uppercase tracking-widest text-white/50">Secret Movie Answer</p>
                  <h2 className="text-2xl font-black text-amber-300">
                    {secretMovie.title} ({secretMovie.releaseYear})
                  </h2>
                  {secretMovie.originalTitle !== secretMovie.title && (
                    <p className="text-base font-bold text-white/90">{secretMovie.originalTitle}</p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-white/60">Loading answer key…</p>
              )}

              <p className="text-xs text-white/70">
                Listen to <span className="font-bold text-white">{sfState.activePlayerName}</span> say the movie aloud, then tap:
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={submitting || sfState.hasAnsweredCurrentChallenge}
                  onClick={() => handleJudge(true)}
                  className="py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black text-base disabled:opacity-45 transition"
                >
                  ✓ Correct
                </button>
                <button
                  type="button"
                  disabled={submitting || sfState.hasAnsweredCurrentChallenge}
                  onClick={() => handleJudge(false)}
                  className="py-4 rounded-2xl bg-red-500 hover:bg-red-400 text-white font-black text-base disabled:opacity-45 transition"
                >
                  ✕ Incorrect
                </button>
              </div>
            </div>
          )
        )}

        {sfState.fsmState === 'SHOWING_RESULT' && sfState.lastResult && (
          <div className={`rounded-3xl border p-6 text-center space-y-2 ${sfState.lastResult.isCorrect ? 'bg-emerald-500/15 border-emerald-400/50' : 'bg-red-500/15 border-red-400/45'}`}>
            <p className={`text-xs font-black uppercase tracking-wider ${sfState.lastResult.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
              {sfState.lastResult.isCorrect
                ? `${sfState.lastResult.playerName} earned +${sfState.lastResult.pointsAwarded} pt!`
                : sfState.lastResult.timedOut
                  ? 'Timed Out!'
                  : 'Incorrect!'}
            </p>
            <h2 className="text-2xl font-black text-white">
              {sfState.lastResult.title} ({sfState.lastResult.releaseYear})
            </h2>
            {sfState.lastResult.originalTitle !== sfState.lastResult.title && (
              <p className="text-base font-bold text-amber-300">{sfState.lastResult.originalTitle}</p>
            )}
            <p className="text-xs text-white/55 pt-1">Next turn loading automatically…</p>
          </div>
        )}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-3">
        <div className="flex flex-wrap gap-2 justify-center">
          {sortedPlayers.map((p) => (
            <span
              key={p.id}
              className={`px-3 py-1 rounded-full text-xs font-bold border ${p.id === sfState.activePlayerId ? 'bg-amber-400/20 border-amber-400 text-amber-200' : 'bg-black/30 border-white/10 text-white/70'}`}
            >
              {p.name}: {p.score}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
