import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import type { SceneFreezeMode, SceneFreezePublicState } from '@chitram/shared';
import { getSocket } from '../lib/socket';
import { useGameStore } from '../store/gameStore';
import YouTubeFramePlayer from '../components/YouTubeFramePlayer';

interface Props {
  hostIP: string;
}

const MODE_OPTIONS: { value: SceneFreezeMode; label: string; desc: string }[] = [
  { value: 'single', label: 'Single Player', desc: '1 player picks HH:MM:SS and types answer' },
  { value: 'two-player', label: 'Two Players', desc: 'Alternate turns • Speak aloud, opponent judges' },
  { value: 'multiplayer', label: 'Multiplayer (3–8)', desc: 'Turn queue • Speak aloud, opponents judge' },
];

export default function SceneFreezeTVScreen({ hostIP }: Props) {
  const navigate = useNavigate();
  const { room, myId, connected, sceneFreezeState, reset } = useGameStore();
  const sfState: SceneFreezePublicState | undefined = sceneFreezeState ?? room?.sceneFreezeState;

  const [countdown, setCountdown] = useState(0);
  const timerHandleRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerHandleRef.current) clearInterval(timerHandleRef.current);

    if (!sfState || sfState.fsmState !== 'GUESSING' || !sfState.timerDeadlineMs) {
      setCountdown(0);
      return;
    }

    const remMs = sfState.serverNowMs
      ? Math.max(0, sfState.timerDeadlineMs - sfState.serverNowMs)
      : Math.max(0, sfState.timerDeadlineMs - Date.now());
    const localDeadline = Date.now() + remMs;

    const tick = () => {
      const rem = Math.max(0, Math.ceil((localDeadline - Date.now()) / 1000));
      setCountdown(rem);
    };
    tick();
    timerHandleRef.current = setInterval(tick, 250);

    return () => {
      if (timerHandleRef.current) clearInterval(timerHandleRef.current);
    };
  }, [sfState?.fsmState, sfState?.timerDeadlineMs]);

  if (!room) {
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white flex items-center justify-center">
        <p className="text-white/60">Waiting for Scene Freeze room state…</p>
      </div>
    );
  }

  const sock = getSocket();
  const isHost = room.players.some((p) => p.id === myId && p.isHost);
  const joinedPlayers = room.players.filter((p) => !p.isHost);

  function handleBackHome() {
    sock.emit('room:terminate');
    reset();
    navigate('/');
  }

  // ── LOBBY VIEW ─────────────────────────────────────────────────────────────
  if (room.phase === 'lobby' || !sfState || sfState.fsmState === 'WAITING_FOR_PLAYERS') {
    const mode: SceneFreezeMode = sfState?.mode ?? room.sceneFreezeSettings?.mode ?? 'multiplayer';
    const winningScore = sfState?.winningScore ?? room.sceneFreezeSettings?.winningScore ?? 5;
    const roundDurationSeconds = sfState?.roundDurationSeconds ?? room.sceneFreezeSettings?.roundDurationSeconds ?? 30;

    const isHostedDomain = typeof window !== 'undefined'
      && window.location.hostname !== 'localhost'
      && window.location.hostname !== '127.0.0.1';

    const joinUrl = isHostedDomain
      ? `${window.location.origin}/lobby?room=${room.code}`
      : `http://${hostIP || 'localhost'}:3000/lobby?room=${room.code}`;

    const minNeeded = mode === 'single' ? 1 : 2;
    const canStart = joinedPlayers.length >= minNeeded;

    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0c0a09] via-[#171215] to-[#0a0f18] text-white p-6 md:p-10 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBackHome}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-bold flex items-center gap-2 transition"
            >
              🏠 Home
            </button>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-amber-300 flex items-center gap-2.5">
                🎬 Scene Freeze – Frame Challenge
              </h1>
              <p className="text-sm text-white/60">
                Players enter any <span className="font-mono text-amber-200">HH:MM:SS</span> timestamp on their phone to freeze a Malayalam movie scene!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            <span className={`w-2.5 h-2.5 rounded-full ${connected ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
            <span className="text-sm font-semibold">{joinedPlayers.length} player{joinedPlayers.length !== 1 ? 's' : ''} joined</span>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* QR & Join Code */}
          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-3xl p-6 flex flex-col items-center text-center gap-5">
            <div className="bg-white p-4 rounded-2xl shadow-2xl">
              <QRCodeSVG value={joinUrl} size={210} level="M" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/50 font-bold">Room Code</p>
              <p className="text-5xl font-black tracking-[0.2em] text-amber-300 mt-1">{room.code}</p>
              <p className="text-xs text-white/50 mt-2 break-all">{joinUrl}</p>
            </div>

            <div className="w-full border-t border-white/10 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-white/50 mb-2">
                Joined Players ({joinedPlayers.length})
              </p>
              {joinedPlayers.length === 0 ? (
                <p className="text-xs text-white/40 italic">Scan QR code from your phone to join…</p>
              ) : (
                <div className="flex flex-wrap justify-center gap-2">
                  {joinedPlayers.map((p) => (
                    <span key={p.id} className="px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-sm font-bold text-amber-200">
                      {p.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Setup Settings */}
          <div className="lg:col-span-7 bg-white/5 border border-white/15 rounded-3xl p-6 space-y-6">
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 mb-3">
                1. Game Mode
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MODE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => sock.emit('scene-freeze:update-settings', { mode: opt.value })}
                    className={`text-left p-4 rounded-2xl border transition ${mode === opt.value ? 'bg-amber-400/20 border-amber-400 text-white' : 'bg-black/35 border-white/10 text-white/70 hover:bg-white/10'}`}
                  >
                    <p className="font-black text-sm">{opt.label}</p>
                    <p className="text-[11px] text-white/60 mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 mb-2.5">
                  2. Winning Score
                </h2>
                <div className="flex flex-wrap gap-2">
                  {[3, 5, 7, 10].map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      onClick={() => sock.emit('scene-freeze:update-settings', { winningScore: pts })}
                      className={`px-4 py-2.5 rounded-xl font-black text-sm border transition ${winningScore === pts ? 'bg-amber-400 text-gray-950 border-amber-300' : 'bg-black/40 text-white/75 border-white/15 hover:bg-white/10'}`}
                    >
                      {pts} pts
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 mb-2.5">
                  3. Guess Timer
                </h2>
                <div className="flex flex-wrap gap-2">
                  {[15, 20, 30, 45, 60].map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => sock.emit('scene-freeze:update-settings', { roundDurationSeconds: sec })}
                      className={`px-3.5 py-2.5 rounded-xl font-black text-sm border transition ${roundDurationSeconds === sec ? 'bg-amber-400 text-gray-950 border-amber-300' : 'bg-black/40 text-white/75 border-white/15 hover:bg-white/10'}`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                disabled={!canStart}
                onClick={() => sock.emit('scene-freeze:start-game')}
                className="w-full py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-lg flex items-center justify-center gap-2.5 transition disabled:opacity-40 disabled:cursor-not-allowed shadow-xl"
              >
                ▶ {canStart ? 'Start Scene Freeze Match' : `Need at least ${minNeeded} player${minNeeded > 1 ? 's' : ''} to start`}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const participants = room.players
    .filter((p) => sfState.playerQueueIds.includes(p.id) || !p.isHost)
    .sort((a, b) => b.score - a.score);

  // ── GAME COMPLETED ─────────────────────────────────────────────────────────
  if (sfState.fsmState === 'GAME_COMPLETED') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0c0a09] via-[#1c130d] to-[#090d16] text-white p-8 flex flex-col items-center justify-center">
        <div className="w-full max-w-3xl bg-white/5 border border-amber-400/25 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-amber-400/20 border border-amber-300/40 flex items-center justify-center mx-auto text-4xl">
            🏆
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-amber-300 font-bold">Scene Freeze Final Leaderboard</p>
            <h1 className="text-4xl md:text-5xl font-black mt-2 flex items-center justify-center gap-3">
              👑 {sfState.winnerName ? `${sfState.winnerName} Wins!` : 'Match Completed!'}
            </h1>
          </div>

          <div className="space-y-3 text-left">
            {participants.map((p, idx) => (
              <div
                key={p.id}
                className={`flex items-center justify-between px-5 py-3.5 rounded-2xl border ${idx === 0 ? 'bg-amber-400/15 border-amber-400/50' : 'bg-black/40 border-white/10'}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-black text-sm">
                    #{idx + 1}
                  </span>
                  <span className="text-lg font-bold">{p.name}</span>
                </div>
                <span className="text-2xl font-black text-amber-300">{p.score} pts</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => sock.emit('scene-freeze:restart-game')}
              className="px-7 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black flex items-center gap-2 transition"
            >
              🔄 Play Again
            </button>
            <button
              onClick={handleBackHome}
              className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold flex items-center gap-2 transition"
            >
              🏠 Exit Game
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── ACTIVE GAMEPLAY ────────────────────────────────────────────────────────
  const ch = sfState.currentChallenge;
  const challengeKey = ch ? `${sfState.sessionId}_${ch.challengeId}` : '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0a09] via-[#171215] to-[#0a0f18] text-white p-5 md:p-7 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-2xl">
            🎬
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-amber-300">
              Scene Freeze – Malayalam Cinema
            </h1>
            <p className="text-xs text-white/55">
              Turn #{sfState.roundNumber} • Mode: {sfState.mode.toUpperCase()} • Target: {sfState.winningScore} pts
              {ch?.timestampHms ? ` • Frozen @ ${ch.timestampHms}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-indigo-500/20 border border-indigo-400/40 flex items-center gap-2">
            <span>👥</span>
            <span className="text-sm font-bold text-indigo-100">
              Active: <span className="text-amber-300">{sfState.activePlayerName || '—'}</span>
            </span>
          </div>

          {sfState.fsmState === 'GUESSING' && (
            <div className={`px-4 py-2 rounded-2xl border flex items-center gap-2 font-black text-xl ${countdown <= 7 ? 'bg-red-500/20 border-red-400 text-red-300 animate-pulse' : 'bg-white/10 border-white/20 text-white'}`}>
              <span>⏱️</span>
              {countdown}s
            </div>
          )}

          {isHost && (
            <button
              onClick={handleBackHome}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              End Match
            </button>
          )}
        </div>
      </div>

      {sfState.skipNotice && (
        <div className="px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-400/35 text-xs text-amber-200 font-semibold">
          {sfState.skipNotice}
        </div>
      )}

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-9 space-y-4">
          {/* Stage 1: Dedicated black waiting screen — YouTube iframe MUST NOT be created or mounted */}
          {(sfState.fsmState === 'ENTERING_TIMESTAMP'
            || sfState.fsmState === 'SELECTING_CHALLENGE'
            || sfState.fsmState === 'STARTING_GAME'
            || !ch?.youtubeVideoId
            || ch.timestampSeconds === null) ? (
            <div className="aspect-video rounded-2xl bg-black border border-white/15 shadow-2xl flex flex-col items-center justify-center text-center p-8 gap-4 select-none">
              <div className="px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-xs font-black uppercase tracking-[0.25em] text-amber-300">
                MalluGamez • Guess the Movie
              </div>
              <div className="text-5xl">🎬</div>
              <div className="space-y-2 max-w-lg">
                <p className="text-sm font-bold uppercase tracking-widest text-indigo-300">
                  {sfState.activePlayerName || 'Player'}’s Turn
                </p>
                <h2 className="text-2xl md:text-3xl font-black text-white">
                  Waiting for {sfState.activePlayerName || 'active player'} to select a timestamp
                </h2>
                <p className="text-xs text-white/50">
                  Enter any HH:MM:SS timestamp on your mobile phone. No movie is loaded until the timestamp is locked!
                </p>
              </div>
            </div>
          ) : (
            <YouTubeFramePlayer
              key={challengeKey}
              videoId={ch.youtubeVideoId}
              timestampSeconds={ch.timestampSeconds}
              challengeKey={challengeKey}
              guessMaskEnabled={sfState.fsmState !== 'SHOWING_RESULT'}
              waitingTitle={`Preparing ${sfState.activePlayerName || 'player'}’s scene at ${ch.timestampHms || ''}…`}
              waitingSubtitle="Loading and pausing the exact frame silently — nothing is shown until it freezes!"
              onStatusChange={(status, meta) => {
                sock.emit('scene-freeze:video-status', {
                  sessionId: sfState.sessionId,
                  challengeId: ch.challengeId,
                  status,
                  durationSeconds: meta?.durationSeconds,
                });
              }}
              onEmbedError={(code) => {
                sock.emit('scene-freeze:video-status', {
                  sessionId: sfState.sessionId,
                  challengeId: ch.challengeId,
                  status: 'error',
                  errorCode: code,
                });
              }}
            />
          )}

          {sfState.fsmState === 'ENTERING_TIMESTAMP' && (
            <div className="rounded-2xl bg-amber-500/15 border border-amber-400/40 px-5 py-4 text-center">
              <p className="text-lg font-black text-amber-200">
                ⏱️ {sfState.activePlayerName} is picking a timestamp (HH:MM:SS) on their phone…
              </p>
              <p className="text-xs text-white/60 mt-1">
                Random Malayalam movie cued silently — the actual video frame appears once the timestamp is validated!
              </p>
            </div>
          )}

          {sfState.fsmState === 'GUESSING' && (
            <div className="rounded-2xl bg-indigo-500/15 border border-indigo-400/40 px-5 py-4 text-center">
              <p className="text-lg font-black text-white">
                {sfState.mode === 'single'
                  ? 'Type the Malayalam movie name on your controller!'
                  : `🗣️ ${sfState.activePlayerName}, say the Malayalam movie name aloud! Opponents confirm on their phones.`}
              </p>
            </div>
          )}

          {sfState.fsmState === 'SHOWING_RESULT' && sfState.lastResult && (
            <div className={`rounded-3xl border p-6 flex flex-wrap items-center justify-between gap-4 shadow-xl ${sfState.lastResult.isCorrect ? 'bg-emerald-500/15 border-emerald-400/50' : 'bg-red-500/15 border-red-400/45'}`}>
              <div>
                <p className={`text-sm font-black uppercase tracking-wider ${sfState.lastResult.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                  {sfState.lastResult.isCorrect
                    ? `Correct! +${sfState.lastResult.pointsAwarded} point for ${sfState.lastResult.playerName}`
                    : sfState.lastResult.timedOut
                      ? 'Time Expired — 0 points'
                      : 'Incorrect — 0 points'}
                </p>
                <h2 className="text-3xl font-black text-white mt-1">
                  {sfState.lastResult.title} ({sfState.lastResult.releaseYear})
                </h2>
                {sfState.lastResult.originalTitle !== sfState.lastResult.title && (
                  <p className="text-lg text-amber-300 font-bold">{sfState.lastResult.originalTitle}</p>
                )}
                {sfState.lastResult.submittedGuess && (
                  <p className="text-xs text-white/60 mt-1">{sfState.lastResult.submittedGuess}</p>
                )}
              </div>

              {isHost && (
                <button
                  onClick={() => sock.emit('scene-freeze:next-turn')}
                  className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 font-black text-sm flex items-center gap-2"
                >
                  ⏭️ Next Turn
                </button>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-3 bg-white/5 border border-white/10 rounded-3xl p-5 space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300 flex items-center gap-2">
            🏆 Scoreboard
          </h2>
          <div className="space-y-2.5">
            {participants.map((p) => {
              const isTurn = p.id === sfState.activePlayerId;
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl border transition ${isTurn ? 'bg-amber-400/20 border-amber-400 text-white' : 'bg-black/35 border-white/10 text-white/80'}`}
                >
                  <div className="min-w-0">
                    <p className="font-bold truncate">
                      {isTurn ? '🎯 ' : ''}{p.name}
                    </p>
                    {p.isOnline === false && <p className="text-[10px] text-red-300">Reconnecting…</p>}
                  </div>
                  <span className="text-xl font-black text-amber-300">{p.score}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
