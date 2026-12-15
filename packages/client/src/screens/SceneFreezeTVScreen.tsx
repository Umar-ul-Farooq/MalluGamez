import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { getSocket } from '../lib/socket';
import { useGameStore } from '../store/gameStore';
import YouTubeFramePlayer from '../components/YouTubeFramePlayer';
import type { SceneFreezeMode, SceneFreezeSettings, SceneFreezeDifficultyFilter } from '@chitram/shared';

const MODE_OPTIONS: Array<{ id: SceneFreezeMode; title: string; subtitle: string }> = [
  { id: 'single', title: 'Single Player', subtitle: '1 Player • Configured rounds' },
  { id: 'two-player', title: 'Two Players', subtitle: '2 Players • Player A vs Player B' },
  { id: 'multiplayer', title: 'Multiplayer', subtitle: '3–8 Players • Round-robin queue' },
];

const DIFFICULTY_OPTIONS: Array<{ id: SceneFreezeDifficultyFilter; label: string }> = [
  { id: 'mixed', label: 'Mixed' },
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
];

const WINNING_SCORE_OPTIONS = [3, 5, 7, 10];
const TIMER_OPTIONS = [15, 20, 30, 45];

interface Props {
  hostIP: string;
}

export default function SceneFreezeTVScreen({ hostIP }: Props) {
  const navigate = useNavigate();
  const { room, connected, sceneFreezeState, timerRemaining } = useGameStore();

  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [activeDbCount, setActiveDbCount] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/scene-freeze/stats')
      .then((r) => r.json())
      .then((d) => setActiveDbCount(typeof d.activeChallenges === 'number' ? d.activeChallenges : 0))
      .catch(() => setActiveDbCount(null));
  }, []);

  if (!room) return null;

  const players = room.players.filter((p) => !p.isHost);
  const settings: SceneFreezeSettings = room.sceneFreezeSettings ?? {
    mode: 'multiplayer',
    difficulty: 'mixed',
    winningScore: 5,
    roundDurationSeconds: 30,
    pointsPerCorrect: 1,
  };

  const validPlayerCount =
    settings.mode === 'single'
      ? players.length >= 1
      : settings.mode === 'two-player'
        ? players.length === 2
        : players.length >= 3 && players.length <= 8;

  const canStart = validPlayerCount && (activeDbCount === null || activeDbCount > 0);

  function updateSettings(patch: Partial<SceneFreezeSettings>) {
    getSocket().emit('scene-freeze:update-settings', patch);
  }

  function startGame() {
    if (!canStart) return;
    getSocket().emit('scene-freeze:start-game');
  }

  function restartGame() {
    getSocket().emit('scene-freeze:restart-game');
  }

  function confirmExit() {
    getSocket().emit('room:terminate');
    sessionStorage.removeItem('chitram_tv_host');
    useGameStore.getState().reset();
    setShowExitConfirm(false);
    navigate('/');
  }

  function confirmForceReset() {
    getSocket().emit('room:force-reset', { roomCode: room?.code, hostToken: room?.hostToken });
    sessionStorage.removeItem('chitram_tv_host');
    useGameStore.getState().reset();
    setShowResetConfirm(false);
    navigate('/');
  }

  const renderModals = () => (
    <>
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1a0f1e] border-2 border-white/20 rounded-3xl p-8 max-w-lg w-full text-center shadow-2xl space-y-5">
            <div className="text-5xl">🚪</div>
            <div>
              <h3 className="text-2xl font-black text-white">Exit Game?</h3>
              <p className="text-red-400 font-bold mt-1">കളി അവസാനിപ്പിക്കണോ?</p>
            </div>
            <p className="text-white/70 text-sm">
              This will end the game session for all connected players and return everyone to the home screen.
            </p>
            <div className="flex gap-4 pt-2">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 py-3 text-sm font-bold bg-white/10 hover:bg-white/20 text-white rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={confirmExit}
                className="flex-1 py-3 text-sm font-black bg-red-600 hover:bg-red-500 text-white rounded-xl"
              >
                Yes, Exit Game
              </button>
            </div>
          </div>
        </div>
      )}

      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1a0f1e] border-2 border-red-500/40 rounded-3xl p-8 max-w-lg w-full text-center shadow-2xl space-y-5">
            <div className="text-5xl">⚠️</div>
            <h3 className="text-2xl font-black text-red-400">Force Reset Session?</h3>
            <p className="text-white/70 text-sm">
              Clears active session state and returns all clients cleanly.
            </p>
            <div className="flex gap-4 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-3 text-sm font-bold bg-white/10 text-white rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={confirmForceReset}
                className="flex-1 py-3 text-sm font-black bg-red-600 text-white rounded-xl"
              >
                Force Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW 1: LOBBY / WAITING_FOR_PLAYERS
  // ──────────────────────────────────────────────────────────────────────────
  if (room.phase === 'lobby' || !sceneFreezeState || sceneFreezeState.fsmState === 'WAITING_FOR_PLAYERS') {
    const isHostedDomain =
      typeof window !== 'undefined' &&
      window.location.hostname !== 'localhost' &&
      window.location.hostname !== '127.0.0.1';

    const joinUrl = isHostedDomain
      ? `${window.location.origin}/lobby?room=${room.code}`
      : `http://${hostIP || 'localhost'}:3000/lobby?room=${room.code}`;

    const displayUrl = isHostedDomain
      ? window.location.host
      : hostIP
        ? `http://${hostIP}:3000`
        : 'getting IP…';

    const playerRequirementHint =
      settings.mode === 'single'
        ? 'Needs at least 1 player'
        : settings.mode === 'two-player'
          ? 'Needs exactly 2 players'
          : 'Needs 3–8 players';

    return (
      <div className="h-full flex flex-col bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 overflow-hidden select-none">
        {renderModals()}
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-5 pb-3 border-b border-white/10">
          <div className="flex items-center gap-4">
            <button onClick={() => setShowExitConfirm(true)} className="btn-secondary text-sm py-2 px-4 font-semibold">
              ← Home
            </button>
            <div className="flex items-center gap-3">
              <span className="text-4xl">🎞️🎬</span>
              <div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">
                  Scene Freeze – Malayalam Cinema
                </h1>
                <p className="ml-text text-amber-300 text-sm font-semibold">
                  യഥാർത്ഥ സിനിമാ രംഗം കണ്ടു സിനിമ കണ്ടെത്തൂ!
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/admin/scene-freeze')}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-amber-300 border border-amber-400/30"
            >
              ⚙️ Movie Admin ({activeDbCount ?? '…'} active)
            </button>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <span className={`w-3 h-3 rounded-full ${connected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
              <span className="text-white/80 font-medium text-sm">{players.length} joined</span>
            </div>
            <button
              onClick={() => setShowResetConfirm(true)}
              className="text-[11px] text-white/30 hover:text-red-400 border border-white/10 px-2.5 py-1.5 rounded-lg"
            >
              🔄 Reset
            </button>
          </div>
        </div>

        {/* Main Setup */}
        <div className="flex-1 flex gap-6 p-6 min-h-0 overflow-hidden">
          {/* Left: QR */}
          <div className="w-72 shrink-0 bg-white/5 border border-white/10 p-5 rounded-3xl flex flex-col items-center justify-center gap-3.5 text-center">
            <p className="text-white/60 text-xs uppercase tracking-widest font-bold">Join Room</p>
            <div className="bg-white p-3 rounded-2xl shadow-2xl">
              <QRCodeSVG value={joinUrl} size={170} level="M" />
            </div>
            <div>
              <p className="text-white/40 text-xs">Go to:</p>
              <p className="text-amber-300 font-bold text-xs tracking-wide">{displayUrl}</p>
            </div>
            <div className="bg-white/10 border border-white/15 px-5 py-2 rounded-2xl w-full">
              <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Room Code</p>
              <p className="text-3xl font-mono font-black text-white tracking-[0.2em]">{room.code}</p>
            </div>
          </div>

          {/* Middle: Players Queue + DB Alert */}
          <div className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center justify-between">
              <h2 className="text-white font-bold text-lg">
                Player Turn Queue ({players.length})
              </h2>
              <span className={`text-xs font-bold ${validPlayerCount ? 'text-emerald-400' : 'text-amber-400'}`}>
                {playerRequirementHint}
              </span>
            </div>

            {activeDbCount === 0 && (
              <div className="bg-amber-500/15 border border-amber-400/50 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div className="text-xs text-amber-200">
                  <strong>No verified movie scenes in database yet.</strong> Add real Malayalam movie YouTube clips & timestamps in Admin before starting.
                </div>
                <button
                  onClick={() => navigate('/admin/scene-freeze')}
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-amber-500 text-black font-black text-xs"
                >
                  Open Admin
                </button>
              </div>
            )}

            {players.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-white/30 text-center gap-3">
                <span className="text-6xl">📱</span>
                <p className="text-base font-medium">Scan the QR code to join on phones!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 overflow-y-auto">
                {players.map((p, idx) => (
                  <div
                    key={p.id}
                    className="bg-white/10 border border-white/15 rounded-2xl p-4 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-black font-black text-sm">
                      #{idx + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white font-bold truncate">{p.name}</p>
                      <p className="text-xs text-emerald-400">Ready</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Settings */}
          <div className="w-96 shrink-0 bg-white/5 border border-white/10 rounded-3xl p-5 flex flex-col justify-between gap-4 overflow-y-auto">
            <div className="space-y-4">
              <h2 className="text-white font-bold text-lg">Game Setup</h2>

              {/* Mode Selection */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-white/55 block">Game Mode</label>
                {MODE_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => updateSettings({ mode: m.id })}
                    className={`w-full text-left px-3.5 py-2.5 rounded-2xl border transition-all ${
                      settings.mode === m.id
                        ? 'bg-amber-500/20 border-amber-400'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <span className="font-black text-sm text-white block">{m.title}</span>
                    <span className="text-[11px] text-white/60">{m.subtitle}</span>
                  </button>
                ))}
              </div>

              {/* Difficulty */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-white/55 block">Difficulty</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {DIFFICULTY_OPTIONS.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => updateSettings({ difficulty: d.id })}
                      className={`py-2 rounded-xl text-xs font-bold border ${
                        settings.difficulty === d.id
                          ? 'bg-amber-500 text-black border-amber-300'
                          : 'bg-white/5 text-white/70 border-white/10'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Score / Rounds & Timer */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-bold text-white/55 block mb-1.5">
                    {settings.mode === 'single' ? 'Rounds' : 'Score to Win'}
                  </label>
                  <div className="grid grid-cols-4 gap-1">
                    {WINNING_SCORE_OPTIONS.map((n) => (
                      <button
                        key={n}
                        onClick={() => updateSettings({ winningScore: n })}
                        className={`py-1.5 rounded-xl text-xs font-bold border ${
                          settings.winningScore === n
                            ? 'bg-emerald-500 text-black border-emerald-300'
                            : 'bg-white/5 text-white/70 border-white/10'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider font-bold text-white/55 block mb-1.5">
                    Time / Round
                  </label>
                  <div className="grid grid-cols-4 gap-1">
                    {TIMER_OPTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => updateSettings({ roundDurationSeconds: s })}
                        className={`py-1.5 rounded-xl text-xs font-bold border ${
                          settings.roundDurationSeconds === s
                            ? 'bg-cyan-500 text-black border-cyan-300'
                            : 'bg-white/5 text-white/70 border-white/10'
                        }`}
                      >
                        {s}s
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={startGame}
              disabled={!canStart}
              className={`w-full py-4 rounded-2xl font-black text-lg transition-all shadow-xl ${
                canStart
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-black hover:scale-[1.01]'
                  : 'bg-white/10 text-white/30 cursor-not-allowed'
              }`}
            >
              {activeDbCount === 0
                ? 'Add Scenes in Admin First'
                : canStart
                  ? '🎞️ Start Scene Freeze'
                  : playerRequirementHint}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW 2: GAME COMPLETED (WINNER CELEBRATION)
  // ──────────────────────────────────────────────────────────────────────────
  if (room.phase === 'game-end' || sceneFreezeState.fsmState === 'GAME_COMPLETED') {
    const ranked = [...players].sort((a, b) => b.score - a.score);
    return (
      <div className="h-full flex flex-col bg-gradient-to-br from-gray-950 via-amber-950/20 to-gray-950 p-8 select-none overflow-hidden">
        {renderModals()}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🏆</span>
            <div>
              <h1 className="text-3xl font-black text-white">Scene Freeze — Final Leaderboard</h1>
              {sceneFreezeState.skipNotice && (
                <p className="text-amber-300 text-xs">{sceneFreezeState.skipNotice}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={restartGame}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 text-black font-black"
            >
              🔄 Play Again
            </button>
            <button onClick={() => setShowExitConfirm(true)} className="btn-secondary px-5 py-3 rounded-2xl font-bold">
              ← Exit
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-6 overflow-y-auto">
          {sceneFreezeState.winnerName && (
            <div className="bg-amber-500/15 border-2 border-amber-400/60 rounded-3xl px-12 py-7 text-center shadow-2xl">
              <div className="text-6xl mb-2">🎬👑</div>
              <p className="text-xs uppercase tracking-widest text-amber-300 font-black">Winner</p>
              <h2 className="text-5xl font-black text-white mt-1">{sceneFreezeState.winnerName}</h2>
            </div>
          )}

          <div className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-3xl p-6 space-y-2.5">
            {ranked.map((p, idx) => (
              <div
                key={p.id}
                className={`flex items-center justify-between px-5 py-3.5 rounded-2xl border ${
                  idx === 0 ? 'bg-amber-500/15 border-amber-400/50' : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl font-black text-white/60 w-7">#{idx + 1}</span>
                  <span className="text-white font-bold text-lg">{p.name}</span>
                </div>
                <span className="font-mono font-black text-amber-300 text-xl">{p.score} pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW 3: ACTIVE CINEMATIC 16:9 GAMEPLAY (EMBEDDED YOUTUBE FRAME)
  // ──────────────────────────────────────────────────────────────────────────
  const challenge = sceneFreezeState.currentChallenge;
  const fsm = sceneFreezeState.fsmState;
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-black via-gray-950 to-slate-950 overflow-hidden select-none">
      {renderModals()}

      {/* Top HUD */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-black/40">
        <div className="flex items-center gap-3">
          <button onClick={() => setShowExitConfirm(true)} className="btn-secondary text-xs py-1.5 px-3">
            ← Exit
          </button>
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-white">
            Round {sceneFreezeState.roundNumber}
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-xs font-black text-amber-300">
            🎯 {sceneFreezeState.activePlayerName ?? 'Player'}’s Turn
          </span>
          {challenge?.difficulty && (
            <span className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] uppercase font-bold text-white/60">
              {challenge.difficulty}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-white/50 font-semibold">
            {sceneFreezeState.mode === 'single'
              ? `Goal: ${sceneFreezeState.winningScore} rounds`
              : `First to ${sceneFreezeState.winningScore} pts`}
          </span>
          <div
            className={`px-4 py-1.5 rounded-xl font-mono font-black text-xl border ${
              fsm === 'GUESSING' && timerRemaining <= 5
                ? 'bg-red-600/30 border-red-400 text-red-200 animate-pulse'
                : fsm === 'GUESSING'
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-white/5 border-white/10 text-white/50'
            }`}
          >
            {fsm === 'GUESSING' ? `⏱ ${timerRemaining}s` : '⏳ Syncing'}
          </div>
          <button
            onClick={() => setShowResetConfirm(true)}
            className="text-[11px] text-white/30 hover:text-red-400 border border-white/10 px-2 py-1 rounded-lg"
          >
            🔄
          </button>
        </div>
      </div>

      {/* Center Stage + Scoreboard */}
      <div className="flex-1 flex gap-6 p-6 min-h-0 overflow-hidden items-center">
        {/* Movie Frame Stage */}
        <div className="flex-1 flex flex-col justify-center gap-3 min-w-0 max-w-5xl mx-auto">
          {sceneFreezeState.skipNotice && (
            <div className="bg-amber-500/20 border border-amber-400/40 rounded-xl px-4 py-2 text-xs font-semibold text-amber-200 text-center">
              ⚠️ {sceneFreezeState.skipNotice}
            </div>
          )}

          {challenge && (
            <YouTubeFramePlayer
              videoId={challenge.youtubeVideoId}
              timestampSeconds={challenge.timestampSeconds}
              challengeKey={`${sceneFreezeState.sessionId}-${challenge.challengeId}-${sceneFreezeState.roundNumber}`}
              guessMaskEnabled={fsm !== 'SHOWING_RESULT'}
              onStatusChange={(status) => {
                getSocket().emit('scene-freeze:video-status', {
                  sessionId: sceneFreezeState.sessionId,
                  challengeId: challenge.challengeId,
                  status,
                });
              }}
              onEmbedError={(errorCode) => {
                getSocket().emit('scene-freeze:video-status', {
                  sessionId: sceneFreezeState.sessionId,
                  challengeId: challenge.challengeId,
                  status: 'error',
                  errorCode,
                });
              }}
            />
          )}

          {fsm === 'SHOWING_RESULT' && sceneFreezeState.lastResult && (
            <div
              className={`rounded-2xl p-5 border-2 text-center shadow-2xl animate-fade-in ${
                sceneFreezeState.lastResult.isCorrect
                  ? 'bg-emerald-950/70 border-emerald-400'
                  : 'bg-red-950/70 border-red-400'
              }`}
            >
              <p className="text-sm font-black uppercase tracking-widest">
                {sceneFreezeState.lastResult.isCorrect ? (
                  <span className="text-emerald-300">
                    🎉 Correct! {sceneFreezeState.lastResult.playerName} +
                    {sceneFreezeState.lastResult.pointsAwarded} pt
                  </span>
                ) : sceneFreezeState.lastResult.timedOut ? (
                  <span className="text-red-300">⏰ Time’s Up! (0 pts)</span>
                ) : (
                  <span className="text-red-300">
                    ❌ Incorrect guess: “{sceneFreezeState.lastResult.submittedGuess}”
                  </span>
                )}
              </p>
              <h2 className="ml-text text-3xl font-black text-white mt-1">
                {sceneFreezeState.lastResult.title}
              </h2>
              <p className="text-xl font-bold text-amber-300">
                {sceneFreezeState.lastResult.originalTitle} ({sceneFreezeState.lastResult.releaseYear})
              </p>
            </div>
          )}
        </div>

        {/* Live Scoreboard Sidebar */}
        <div className="w-72 shrink-0 h-full max-h-[540px] bg-white/5 border border-white/10 rounded-3xl p-5 flex flex-col gap-3 overflow-y-auto">
          <h3 className="text-xs uppercase tracking-widest font-bold text-white/60">Live Scoreboard</h3>
          <div className="space-y-2">
            {sortedPlayers.map((p) => {
              const isTurn = p.id === sceneFreezeState.activePlayerId;
              return (
                <div
                  key={p.id}
                  className={`px-4 py-3 rounded-2xl border flex items-center justify-between transition-all ${
                    isTurn
                      ? 'bg-amber-500/20 border-amber-400 shadow-lg'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span>{isTurn ? '🎯' : '🎬'}</span>
                    <span className="text-white font-bold truncate">{p.name}</span>
                  </div>
                  <span className="font-mono font-black text-amber-300 text-lg">{p.score}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
