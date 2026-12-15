import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import YouTubeFramePlayer from '../components/YouTubeFramePlayer';

interface SoloState {
  sessionId: string;
  playerName: string;
  totalRounds: number;
  roundDurationSeconds: number;
  currentRound: number;
  score: number;
  correctCount: number;
  stage: 'ENTERING_TIMESTAMP' | 'GUESSING' | 'SHOWING_RESULT' | 'GAME_COMPLETED';
  finished: boolean;
  roundAnswered: boolean;
  roundDeadlineMs: number | null;
  serverNowMs?: number;
  challenge: {
    challengeId: string;
    movieId: string;
    youtubeVideoId: string;
    timestampSeconds: number | null;
    timestampHms: string | null;
    videoDurationSeconds: number | null;
  } | null;
  lastReveal: {
    isCorrect: boolean;
    timedOut: boolean;
    submittedGuess: string | null;
    title: string;
    originalTitle: string;
    releaseYear: number;
    pointsAwarded: number;
  } | null;
  skippedNotice?: string;
}

function formatSecs(secs?: number | null): string {
  if (!secs || secs <= 0) return '—';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export default function SceneFreezeSinglePlayerScreen() {
  const navigate = useNavigate();

  const [playerName, setPlayerName] = useState('Solo Cinephile');
  const [totalRounds, setTotalRounds] = useState(5);
  const [roundDuration, setRoundDuration] = useState(30);

  const [solo, setSolo] = useState<SoloState | null>(null);
  const [timestampInput, setTimestampInput] = useState('00:35:00');
  const [guess, setGuess] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [frameReady, setFrameReady] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (!solo || solo.finished || solo.stage !== 'GUESSING' || !solo.roundDeadlineMs || !frameReady) {
      setCountdown(solo?.roundDurationSeconds || 30);
      return;
    }

    const remMs = solo.serverNowMs
      ? Math.max(0, solo.roundDeadlineMs - solo.serverNowMs)
      : solo.roundDurationSeconds * 1000;
    const localDeadline = Date.now() + remMs;

    const tick = () => {
      const rem = Math.max(0, Math.ceil((localDeadline - Date.now()) / 1000));
      setCountdown(rem);
      if (rem <= 0 && !solo.roundAnswered && !busy) {
        submitTimeout();
      }
    };
    tick();
    timerRef.current = setInterval(tick, 250);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [solo?.sessionId, solo?.currentRound, solo?.stage, solo?.roundAnswered, frameReady]);

  async function startSoloGame(e?: React.FormEvent) {
    e?.preventDefault();
    setErrorMsg('');
    setBusy(true);
    try {
      const res = await fetch('/api/scene-freeze/single/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerName,
          totalRounds,
          roundDurationSeconds: roundDuration,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not start solo session');
      setFrameReady(false);
      setGuess('');
      setSolo(data);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function reportMetadata(durationSeconds: number) {
    if (!solo?.challenge) return;
    try {
      const res = await fetch('/api/scene-freeze/single/metadata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: solo.sessionId,
          challengeId: solo.challenge.challengeId,
          durationSeconds,
        }),
      });
      const data = await res.json();
      if (res.ok) setSolo(data);
    } catch {
      // ignore non-fatal metadata update
    }
  }

  async function submitTimestamp(e: React.FormEvent) {
    e.preventDefault();
    if (!solo?.challenge || busy) return;
    setErrorMsg('');
    setBusy(true);
    try {
      const res = await fetch('/api/scene-freeze/single/submit-timestamp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: solo.sessionId,
          challengeId: solo.challenge.challengeId,
          timestampHms: timestampInput.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid timestamp');
      setFrameReady(false);
      setSolo(data);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function skipUnavailable() {
    if (!solo?.challenge) return;
    setFrameReady(false);
    const res = await fetch('/api/scene-freeze/single/skip-unavailable', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: solo.sessionId,
        challengeId: solo.challenge.challengeId,
      }),
    });
    const data = await res.json();
    if (res.ok) setSolo(data);
  }

  async function submitAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (!solo?.challenge || !guess.trim() || busy || solo.roundAnswered) return;
    setBusy(true);
    try {
      const res = await fetch('/api/scene-freeze/single/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: solo.sessionId,
          challengeId: solo.challenge.challengeId,
          guess: guess.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setSolo(data);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function submitTimeout() {
    if (!solo?.challenge || busy || solo.roundAnswered) return;
    setBusy(true);
    try {
      const res = await fetch('/api/scene-freeze/single/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: solo.sessionId,
          challengeId: solo.challenge.challengeId,
          timedOut: true,
        }),
      });
      const data = await res.json();
      if (res.ok) setSolo(data);
    } finally {
      setBusy(false);
    }
  }

  async function nextRound() {
    if (!solo) return;
    setBusy(true);
    try {
      const res = await fetch('/api/scene-freeze/single/next', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: solo.sessionId }),
      });
      const data = await res.json();
      if (res.ok) {
        setFrameReady(false);
        setGuess('');
        setErrorMsg('');
        setSolo(data);
      }
    } finally {
      setBusy(false);
    }
  }

  if (!solo) {
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white p-6 flex items-center justify-center">
        <div className="w-full max-w-lg bg-white/5 border border-white/15 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-bold">
              ←
            </button>
            <div>
              <h1 className="text-2xl font-black text-amber-300">🎬 Scene Freeze – Single Player</h1>
              <p className="text-xs text-white/55">Pick your own HH:MM:SS timestamp & identify the Malayalam movie frame!</p>
            </div>
          </div>

          <form onSubmit={startSoloGame} className="space-y-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-white/60">
              Player Name
              <input
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-white/60">
                Rounds
                <select
                  value={totalRounds}
                  onChange={(e) => setTotalRounds(Number(e.target.value))}
                  className="mt-1.5 w-full px-3 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-sm"
                >
                  {[3, 5, 8, 10].map((n) => <option key={n} value={n}>{n} Movies</option>)}
                </select>
              </label>

              <label className="block text-xs font-bold uppercase tracking-wider text-white/60">
                Seconds / Frame
                <select
                  value={roundDuration}
                  onChange={(e) => setRoundDuration(Number(e.target.value))}
                  className="mt-1.5 w-full px-3 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-sm"
                >
                  {[15, 20, 30, 45, 60].map((s) => <option key={s} value={s}>{s} Seconds</option>)}
                </select>
              </label>
            </div>

            {errorMsg && <p className="text-xs font-semibold text-red-400">{errorMsg}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black transition"
            >
              ▶ {busy ? 'Starting…' : 'Start Solo Challenge'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (solo.finished) {
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white p-6 flex items-center justify-center">
        <div className="w-full max-w-md bg-white/5 border border-amber-400/30 rounded-3xl p-8 text-center space-y-5">
          <div className="text-5xl">🏆</div>
          <h1 className="text-3xl font-black">Solo Complete!</h1>
          <p className="text-white/70 text-sm">
            {solo.playerName}, you identified <span className="text-amber-300 font-black">{solo.correctCount}</span> out of {solo.totalRounds} movies!
          </p>
          <div className="text-5xl font-black text-amber-300">{solo.score} pts</div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setSolo(null)}
              className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black"
            >
              🔄 Play Again
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 font-bold"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0a09] text-white p-5 md:p-8">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-bold">
              ←
            </button>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-amber-300">Scene Freeze – Solo</h1>
              <p className="text-xs text-white/55">
                Round {solo.currentRound} / {solo.totalRounds} • Score: {solo.score}
                {solo.challenge?.timestampHms ? ` • Frozen @ ${solo.challenge.timestampHms}` : ''}
              </p>
            </div>
          </div>

          {solo.stage === 'GUESSING' && (
            <div className={`px-4 py-2 rounded-2xl border font-black text-xl ${countdown <= 7 ? 'bg-red-500/20 border-red-400 text-red-300 animate-pulse' : 'bg-white/10 border-white/20'}`}>
              ⏱️ {frameReady ? `${countdown}s` : 'Seeking…'}
            </div>
          )}
        </div>

        {solo.skippedNotice && (
          <div className="px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs text-amber-200">
            {solo.skippedNotice}
          </div>
        )}

        {/* Stage 1: Do NOT mount YouTube iframe while player is entering timestamp */}
        {(solo.stage === 'ENTERING_TIMESTAMP' || !solo.challenge?.youtubeVideoId || solo.challenge.timestampSeconds === null) ? (
          <div className="aspect-video rounded-2xl bg-black border border-white/15 shadow-2xl flex flex-col items-center justify-center text-center p-8 gap-3 select-none">
            <div className="px-4 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-xs font-black uppercase tracking-[0.2em] text-amber-300">
              MalluGamez • Guess the Movie
            </div>
            <div className="text-5xl">🎬</div>
            <h2 className="text-2xl font-black text-white">
              Waiting for {solo.playerName} to select a timestamp
            </h2>
            <p className="text-xs text-white/50 max-w-md">
              Enter any HH:MM:SS timestamp below. The YouTube frame will load behind a curtain only after you submit!
            </p>
          </div>
        ) : (
          <YouTubeFramePlayer
            key={`${solo.sessionId}_${solo.challenge.challengeId}`}
            videoId={solo.challenge.youtubeVideoId}
            timestampSeconds={solo.challenge.timestampSeconds}
            challengeKey={`${solo.sessionId}_${solo.challenge.challengeId}`}
            guessMaskEnabled={solo.stage !== 'SHOWING_RESULT'}
            waitingTitle={`Preparing scene at ${solo.challenge.timestampHms || ''}…`}
            waitingSubtitle="YouTube frame loads invisibly (opacity: 0) until paused cleanly at your timestamp."
            onStatusChange={(status, meta) => {
              if (status === 'metadata_ready' && meta?.durationSeconds) {
                reportMetadata(meta.durationSeconds);
              } else if (status === 'paused_ready') {
                fetch('/api/scene-freeze/single/frame-ready', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    sessionId: solo.sessionId,
                    challengeId: solo.challenge!.challengeId,
                  }),
                })
                  .then((r) => (r.ok ? r.json() : null))
                  .then((data) => {
                    if (data) setSolo(data);
                    setFrameReady(true);
                  })
                  .catch(() => setFrameReady(true));
              }
            }}
            onEmbedError={() => skipUnavailable()}
          />
        )}

        {solo.stage === 'ENTERING_TIMESTAMP' && (
          <form onSubmit={submitTimestamp} className="bg-white/5 border border-amber-400/35 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-black text-amber-300">
                ⏱️ Step 1: Enter Scene Timestamp (HH:MM:SS)
              </p>
              <span className="text-xs text-white/55 font-mono">
                Max Duration: {formatSecs(solo.challenge?.videoDurationSeconds)}
              </span>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                value={timestampInput}
                onChange={(e) => { setTimestampInput(e.target.value); setErrorMsg(''); }}
                placeholder="HH:MM:SS (e.g. 00:42:15)"
                className="flex-1 px-4 py-3 rounded-xl bg-black/55 border border-white/20 text-white font-mono text-lg font-black focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy}
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black transition disabled:opacity-45"
              >
                {busy ? 'Checking…' : 'Load Frame'}
              </button>
            </div>
            {errorMsg && <p className="text-xs font-bold text-red-300">{errorMsg}</p>}
          </form>
        )}

        {solo.stage === 'GUESSING' && (
          <form onSubmit={submitAnswer} className="flex gap-3">
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Enter Malayalam movie title (English or മലയാളം)…"
              disabled={!frameReady || solo.roundAnswered || busy}
              className="flex-1 px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white text-base font-bold focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!frameReady || !guess.trim() || solo.roundAnswered || busy}
              className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black disabled:opacity-45"
            >
              Submit →
            </button>
          </form>
        )}

        {solo.stage === 'SHOWING_RESULT' && solo.lastReveal && (
          <div className={`rounded-3xl border p-6 flex flex-wrap items-center justify-between gap-4 ${solo.lastReveal.isCorrect ? 'bg-emerald-500/15 border-emerald-400/50' : 'bg-red-500/15 border-red-400/45'}`}>
            <div>
              <p className={`text-xs font-black uppercase tracking-wider ${solo.lastReveal.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                {solo.lastReveal.isCorrect ? 'Correct! +1 pt' : solo.lastReveal.timedOut ? 'Time Expired!' : 'Incorrect!'}
              </p>
              <h2 className="text-2xl font-black text-white mt-0.5">
                {solo.lastReveal.title} ({solo.lastReveal.releaseYear})
              </h2>
              {solo.lastReveal.originalTitle !== solo.lastReveal.title && (
                <p className="text-base font-bold text-amber-300">{solo.lastReveal.originalTitle}</p>
              )}
            </div>
            <button
              onClick={nextRound}
              disabled={busy}
              className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black"
            >
              {solo.currentRound >= solo.totalRounds ? 'See Final Score' : 'Next Movie →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
