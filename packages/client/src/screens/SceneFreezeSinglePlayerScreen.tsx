import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import YouTubeFramePlayer from '../components/YouTubeFramePlayer';

type DifficultyOption = 'mixed' | 'easy' | 'medium' | 'hard';

interface SingleChallenge {
  challengeId: string;
  youtubeVideoId: string;
  timestampSeconds: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string | null;
}

interface RevealPayload {
  title: string;
  originalTitle: string;
  releaseYear: number;
  director?: string;
}

export default function SceneFreezeSinglePlayerScreen() {
  const navigate = useNavigate();

  const [difficulty, setDifficulty] = useState<DifficultyOption>('mixed');
  const [totalRounds, setTotalRounds] = useState(5);
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [activeDbCount, setActiveDbCount] = useState<number | null>(null);

  const [sessionId, setSessionId] = useState('');
  const [inGame, setInGame] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [challenge, setChallenge] = useState<SingleChallenge | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [remaining, setRemaining] = useState(30);

  const [guess, setGuess] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [resultInfo, setResultInfo] = useState<{
    isCorrect: boolean;
    reveal: RevealPayload;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetch('/api/scene-freeze/stats')
      .then((r) => r.json())
      .then((d) => setActiveDbCount(typeof d.activeChallenges === 'number' ? d.activeChallenges : 0))
      .catch(() => setActiveDbCount(null));
  }, []);

  // Countdown starts ONLY after frame pauses at timestamp
  useEffect(() => {
    if (!inGame || completed || !videoReady || submitted || !challenge) return;

    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          void submitGuessToServer(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inGame, completed, videoReady, submitted, challenge?.challengeId]);

  async function startGame() {
    setErrorMsg('');
    try {
      const res = await fetch('/api/scene-freeze/single/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty, totalRounds, timerSeconds }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not start game');

      setSessionId(data.sessionId);
      setCurrentRound(data.currentRound);
      setScore(data.score);
      setChallenge(data.challenge);
      setRemaining(timerSeconds);
      setVideoReady(false);
      setGuess('');
      setSubmitted(false);
      setResultInfo(null);
      setCompleted(false);
      setInGame(true);
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  }

  async function handleEmbedError() {
    if (!sessionId || !challenge) return;
    try {
      const res = await fetch('/api/scene-freeze/single/skip-unavailable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, challengeId: challenge.challengeId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed skipping challenge');
      if (data.completed) {
        setCompleted(true);
        setChallenge(null);
        setErrorMsg(data.notice || 'No playable scenes remain.');
      } else {
        setChallenge(data.challenge);
        setRemaining(timerSeconds);
        setVideoReady(false);
        setGuess('');
        setSubmitted(false);
        setResultInfo(null);
      }
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  }

  async function submitGuessToServer(timedOut = false) {
    if (submitted || !sessionId || !challenge) return;
    if (!timedOut && !guess.trim()) return;

    setSubmitted(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/scene-freeze/single/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          challengeId: challenge.challengeId,
          guess: timedOut ? '' : guess,
          timedOut,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed submitting guess');
      setScore(data.score);
      setResultInfo({ isCorrect: data.isCorrect, reveal: data.reveal });
    } catch (err: any) {
      setErrorMsg(err.message);
      setSubmitted(false);
    }
  }

  async function handleNextRound() {
    if (!sessionId) return;
    try {
      const res = await fetch('/api/scene-freeze/single/next', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not advance');
      if (data.completed) {
        setCompleted(true);
        setChallenge(null);
      } else {
        setCurrentRound(data.currentRound);
        setScore(data.score);
        setChallenge(data.challenge);
        setRemaining(timerSeconds);
        setVideoReady(false);
        setGuess('');
        setSubmitted(false);
        setResultInfo(null);
      }
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  }

  // ── SETUP VIEW ────────────────────────────────────────────────────────────
  if (!inGame) {
    return (
      <div className="h-full overflow-y-auto bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 text-white p-6 flex flex-col items-center justify-center">
        <div className="max-w-md w-full bg-white/5 border border-white/15 rounded-3xl p-6 space-y-5 shadow-2xl">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/')} className="btn-secondary text-xs px-3 py-1.5">
              ← Home
            </button>
            <button
              onClick={() => navigate('/admin/scene-freeze')}
              className="text-xs font-bold text-amber-300 underline"
            >
              ⚙️ Manage Scenes ({activeDbCount ?? '…'})
            </button>
          </div>

          <div className="text-center space-y-1">
            <div className="text-5xl">🎞️🎬</div>
            <h1 className="text-2xl font-black">Scene Freeze – Solo Mode</h1>
            <p className="text-xs text-white/60">
              Identify the Malayalam movie from a real paused YouTube video frame!
            </p>
          </div>

          {activeDbCount === 0 && (
            <div className="bg-amber-500/15 border border-amber-400/40 rounded-2xl p-3 text-xs text-amber-200 text-center">
              No verified scenes in database yet. Open Admin above to add movies & YouTube timestamps.
            </div>
          )}

          {errorMsg && (
            <div className="bg-red-500/20 border border-red-400/40 rounded-xl p-3 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-white/55 font-bold uppercase block mb-1.5">Difficulty</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['mixed', 'easy', 'medium', 'hard'] as DifficultyOption[]).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`py-2 rounded-xl font-bold capitalize border ${
                      difficulty === d ? 'bg-amber-500 text-black border-amber-300' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-white/55 font-bold uppercase block mb-1.5">Rounds</label>
                <div className="grid grid-cols-3 gap-1">
                  {[5, 10, 15].map((n) => (
                    <button
                      key={n}
                      onClick={() => setTotalRounds(n)}
                      className={`py-2 rounded-xl font-bold border ${
                        totalRounds === n ? 'bg-emerald-500 text-black border-emerald-300' : 'bg-white/5 border-white/10'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-white/55 font-bold uppercase block mb-1.5">Timer</label>
                <div className="grid grid-cols-3 gap-1">
                  {[20, 30, 45].map((s) => (
                    <button
                      key={s}
                      onClick={() => setTimerSeconds(s)}
                      className={`py-2 rounded-xl font-bold border ${
                        timerSeconds === s ? 'bg-cyan-500 text-black border-cyan-300' : 'bg-white/5 border-white/10'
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
            disabled={activeDbCount === 0}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 disabled:opacity-40 text-black font-black text-base shadow-xl"
          >
            🎬 Start Solo Challenge
          </button>
        </div>
      </div>
    );
  }

  // ── FINAL SCORE VIEW ──────────────────────────────────────────────────────
  if (completed) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 bg-gray-950 text-white text-center space-y-6">
        <div className="text-7xl">🏆</div>
        <div>
          <p className="text-xs uppercase tracking-widest text-amber-300 font-black">Challenge Complete</p>
          <h2 className="text-4xl font-black mt-1">
            Final Score: {score} / {totalRounds}
          </h2>
          {errorMsg && <p className="text-xs text-amber-300 mt-2">{errorMsg}</p>}
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setInGame(false)}
            className="px-6 py-3 rounded-2xl bg-amber-500 text-black font-black"
          >
            Play Again
          </button>
          <button onClick={() => navigate('/')} className="btn-secondary px-5 py-3 rounded-2xl">
            ← Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-black via-gray-950 to-slate-950 text-white p-4 sm:p-6">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setInGame(false)} className="btn-secondary text-xs px-3 py-1.5">
              ← Quit
            </button>
            <span className="text-xs font-bold bg-white/10 px-3 py-1 rounded-full">
              Round {currentRound} / {totalRounds}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-mono font-black text-amber-300">Score: {score}</span>
            <span
              className={`px-3 py-1 rounded-xl font-mono font-black text-sm border ${
                videoReady && remaining <= 5
                  ? 'bg-red-500/30 border-red-400 text-red-200'
                  : 'bg-white/10 border-white/15'
              }`}
            >
              {videoReady ? `⏱ ${remaining}s` : '⏳ Seeking'}
            </span>
          </div>
        </div>

        {challenge && (
          <YouTubeFramePlayer
            videoId={challenge.youtubeVideoId}
            timestampSeconds={challenge.timestampSeconds}
            challengeKey={`${sessionId}-${challenge.challengeId}-${currentRound}`}
            guessMaskEnabled={!resultInfo}
            onStatusChange={(s) => {
              if (s === 'paused_ready') {
                setVideoReady(true);
                setTimeout(() => inputRef.current?.focus(), 80);
              }
            }}
            onEmbedError={handleEmbedError}
          />
        )}

        {errorMsg && (
          <div className="bg-red-500/20 border border-red-400/50 rounded-xl p-3 text-xs text-red-200 text-center">
            {errorMsg}
          </div>
        )}

        {resultInfo ? (
          <div
            className={`rounded-3xl p-6 border-2 text-center space-y-3 ${
              resultInfo.isCorrect
                ? 'bg-emerald-950/60 border-emerald-400'
                : 'bg-red-950/60 border-red-400'
            }`}
          >
            <p className="text-sm font-black uppercase">
              {resultInfo.isCorrect ? '🎉 Correct! +1 Point' : '❌ Better luck next frame!'}
            </p>
            <h2 className="ml-text text-3xl font-black">{resultInfo.reveal.title}</h2>
            <p className="text-xl font-bold text-amber-300">
              {resultInfo.reveal.originalTitle} ({resultInfo.reveal.releaseYear})
            </p>
            <button
              onClick={handleNextRound}
              className="px-8 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black"
            >
              {currentRound >= totalRounds ? 'View Final Score' : 'Next Scene →'}
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submitGuessToServer(false);
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              disabled={!videoReady || submitted}
              placeholder={
                videoReady
                  ? 'Type Malayalam or English movie name…'
                  : 'Waiting for scene frame to pause…'
              }
              className="flex-1 px-4 py-3.5 rounded-2xl bg-white/10 border-2 border-white/20 focus:border-amber-400 focus:outline-none text-white font-bold disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!videoReady || submitted || !guess.trim()}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 disabled:opacity-40 text-black font-black"
            >
              Submit Answer
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
