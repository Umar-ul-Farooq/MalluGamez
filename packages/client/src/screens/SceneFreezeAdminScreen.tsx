import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import YouTubeFramePlayer from '../components/YouTubeFramePlayer';

interface ChallengeRecord {
  id: string;
  movie_id: string;
  youtube_video_id: string;
  timestamp_seconds: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category?: string;
  is_active: boolean;
}

interface MovieWithChallenges {
  id: string;
  title: string;
  original_title: string;
  release_year: number;
  language: 'Malayalam';
  director?: string;
  aliases: string[];
  challenges: ChallengeRecord[];
}

function formatHMS(secs: number): string {
  const safe = Math.max(0, Math.floor(secs));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

function parseHMSPreview(input: string): number | null {
  const t = input.trim();
  if (!t) return null;
  if (/^\d+$/.test(t)) return Number(t);
  const parts = t.split(':');
  if (parts.length < 2 || parts.length > 3) return null;
  const nums = parts.map(Number);
  if (nums.some((n) => !Number.isInteger(n) || n < 0)) return null;
  if (parts.length === 2) {
    if (nums[1] >= 60) return null;
    return nums[0] * 60 + nums[1];
  }
  if (nums[1] >= 60 || nums[2] >= 60) return null;
  return nums[0] * 3600 + nums[1] * 60 + nums[2];
}

function extractVideoIdClient(input: string): string | null {
  const t = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(t)) return t;
  try {
    const u = new URL(t);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const s = u.pathname.replace(/^\/+/, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(s) ? s : null;
    }
    if (host.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = u.pathname.split('/').filter(Boolean);
      if (parts[1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[1])) return parts[1];
    }
  } catch {
    // ignore
  }
  return null;
}

