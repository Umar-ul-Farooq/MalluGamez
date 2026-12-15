import { useState, useEffect, useRef } from 'react';
import { getSocket } from '../lib/socket';
import { useGameStore } from '../store/gameStore';

export default function SceneFreezeMobileScreen() {
  const {
    room,
    myId,
    connected,
    sceneFreezeState,
    sceneFreezeAnswerResult,
    setSceneFreezeAnswerResult,
    timerRemaining,
  } = useGameStore();

  const [guess, setGuess] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const challengeId = sceneFreezeState?.currentChallenge?.challengeId ?? '';
  const fsmState = sceneFreezeState?.fsmState ?? 'WAITING_FOR_PLAYERS';
  const isMyTurn = Boolean(sceneFreezeState && sceneFreezeState.activePlayerId === myId);

  // Reset input on new challenge or new round
  useEffect(() => {
    setGuess('');
    setSceneFreezeAnswerResult(null);
  }, [challengeId, sceneFreezeState?.roundNumber, setSceneFreezeAnswerResult]);

  useEffect(() => {
    if (isMyTurn && fsmState === 'GUESSING') {
      inputRef.current?.focus();
    }
  }, [isMyTurn, fsmState]);

  if (!room) return null;

  const me = room.players.find((p) => p.id === myId);
  const myScore = me?.score ?? 0;

  // ── LOBBY VIEW ────────────────────────────────────────────────────────────
  if (room.phase === 'lobby' || !sceneFreezeState || fsmState === 'WAITING_FOR_PLAYERS') {
    const settings = room.sceneFreezeSettings ?? {
      mode: 'multiplayer',
      difficulty: 'mixed',
      winningScore: 5,
      roundDurationSeconds: 30,
      pointsPerCorrect: 1,
    };
    const players = room.players.filter((p) => !p.isHost);

    return (
      <div className="h-full flex flex-col justify-between p-6 bg-gradient-to-b from-gray-950 via-slate-900 to-gray-950 text-white select-none overflow-y-auto">
        <div className="text-center space-y-2 pt-4">
          <div className="text-5xl">🎞️🎬</div>
          <h2 className="text-2xl font-black">Scene Freeze – Malayalam Cinema</h2>
          <p className="text-amber-300 text-xs font-bold">
            Room {room.code} • Playing as {me?.name}
          </p>
        </div>

        <div className="my-6 space-y-4 max-w-sm w-full mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-3 text-center">
            <p className="text-xs uppercase tracking-widest font-bold text-white/50">Game Settings</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="bg-white/5 rounded-2xl p-2.5">
                <span className="text-[10px] uppercase text-white/40 block">Mode</span>
                <span className="font-bold text-amber-300 capitalize">{settings.mode}</span>
              </div>
              <div className="bg-white/5 rounded-2xl p-2.5">
                <span className="text-[10px] uppercase text-white/40 block">Target</span>
                <span className="font-mono font-black text-white">{settings.winningScore}</span>
              </div>
              <div className="bg-white/5 rounded-2xl p-2.5">
                <span className="text-[10px] uppercase text-white/40 block">Timer</span>
                <span className="font-mono font-black text-cyan-300">{settings.roundDurationSeconds}s</span>
              </div>
            </div>
            <p className="text-xs text-white/60 pt-1">
              Watch the paused Malayalam movie frame on the TV and enter the film name on your turn!
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
            <p className="text-xs text-white/60">{players.length} players joined</p>
            <p className="text-amber-300 text-xs font-semibold mt-1 animate-pulse">
              Waiting for host to start on the TV…
            </p>
          </div>
        </div>

        <div className="text-center text-white/30 text-xs pb-2">
          Supports English & Malayalam keyboard input
        </div>
      </div>
    );
  }

  // ── GAME COMPLETED ────────────────────────────────────────────────────────
  if (room.phase === 'game-end' || fsmState === 'GAME_COMPLETED') {
    const iWon = sceneFreezeState.winnerId === myId;
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-950 via-amber-950/25 to-gray-950 text-white text-center space-y-6 select-none">
        <div className="text-7xl">{iWon ? '🏆' : '🎬'}</div>
        <div>
          <h2 className="text-3xl font-black">
            {iWon ? 'You Won Scene Freeze!' : `${sceneFreezeState.winnerName ?? 'Game'} Complete!`}
          </h2>
          <p className="text-white/60 text-sm mt-2">
            Your Final Score: <span className="font-mono font-bold text-amber-300">{myScore} pts</span>
          </p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs text-white/60 max-w-xs">
          Look at the TV for the full leaderboard or wait for the host to start another match.
        </div>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !sceneFreezeState ||
      !challengeId ||
      !isMyTurn ||
      fsmState !== 'GUESSING' ||
      sceneFreezeState.hasAnsweredCurrentChallenge ||
      !connected
    ) {
      return;
    }
    const trimmed = guess.trim();
    if (!trimmed) return;

    getSocket().emit('scene-freeze:submit-answer', {
      guess: trimmed,
      sessionId: sceneFreezeState.sessionId,
      challengeId,
    });
  }

  const others = room.players
    .filter((p) => !p.isHost)
    .sort((a, b) => b.score - a.score);

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-gradient-to-b from-gray-950 via-slate-900 to-gray-950 text-white select-none overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-white/45 font-bold">
            Round {sceneFreezeState.roundNumber}
          </p>
          <p className="text-sm font-black text-white">{me?.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/10 font-mono text-xs font-bold text-amber-300">
            {myScore} pts
          </span>
          <span
            className={`px-3 py-1 rounded-full font-mono text-sm font-black border ${
              fsmState === 'GUESSING' && timerRemaining <= 5
                ? 'bg-red-500/25 border-red-400 text-red-200 animate-pulse'
                : 'bg-white/10 border-white/15 text-white'
            }`}
          >
            {fsmState === 'GUESSING' ? `${timerRemaining}s` : '…'}
          </span>
        </div>
      </div>

      {/* Main Turn Interaction */}
      <div className="my-4 max-w-sm w-full mx-auto space-y-4">
        {fsmState === 'SHOWING_RESULT' && sceneFreezeState.lastResult ? (
          <div
            className={`rounded-3xl p-5 border-2 text-center space-y-2 ${
              sceneFreezeState.lastResult.isCorrect
                ? 'bg-emerald-500/15 border-emerald-400/60'
                : 'bg-red-500/15 border-red-400/60'
            }`}
          >
            <p className="text-xs uppercase tracking-widest font-black">
              {sceneFreezeState.lastResult.isCorrect
                ? `🎉 ${sceneFreezeState.lastResult.playerName} +${sceneFreezeState.lastResult.pointsAwarded} pt!`
                : sceneFreezeState.lastResult.timedOut
                  ? "⏰ Time's up!"
                  : `❌ Incorrect (${sceneFreezeState.lastResult.playerName})`}
            </p>
            <p className="ml-text text-2xl font-black text-white">{sceneFreezeState.lastResult.title}</p>
            <p className="text-base font-bold text-amber-300">
              {sceneFreezeState.lastResult.originalTitle} ({sceneFreezeState.lastResult.releaseYear})
            </p>
            <p className="text-xs text-white/50 pt-1 animate-pulse">Preparing next turn…</p>
          </div>
        ) : isMyTurn ? (
          fsmState === 'GUESSING' && !sceneFreezeState.hasAnsweredCurrentChallenge ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="bg-amber-500/15 border border-amber-400/50 rounded-2xl px-4 py-2.5 text-center">
                <p className="text-xs font-black uppercase tracking-widest text-amber-200">
                  🎯 Your Turn! Look at the TV Frame
                </p>
              </div>

              <input
                ref={inputRef}
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Type Malayalam or English movie name…"
                autoComplete="off"
                className="w-full px-4 py-4 rounded-2xl bg-white/10 border-2 border-white/20 focus:border-amber-400 focus:outline-none text-white text-base font-bold placeholder:text-white/30"
              />

              <button
                type="submit"
                disabled={!guess.trim() || !connected}
                className={`w-full py-4 rounded-2xl font-black text-lg transition-all ${
                  !guess.trim() || !connected
                    ? 'bg-white/10 text-white/30 cursor-not-allowed'
                    : 'bg-gradient-to-r from-amber-500 to-rose-500 text-black shadow-lg active:scale-[0.98]'
                }`}
              >
                Submit Answer
              </button>

              {sceneFreezeAnswerResult && sceneFreezeAnswerResult.challengeId === challengeId && (
                <div className="bg-white/10 border border-white/20 rounded-xl p-3 text-xs text-center">
                  {sceneFreezeAnswerResult.message}
                </div>
              )}
            </form>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-2">
              <div className="text-4xl">🎞️</div>
              <p className="text-base font-black text-white">
                {sceneFreezeState.hasAnsweredCurrentChallenge
                  ? 'Answer submitted!'
                  : 'Loading movie frame on TV…'}
              </p>
              <p className="text-xs text-white/55">
                {sceneFreezeState.hasAnsweredCurrentChallenge
                  ? 'Waiting for result…'
                  : 'Get ready! Your input unlocks once the scene pauses.'}
              </p>
            </div>
          )
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-2">
            <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Waiting Turn</p>
            <p className="text-xl font-black text-white">
              ⏳ {sceneFreezeState.activePlayerName ?? 'Next player'}’s turn
            </p>
            <p className="text-xs text-white/50">Watch the TV frame while they guess.</p>
          </div>
        )}

        {/* Scoreboard */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 space-y-1.5">
          <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Scoreboard</p>
          {others.map((p) => (
            <div key={p.id} className="flex items-center justify-between text-xs py-1">
              <span className={p.id === sceneFreezeState.activePlayerId ? 'text-amber-300 font-bold' : 'text-white/80'}>
                {p.id === sceneFreezeState.activePlayerId ? '🎯 ' : ''}
                {p.name}
              </span>
              <span className="font-mono font-bold text-amber-300">{p.score} pts</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center text-[10px] text-white/30 pb-1">
        One submission per scene • English & Malayalam accepted
      </div>
    </div>
  );
}
