import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import YouTubeFramePlayer from '../components/YouTubeFramePlayer';

type VerificationStatus = 'verified_playable' | 'unverified' | 'unavailable';
type SubtitleStatus = 'none' | 'selectable_cc_disabled' | 'hardcoded' | 'unknown';
type FilterMode = 'all' | 'verified_playable' | 'unverified' | 'unavailable' | 'with_subtitles' | 'hardcoded';

interface AdminMovie {
  id: string;
  title: string;
  original_title: string;
  release_year: number;
  language: string;
  actors?: string[];
  director?: string;
  genre?: string;
  youtube_video_id: string;
  duration_seconds?: number;
  accepted_english_answers: string[];
  accepted_malayalam_answers: string[];
  aliases: string[];
  verification_status: VerificationStatus;
  subtitle_status: SubtitleStatus;
  is_active: boolean;
}

interface AdminStats {
  total_movies: number;
  active_movies: number;
  verified_playable_movies: number;
  unverified_movies: number;
  unavailable_movies: number;
  movies_with_subtitles: number;
  movies_with_selectable_subtitles: number;
  movies_with_hardcoded_subtitles: number;
}

const ADMIN_KEY_STORAGE = 'chitram_sf_admin_key';

function formatSecs(secs?: number): string {
  if (!secs || secs <= 0) return '—';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export default function SceneFreezeAdminScreen() {
  const navigate = useNavigate();
  const [adminKey, setAdminKey] = useState<string>(() => sessionStorage.getItem(ADMIN_KEY_STORAGE) || '');
  const [authenticated, setAuthenticated] = useState(false);
  const [authInput, setAuthInput] = useState(adminKey || '');
  const [authError, setAuthError] = useState('');

  const [movies, setMovies] = useState<AdminMovie[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  // Add / Edit Movie form fields (NO timestamps)
  const [editingMovieId, setEditingMovieId] = useState<string | null>(null);
  const [mTitle, setMTitle] = useState('');
  const [mOriginalTitle, setMOriginalTitle] = useState('');
  const [mYear, setMYear] = useState('2013');
  const [mActors, setMActors] = useState('');
  const [mDirector, setMDirector] = useState('');
  const [mGenre, setMGenre] = useState('Drama');
  const [mVideoInput, setMVideoInput] = useState('');
  const [mEnglishAnswers, setMEnglishAnswers] = useState('');
  const [mMalayalamAnswers, setMMalayalamAnswers] = useState('');
  const [mVerification, setMVerification] = useState<VerificationStatus>('verified_playable');
  const [mSubtitleStatus, setMSubtitleStatus] = useState<SubtitleStatus>('none');
  const [mActive, setMActive] = useState(true);

  const [oembedCheck, setOembedCheck] = useState<string | null>(null);
  const [previewMovie, setPreviewMovie] = useState<AdminMovie | null>(null);

  async function apiFetch(url: string, options?: RequestInit, keyOverride?: string) {
    const key = keyOverride ?? adminKey;
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'x-admin-key': key,
        ...(options?.headers || {}),
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    return data;
  }

  async function loadAll(keyToUse = adminKey) {
    setLoading(true);
    try {
      const mRes = await apiFetch('/api/scene-freeze/admin/movies', undefined, keyToUse);
      setMovies(mRes.movies || []);
      setStats(mRes.stats || null);
      setAuthenticated(true);
    } catch (err: any) {
      setAuthenticated(false);
      setAuthError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (adminKey) {
      loadAll(adminKey);
    }
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    try {
      await apiFetch('/api/scene-freeze/admin/auth', {
        method: 'POST',
        body: JSON.stringify({ adminKey: authInput }),
      }, authInput);
      sessionStorage.setItem(ADMIN_KEY_STORAGE, authInput);
      setAdminKey(authInput);
      await loadAll(authInput);
    } catch (err: any) {
      setAuthError(err.message || 'Invalid admin passcode');
    }
  }

  function resetForm() {
    setEditingMovieId(null);
    setMTitle('');
    setMOriginalTitle('');
    setMYear('2013');
    setMActors('');
    setMDirector('');
    setMGenre('Comedy');
    setMVideoInput('');
    setMEnglishAnswers('');
    setMMalayalamAnswers('');
    setMVerification('verified_playable');
    setMSubtitleStatus('none');
    setMActive(true);
    setOembedCheck(null);
  }

  function startEditMovie(m: AdminMovie) {
    setEditingMovieId(m.id);
    setMTitle(m.title);
    setMOriginalTitle(m.original_title);
    setMYear(String(m.release_year));
    setMActors((m.actors || []).join(', '));
    setMDirector(m.director || '');
    setMGenre(m.genre || 'Comedy');
    setMVideoInput(m.youtube_video_id);
    setMEnglishAnswers(m.accepted_english_answers.join(', '));
    setMMalayalamAnswers(m.accepted_malayalam_answers.join(', '));
    setMVerification(m.verification_status || 'unverified');
    setMSubtitleStatus(m.subtitle_status || 'unknown');
    setMActive(m.is_active);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSaveMovie(e: React.FormEvent) {
    e.preventDefault();
    setBanner(null);
    try {
      const payload = {
        title: mTitle,
        original_title: mOriginalTitle || mTitle,
        release_year: Number(mYear),
        language: 'Malayalam',
        actors: mActors.split(',').map((s) => s.trim()).filter(Boolean),
        director: mDirector || undefined,
        genre: mGenre || undefined,
        youtube_video_id: mVideoInput.trim(),
        accepted_english_answers: mEnglishAnswers.split(',').map((s) => s.trim()).filter(Boolean),
        accepted_malayalam_answers: mMalayalamAnswers.split(',').map((s) => s.trim()).filter(Boolean),
        verification_status: mVerification,
        subtitle_status: mSubtitleStatus,
        is_active: mActive,
      };

      if (editingMovieId) {
        await apiFetch(`/api/scene-freeze/admin/movies/${editingMovieId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
        setBanner({ type: 'ok', text: `Updated "${mTitle}" in Malayalam movie library.` });
      } else {
        await apiFetch('/api/scene-freeze/admin/movies', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setBanner({ type: 'ok', text: `Added "${mTitle}" to Malayalam movie library.` });
      }

      resetForm();
      await loadAll();
    } catch (err: any) {
      setBanner({ type: 'err', text: err.message });
    }
  }

  async function handleToggleActive(movieId: string) {
    setBanner(null);
    try {
      await apiFetch(`/api/scene-freeze/admin/movies/${movieId}/toggle`, { method: 'POST' });
      await loadAll();
    } catch (err: any) {
      setBanner({ type: 'err', text: err.message });
    }
  }

  async function handleDeleteMovie(movieId: string, title: string) {
    if (!window.confirm(`Delete "${title}" from the library?`)) return;
    try {
      await apiFetch(`/api/scene-freeze/admin/movies/${movieId}`, { method: 'DELETE' });
      setBanner({ type: 'ok', text: `Removed "${title}".` });
      if (editingMovieId === movieId) resetForm();
      await loadAll();
    } catch (err: any) {
      setBanner({ type: 'err', text: err.message });
    }
  }

  async function handleVerifyEmbed() {
    setOembedCheck(null);
    if (!mVideoInput.trim()) return;
    try {
      const res = await apiFetch(`/api/scene-freeze/admin/verify-embed/${encodeURIComponent(mVideoInput.trim())}`);
      if (res.oembedOk) {
        setOembedCheck(`Embed metadata OK: "${res.youtubeTitle}" (${res.authorName || 'YouTube'})`);
      } else {
        setOembedCheck(`Warning: ${res.message || 'Embedding blocked or unavailable'}`);
      }
    } catch (err: any) {
      setOembedCheck(`Error: ${err.message}`);
    }
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white/5 border border-white/15 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🔑</span>
            <div>
              <h1 className="text-2xl font-black">Scene Freeze Admin</h1>
              <p className="text-xs text-white/50">Malayalam Movie Library Management</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block text-sm font-semibold text-white/80">
              Admin Passcode
              <input
                type="password"
                value={authInput}
                onChange={(e) => setAuthInput(e.target.value)}
                placeholder="Enter admin key (default: mallugamez-admin)"
                className="mt-2 w-full px-4 py-3 rounded-xl bg-black/50 border border-white/20 text-white focus:border-amber-400 focus:outline-none"
              />
            </label>
            {authError && <p className="text-xs font-semibold text-red-400">{authError}</p>}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold"
              >
                Back Home
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black"
              >
                Unlock Admin
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const computedStats: AdminStats = stats ?? {
    total_movies: movies.length,
    active_movies: movies.filter((m) => m.is_active && m.verification_status === 'verified_playable').length,
    verified_playable_movies: movies.filter((m) => m.verification_status === 'verified_playable').length,
    unverified_movies: movies.filter((m) => m.verification_status === 'unverified').length,
    unavailable_movies: movies.filter((m) => m.verification_status === 'unavailable').length,
    movies_with_selectable_subtitles: movies.filter((m) => m.subtitle_status === 'selectable_cc_disabled').length,
    movies_with_hardcoded_subtitles: movies.filter((m) => m.subtitle_status === 'hardcoded').length,
    movies_with_subtitles: movies.filter((m) => m.subtitle_status === 'selectable_cc_disabled' || m.subtitle_status === 'hardcoded').length,
  };

  const filteredMovies = movies.filter((m) => {
    if (filterMode === 'verified_playable' && m.verification_status !== 'verified_playable') return false;
    if (filterMode === 'unverified' && m.verification_status !== 'unverified') return false;
    if (filterMode === 'unavailable' && m.verification_status !== 'unavailable') return false;
    if (filterMode === 'with_subtitles' && m.subtitle_status !== 'selectable_cc_disabled' && m.subtitle_status !== 'hardcoded') return false;
    if (filterMode === 'hardcoded' && m.subtitle_status !== 'hardcoded') return false;

    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      m.title.toLowerCase().includes(q)
      || m.original_title.toLowerCase().includes(q)
      || m.youtube_video_id.toLowerCase().includes(q)
      || (m.director || '').toLowerCase().includes(q)
      || (m.genre || '').toLowerCase().includes(q)
      || (m.actors || []).some((a) => a.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-[#0c0a09] text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition font-bold text-sm"
              title="Back to Home"
            >
              ←
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-amber-300 flex items-center gap-2">
                🎬 Scene Freeze – Malayalam Movie Library
              </h1>
              <p className="text-xs text-white/55">
                {computedStats.active_movies} active playable / {computedStats.total_movies} total catalog • Captions suppressed via API (`cc_load_policy=0` + `unloadModule`)
              </p>
            </div>
          </div>
          {loading && <span className="text-xs text-amber-300 font-semibold">Refreshing…</span>}
        </div>

        {/* 6 Admin Verification & Subtitle Dashboard Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`text-left p-4 rounded-2xl border transition ${filterMode === 'all' ? 'bg-white/15 border-amber-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
          >
            <p className="text-[11px] uppercase tracking-wider text-white/55 font-bold">Total Movies</p>
            <p className="text-2xl font-black text-white mt-1">{computedStats.total_movies}</p>
          </button>

          <button
            type="button"
            onClick={() => setFilterMode('verified_playable')}
            className={`text-left p-4 rounded-2xl border transition ${filterMode === 'verified_playable' ? 'bg-emerald-500/20 border-emerald-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
          >
            <p className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold">Verified Playable</p>
            <p className="text-2xl font-black text-emerald-200 mt-1">{computedStats.verified_playable_movies}</p>
          </button>

          <button
            type="button"
            onClick={() => setFilterMode('unverified')}
            className={`text-left p-4 rounded-2xl border transition ${filterMode === 'unverified' ? 'bg-amber-500/20 border-amber-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
          >
            <p className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">Unverified</p>
            <p className="text-2xl font-black text-amber-200 mt-1">{computedStats.unverified_movies}</p>
          </button>

          <button
            type="button"
            onClick={() => setFilterMode('unavailable')}
            className={`text-left p-4 rounded-2xl border transition ${filterMode === 'unavailable' ? 'bg-red-500/20 border-red-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
          >
            <p className="text-[11px] uppercase tracking-wider text-red-300 font-bold">Unavailable Videos</p>
            <p className="text-2xl font-black text-red-200 mt-1">{computedStats.unavailable_movies}</p>
          </button>

          <button
            type="button"
            onClick={() => setFilterMode('with_subtitles')}
            className={`text-left p-4 rounded-2xl border transition ${filterMode === 'with_subtitles' ? 'bg-sky-500/20 border-sky-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
          >
            <p className="text-[11px] uppercase tracking-wider text-sky-300 font-bold">With Subtitles</p>
            <p className="text-2xl font-black text-sky-200 mt-1">{computedStats.movies_with_subtitles}</p>
          </button>

          <button
            type="button"
            onClick={() => setFilterMode('hardcoded')}
            className={`text-left p-4 rounded-2xl border transition ${filterMode === 'hardcoded' ? 'bg-purple-500/20 border-purple-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
          >
            <p className="text-[11px] uppercase tracking-wider text-purple-300 font-bold">Hardcoded Subs</p>
            <p className="text-2xl font-black text-purple-200 mt-1">{computedStats.movies_with_hardcoded_subtitles}</p>
          </button>
        </div>

        {banner && (
          <div className={`px-4 py-3 rounded-xl border text-sm font-semibold flex items-center gap-2 ${banner.type === 'ok' ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200' : 'bg-red-500/15 border-red-400/40 text-red-200'}`}>
            <span>{banner.type === 'ok' ? '✅' : '⚠️'}</span>
            <span>{banner.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Movie Library Form (NO timestamps!) */}
          <form onSubmit={handleSaveMovie} className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 space-y-3.5 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold flex items-center gap-2 text-amber-300">
                <span>➕</span> {editingMovieId ? 'Edit Malayalam Movie' : 'Add Malayalam Movie'}
              </h2>
              {editingMovieId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-white/60 hover:text-white"
                >
                  ✕ Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                value={mTitle}
                onChange={(e) => setMTitle(e.target.value)}
                placeholder="Movie Title (English)"
                required
                className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
              />
              <input
                type="number"
                value={mYear}
                onChange={(e) => setMYear(e.target.value)}
                placeholder="Year"
                required
                className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
              />
            </div>

            <input
              value={mOriginalTitle}
              onChange={(e) => setMOriginalTitle(e.target.value)}
              placeholder="Malayalam Title (e.g. കഥ പറയുമ്പോൾ)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                value={mDirector}
                onChange={(e) => setMDirector(e.target.value)}
                placeholder="Director (optional)"
                className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
              />
              <input
                value={mGenre}
                onChange={(e) => setMGenre(e.target.value)}
                placeholder="Genre (e.g. Thriller, Comedy)"
                className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
              />
            </div>

            <input
              value={mActors}
              onChange={(e) => setMActors(e.target.value)}
              placeholder="Main Actors (comma separated)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
            />

            <div className="flex gap-2">
              <input
                value={mVideoInput}
                onChange={(e) => setMVideoInput(e.target.value)}
                placeholder="YouTube Video ID or URL (optional if unverified)"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm font-mono"
              />
              <button
                type="button"
                onClick={handleVerifyEmbed}
                className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold shrink-0"
              >
                🛡️ Check Embed
              </button>
            </div>
            {oembedCheck && (
              <p className={`text-xs font-semibold ${oembedCheck.startsWith('Embed') ? 'text-emerald-300' : 'text-amber-300'}`}>
                {oembedCheck}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <label className="text-[11px] font-bold uppercase text-white/55">
                Verification
                <select
                  value={mVerification}
                  onChange={(e) => setMVerification(e.target.value as VerificationStatus)}
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
                >
                  <option value="verified_playable">Verified Playable</option>
                  <option value="unverified">Unverified</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </label>
              <label className="text-[11px] font-bold uppercase text-white/55">
                Subtitles
                <select
                  value={mSubtitleStatus}
                  onChange={(e) => setMSubtitleStatus(e.target.value as SubtitleStatus)}
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
                >
                  <option value="none">None</option>
                  <option value="selectable_cc_disabled">Selectable CC (Suppressed)</option>
                  <option value="hardcoded">Hardcoded</option>
                  <option value="unknown">Unknown</option>
                </select>
              </label>
            </div>

            <input
              value={mEnglishAnswers}
              onChange={(e) => setMEnglishAnswers(e.target.value)}
              placeholder="Accepted English Answers (comma separated)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
            />

            <input
              value={mMalayalamAnswers}
              onChange={(e) => setMMalayalamAnswers(e.target.value)}
              placeholder="Accepted Malayalam Answers (comma separated)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm"
            />

            <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={mActive}
                onChange={(e) => setMActive(e.target.checked)}
                className="rounded"
              />
              Active in gameplay pool (requires Verified Playable)
            </label>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black transition"
            >
              {editingMovieId ? 'Update Movie Record' : 'Add Movie to Library'}
            </button>
          </form>

          {/* Movie List + Preview */}
          <div className="lg:col-span-7 space-y-4">
            {previewMovie && previewMovie.youtube_video_id && (
              <div className="bg-white/5 border border-amber-400/30 rounded-3xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-amber-300">
                    Embed Preview: {previewMovie.title} ({previewMovie.release_year})
                  </h3>
                  <button
                    onClick={() => setPreviewMovie(null)}
                    className="text-xs px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20"
                  >
                    Close Preview
                  </button>
                </div>
                <YouTubeFramePlayer
                  videoId={previewMovie.youtube_video_id}
                  timestampSeconds={120}
                  challengeKey={`preview_${previewMovie.id}`}
                  guessMaskEnabled={false}
                  previewMode={true}
                />
              </div>
            )}

            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold">
                  Movies ({filteredMovies.length})
                </h2>
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search title, actor, director, genre, YT ID…"
                  className="px-3.5 py-2 rounded-xl bg-black/50 border border-white/15 text-xs w-64"
                />
              </div>

              <div className="space-y-2 max-h-[680px] overflow-y-auto pr-1">
                {filteredMovies.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-2xl border p-3.5 flex flex-wrap items-center justify-between gap-3 ${m.is_active ? 'bg-black/35 border-white/10' : 'bg-black/20 border-white/5 opacity-75'}`}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-white">{m.title}</span>
                        <span className="text-xs text-white/55">({m.release_year})</span>
                        {m.original_title !== m.title && (
                          <span className="text-xs text-amber-300/90">{m.original_title}</span>
                        )}
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          m.verification_status === 'verified_playable'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : m.verification_status === 'unavailable'
                              ? 'bg-red-500/20 text-red-300'
                              : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {m.verification_status.replace('_', ' ')}
                        </span>
                        {m.subtitle_status === 'selectable_cc_disabled' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300">
                            CC Suppressed
                          </span>
                        )}
                        {m.subtitle_status === 'hardcoded' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300">
                            Hardcoded Subs
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/55">
                        {m.genre && <span>{m.genre}</span>}
                        {m.director && <span>Dir: {m.director}</span>}
                        {m.actors && m.actors.length > 0 && <span>Cast: {m.actors.slice(0, 3).join(', ')}</span>}
                        {m.youtube_video_id && <span className="font-mono text-amber-200/80">YT: {m.youtube_video_id}</span>}
                        {m.duration_seconds && <span>{formatSecs(m.duration_seconds)}</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {m.youtube_video_id && (
                        <button
                          type="button"
                          onClick={() => setPreviewMovie(m)}
                          className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-300 text-xs font-bold"
                          title="Test Embed Preview"
                        >
                          ▶
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => startEditMovie(m)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold"
                        title="Edit Movie"
                      >
                        ✏️
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleActive(m.id)}
                        className={`px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold ${m.is_active ? 'text-emerald-300' : 'text-white/40'}`}
                        title={m.is_active ? 'Deactivate' : 'Activate'}
                      >
                        ⏻
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMovie(m.id, m.title)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-red-500/30 text-red-300 text-xs font-bold"
                        title="Delete Movie"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