export default function SceneFreezeAdminScreen() {
  const navigate = useNavigate();

  const [passcode, setPasscode] = useState(() => sessionStorage.getItem('sf_admin_passcode') || '');
  const [requiresPasscode, setRequiresPasscode] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [authError, setAuthError] = useState('');

  const [movies, setMovies] = useState<MovieWithChallenges[]>([]);
  const [loading, setLoading] = useState(true);
  const [bannerError, setBannerError] = useState('');
  const [bannerOk, setBannerOk] = useState('');

  // Movie Form
  const [editingMovieId, setEditingMovieId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [originalTitle, setOriginalTitle] = useState('');
  const [releaseYear, setReleaseYear] = useState('2013');
  const [director, setDirector] = useState('');
  const [aliasesText, setAliasesText] = useState('');

  // Challenge Form
  const [selectedMovieId, setSelectedMovieId] = useState('');
  const [editingChallengeId, setEditingChallengeId] = useState<string | null>(null);
  const [videoInput, setVideoInput] = useState('');
  const [timestampHms, setTimestampHms] = useState('00:05:00');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [category, setCategory] = useState('');
  const [isActive, setIsActive] = useState(true);

  // Preview & Verification State
  const [previewTarget, setPreviewTarget] = useState<{
    videoId: string;
    seconds: number;
    key: string;
  } | null>(null);
  const [previewMask, setPreviewMask] = useState(true);
  const [previewStatus, setPreviewStatus] = useState('');
  const [previewVideoTitle, setPreviewVideoTitle] = useState<string | undefined>(undefined);
  const [previewEmbedError, setPreviewEmbedError] = useState<number | null>(null);

  async function apiFetch(path: string, opts?: RequestInit) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(passcode ? { 'x-admin-passcode': passcode } : {}),
    };
    const res = await fetch(path, { ...opts, headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  }

  async function checkAuthAndLoad() {
    setLoading(true);
    setAuthError('');
    try {
      const auth = await apiFetch('/api/scene-freeze/admin/auth-status');
      setRequiresPasscode(Boolean(auth.requiresPasscode));
      setAuthorized(Boolean(auth.authorized));
      if (auth.authorized) {
        const list = await apiFetch('/api/scene-freeze/admin/movies');
        setMovies(list.movies || []);
        if (!selectedMovieId && list.movies?.length > 0) {
          setSelectedMovieId(list.movies[0].id);
        }
      }
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkAuthAndLoad();
  }, []);

  async function handlePasscodeSubmit(e: React.FormEvent) {
    e.preventDefault();
    sessionStorage.setItem('sf_admin_passcode', passcode);
    await checkAuthAndLoad();
  }

  function resetMovieForm() {
    setEditingMovieId(null);
    setTitle('');
    setOriginalTitle('');
    setReleaseYear('2013');
    setDirector('');
    setAliasesText('');
  }

  function startEditMovie(m: MovieWithChallenges) {
    setEditingMovieId(m.id);
    setTitle(m.title);
    setOriginalTitle(m.original_title);
    setReleaseYear(String(m.release_year));
    setDirector(m.director || '');
    setAliasesText(m.aliases.join('\n'));
  }

  async function handleSaveMovie(e: React.FormEvent) {
    e.preventDefault();
    setBannerError('');
    setBannerOk('');
    try {
      const aliases = aliasesText
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        title,
        original_title: originalTitle || title,
        release_year: Number(releaseYear),
        language: 'Malayalam',
        director,
        aliases,
      };

      if (editingMovieId) {
        await apiFetch(`/api/scene-freeze/admin/movies/${editingMovieId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setBannerOk('Movie updated.');
      } else {
        const res = await apiFetch('/api/scene-freeze/admin/movies', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setSelectedMovieId(res.movie.id);
        setBannerOk(`Added movie "${res.movie.title}".`);
      }
      resetMovieForm();
      await checkAuthAndLoad();
    } catch (err: any) {
      setBannerError(err.message);
    }
  }

  async function handleDeleteMovie(id: string) {
    if (!window.confirm('Delete this movie and all of its scene challenges?')) return;
    setBannerError('');
    try {
      await apiFetch(`/api/scene-freeze/admin/movies/${id}`, { method: 'DELETE' });
      if (selectedMovieId === id) setSelectedMovieId('');
      await checkAuthAndLoad();
    } catch (err: any) {
      setBannerError(err.message);
    }
  }

  function resetChallengeForm() {
    setEditingChallengeId(null);
    setVideoInput('');
    setTimestampHms('00:05:00');
    setDifficulty('medium');
    setCategory('');
    setIsActive(true);
  }

  function startEditChallenge(c: ChallengeRecord) {
    setSelectedMovieId(c.movie_id);
    setEditingChallengeId(c.id);
    setVideoInput(c.youtube_video_id);
    setTimestampHms(formatHMS(c.timestamp_seconds));
    setDifficulty(c.difficulty);
    setCategory(c.category || '');
    setIsActive(c.is_active);
  }

  async function handleSaveChallenge(e: React.FormEvent) {
    e.preventDefault();
    setBannerError('');
    setBannerOk('');
    try {
      const payload = {
        movie_id: selectedMovieId,
        youtube_video_id: videoInput,
        timestamp_hms: timestampHms,
        difficulty,
        category,
        is_active: isActive,
      };
      if (editingChallengeId) {
        await apiFetch(`/api/scene-freeze/admin/challenges/${editingChallengeId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setBannerOk('Challenge updated.');
      } else {
        await apiFetch('/api/scene-freeze/admin/challenges', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setBannerOk('Added YouTube scene challenge.');
      }
      resetChallengeForm();
      await checkAuthAndLoad();
    } catch (err: any) {
      setBannerError(err.message);
    }
  }

  async function handleToggleChallenge(id: string) {
    setBannerError('');
    try {
      await apiFetch(`/api/scene-freeze/admin/challenges/${id}/toggle`, { method: 'PATCH' });
      await checkAuthAndLoad();
    } catch (err: any) {
      setBannerError(err.message);
    }
  }

  async function handleDeleteChallenge(id: string) {
    if (!window.confirm('Delete this challenge?')) return;
    setBannerError('');
    try {
      await apiFetch(`/api/scene-freeze/admin/challenges/${id}`, { method: 'DELETE' });
      await checkAuthAndLoad();
    } catch (err: any) {
      setBannerError(err.message);
    }
  }

  function runVideoPreview(vidInput: string, hmsInput: string) {
    setBannerError('');
    const vid = extractVideoIdClient(vidInput);
    if (!vid) {
      setBannerError('Enter a valid 11-character YouTube video ID or URL before previewing.');
      return;
    }
    const secs = parseHMSPreview(hmsInput);
    if (secs === null) {
      setBannerError('Enter a valid timestamp in HH:MM:SS format (e.g. 01:25:30).');
      return;
    }
    setPreviewEmbedError(null);
    setPreviewVideoTitle(undefined);
    setPreviewStatus('Loading player…');
    setPreviewTarget({
      videoId: vid,
      seconds: secs,
      key: `prev-${vid}-${secs}-${Date.now()}`,
    });
  }

  const convertedSeconds = parseHMSPreview(timestampHms);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-950 text-white">
        Loading Scene Freeze Admin…
      </div>
    );
  }

  if (requiresPasscode && !authorized) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-950 text-white p-6">
        <form
          onSubmit={handlePasscodeSubmit}
          className="bg-white/5 border border-white/15 rounded-3xl p-8 max-w-sm w-full space-y-4 text-center"
        >
          <div className="text-4xl">🔐</div>
          <h1 className="text-2xl font-black">Scene Freeze Admin</h1>
          <p className="text-xs text-white/60">Enter ADMIN_PASSCODE to manage verified Malayalam movie scenes.</p>
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Admin passcode"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white"
          />
          {authError && <p className="text-xs text-red-400">{authError}</p>}
          <button type="submit" className="w-full py-3 rounded-xl bg-amber-500 text-black font-black">
            Unlock Admin
          </button>
          <button type="button" onClick={() => navigate('/')} className="text-xs text-white/40 hover:text-white">
            ← Back to MalluGamez
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="btn-secondary text-sm px-4 py-2">
              ← Home
            </button>
            <div>
              <h1 className="text-2xl font-black">🎬 Scene Freeze – Movie & Timestamp Admin</h1>
              <p className="text-xs text-white/55">
                Add verified Malayalam movies, YouTube video IDs, exact HH:MM:SS timestamps, and test embed permissions.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1.5 rounded-full bg-white/10 font-bold">
              Movies: {movies.length}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
              Active Scenes: {movies.reduce((acc, m) => acc + m.challenges.filter((c) => c.is_active).length, 0)}
            </span>
          </div>
        </div>

        {bannerError && (
          <div className="bg-red-500/20 border border-red-400/50 rounded-2xl px-4 py-3 text-sm text-red-200 font-semibold">
            ⚠️ {bannerError}
          </div>
        )}
        {bannerOk && (
          <div className="bg-emerald-500/20 border border-emerald-400/50 rounded-2xl px-4 py-3 text-sm text-emerald-200 font-semibold">
            ✓ {bannerOk}
          </div>
        )}

        {/* Top Grid: Forms + Live YouTube Embed Verifier */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form 1: Add / Edit Malayalam Movie */}
          <form
            onSubmit={handleSaveMovie}
            className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-black text-base">
                {editingMovieId ? '✏️ Edit Movie' : '1. Add Malayalam Movie'}
              </h2>
              {editingMovieId && (
                <button type="button" onClick={resetMovieForm} className="text-xs text-white/50 underline">
                  Cancel
                </button>
              )}
            </div>

            <div className="space-y-2 text-xs">
              <label className="block text-white/60 font-bold">Title (Malayalam Unicode or Display)</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ദൃശ്യം"
                required
                className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div>
                <label className="block text-white/60 font-bold mb-1">English Title</label>
                <input
                  value={originalTitle}
                  onChange={(e) => setOriginalTitle(e.target.value)}
                  placeholder="Drishyam"
                  required
                  className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white"
                />
              </div>
              <div>
                <label className="block text-white/60 font-bold mb-1">Release Year</label>
                <input
                  type="number"
                  value={releaseYear}
                  onChange={(e) => setReleaseYear(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white"
                />
              </div>
            </div>

            <div className="text-xs">
              <label className="block text-white/60 font-bold mb-1">Director (Optional)</label>
              <input
                value={director}
                onChange={(e) => setDirector(e.target.value)}
                placeholder="Jeethu Joseph"
                className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white"
              />
            </div>

            <div className="text-xs">
              <label className="block text-white/60 font-bold mb-1">
                Accepted Aliases (English & Malayalam, comma/line separated)
              </label>
              <textarea
                value={aliasesText}
                onChange={(e) => setAliasesText(e.target.value)}
                rows={3}
                placeholder={'Drishyam\nദൃശ്യം\nDrishyam (2013)'}
                className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-sm"
            >
              {editingMovieId ? 'Save Movie Changes' : 'Save Malayalam Movie'}
            </button>
          </form>

          {/* Form 2: Add / Edit YouTube Scene Challenge */}
          <form
            onSubmit={handleSaveChallenge}
            className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-black text-base">
                {editingChallengeId ? '✏️ Edit Scene Challenge' : '2. Add YouTube Scene'}
              </h2>
              {editingChallengeId && (
                <button type="button" onClick={resetChallengeForm} className="text-xs text-white/50 underline">
                  Cancel
                </button>
              )}
            </div>

            <div className="text-xs">
              <label className="block text-white/60 font-bold mb-1">Movie</label>
              <select
                value={selectedMovieId}
                onChange={(e) => setSelectedMovieId(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-xl bg-gray-900 border border-white/15 text-white"
              >
                <option value="">-- Select Movie --</option>
                {movies.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.original_title} ({m.release_year})
                  </option>
                ))}
              </select>
            </div>

            <div className="text-xs">
              <label className="block text-white/60 font-bold mb-1">YouTube Video ID or URL</label>
              <input
                value={videoInput}
                onChange={(e) => setVideoInput(e.target.value)}
                placeholder="11-char ID or https://youtu.be/..."
                required
                className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div>
                <label className="block text-white/60 font-bold mb-1">
                  Timestamp (HH:MM:SS)
                </label>
                <input
                  value={timestampHms}
                  onChange={(e) => setTimestampHms(e.target.value)}
                  placeholder="01:25:30"
                  required
                  className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white font-mono"
                />
                <span className="text-[11px] text-amber-300 block mt-1">
                  {convertedSeconds !== null ? `= ${convertedSeconds} seconds` : 'Invalid HH:MM:SS'}
                </span>
              </div>
              <div>
                <label className="block text-white/60 font-bold mb-1">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl bg-gray-900 border border-white/15 text-white"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs items-center">
              <div>
                <label className="block text-white/60 font-bold mb-1">Scene Tag (Optional)</label>
                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Climax / Song"
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white"
                />
              </div>
              <label className="flex items-center gap-2 pt-5 cursor-pointer font-bold text-white/80">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500"
                />
                Active in game
              </label>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => runVideoPreview(videoInput, timestampHms)}
                className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
              >
                ▶ Preview & Verify
              </button>
              <button
                type="submit"
                disabled={!selectedMovieId}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black font-black text-xs"
              >
                {editingChallengeId ? 'Update Scene' : 'Save Scene'}
              </button>
            </div>
          </form>

          {/* Panel 3: Live YouTube Embed & Spoiler Audit Preview */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-black text-base">3. Scene Frame & Embed Tester</h2>
              <label className="flex items-center gap-1.5 text-[11px] font-bold text-white/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={previewMask}
                  onChange={(e) => setPreviewMask(e.target.checked)}
                />
                Guess Mask On
              </label>
            </div>

            {previewTarget ? (
              <div className="space-y-2.5">
                <YouTubeFramePlayer
                  videoId={previewTarget.videoId}
                  timestampSeconds={previewTarget.seconds}
                  challengeKey={previewTarget.key}
                  guessMaskEnabled={previewMask}
                  previewMode={true}
                  onStatusChange={(s) =>
                    setPreviewStatus(
                      s === 'paused_ready'
                        ? `Paused cleanly at ${formatHMS(previewTarget.seconds)} ✓ (Embeddable)`
                        : `Player status: ${s}`
                    )
                  }
                  onEmbedError={(code) => {
                    setPreviewEmbedError(code);
                    setPreviewStatus(`Embed blocked or unavailable (Error code ${code})`);
                  }}
                  onVideoMetadata={({ title: ytTitle, landedSeconds }) => {
                    setPreviewVideoTitle(ytTitle);
                    setPreviewStatus(
                      `Paused cleanly at ${formatHMS(landedSeconds)} ✓ (Embed Permitted)`
                    );
                  }}
                />
                <div className="bg-black/30 border border-white/10 rounded-xl p-3 text-xs space-y-1">
                  <p className={previewEmbedError !== null ? 'text-red-300 font-bold' : 'text-emerald-300 font-bold'}>
                    {previewStatus}
                  </p>
                  {previewVideoTitle && (
                    <p className="text-white/60 text-[11px]">
                      YouTube reported title: <span className="text-white font-semibold">{previewVideoTitle}</span>
                    </p>
                  )}
                  <p className="text-white/40 text-[10px]">
                    Check visually with Guess Mask On that no movie title watermark gives away the answer.
                  </p>
                </div>
              </div>
            ) : (
              <div className="aspect-video rounded-2xl bg-black/40 border border-dashed border-white/15 flex flex-col items-center justify-center text-center p-6 text-white/40 text-xs">
                <span className="text-3xl mb-2">🎞️</span>
                Enter a YouTube Video ID and HH:MM:SS timestamp (or click Test on any saved scene below) to verify embedding & frame accuracy.
              </div>
            )}
          </div>
        </div>

        {/* Saved Movies & Challenges Table */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
          <h2 className="font-black text-lg">Saved Malayalam Movies & Verified Challenges</h2>
          {movies.length === 0 ? (
            <p className="text-white/40 text-sm py-6 text-center">
              Database is empty. Add your first verified Malayalam movie and YouTube scene above.
            </p>
          ) : (
            <div className="space-y-4">
              {movies.map((m) => (
                <div key={m.id} className="bg-black/30 border border-white/10 rounded-2xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="ml-text font-black text-lg text-white">{m.title}</span>
                        <span className="text-amber-300 font-bold text-sm">
                          {m.original_title} ({m.release_year})
                        </span>
                        {m.director && <span className="text-xs text-white/50">• Dir: {m.director}</span>}
                      </div>
                      <p className="text-[11px] text-white/50 mt-0.5">
                        Accepted: {m.aliases.join(' | ')}
                      </p>
                    </div>
                    <div className="flex gap-2 text-xs">
                      <button
                        onClick={() => startEditMovie(m)}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 font-bold"
                      >
                        Edit Movie
                      </button>
                      <button
                        onClick={() => handleDeleteMovie(m.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-300 font-bold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {m.challenges.length === 0 ? (
                    <p className="text-xs text-amber-300/70">No scenes added yet for this movie.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {m.challenges.map((c) => (
                        <div
                          key={c.id}
                          className={`rounded-xl p-3 border text-xs flex flex-col justify-between gap-2 ${
                            c.is_active
                              ? 'bg-white/5 border-white/15'
                              : 'bg-white/[0.02] border-white/5 opacity-55'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono font-bold text-cyan-300">{c.youtube_video_id}</span>
                            <span className="px-2 py-0.5 rounded-full bg-white/10 uppercase text-[10px] font-black">
                              {c.difficulty}
                            </span>
                          </div>
                          <div className="text-white/80">
                            Timestamp: <strong className="font-mono">{formatHMS(c.timestamp_seconds)}</strong> ({c.timestamp_seconds}s)
                            {c.category && <span className="text-white/50 ml-1">• {c.category}</span>}
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <button
                              onClick={() => runVideoPreview(c.youtube_video_id, formatHMS(c.timestamp_seconds))}
                              className="px-2.5 py-1 rounded bg-indigo-500/30 hover:bg-indigo-500/50 text-indigo-200 font-bold"
                            >
                              Test Frame
                            </button>
                            <button
                              onClick={() => handleToggleChallenge(c.id)}
                              className={`px-2.5 py-1 rounded font-bold ${
                                c.is_active
                                  ? 'bg-emerald-500/25 text-emerald-200'
                                  : 'bg-amber-500/25 text-amber-200'
                              }`}
                            >
                              {c.is_active ? 'Active' : 'Inactive'}
                            </button>
                            <button
                              onClick={() => startEditChallenge(c)}
                              className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 font-bold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteChallenge(c.id)}
                              className="px-2.5 py-1 rounded bg-red-500/20 text-red-300 font-bold"
                            >
                              Del
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
