import fs from 'fs';
import path from 'path';
import {
  applyMigration001,
  type SceneFreezeDbSchema,
  type SceneFreezeMovieRecord,
  type SceneFreezeChallengeRecord,
  type SceneFreezeDifficulty,
} from './migrations/001_init_scene_freeze';

/**
 * Safe answer normalization for Malayalam Unicode & English movie titles:
 * - Lowercases Latin characters while preserving Malayalam Unicode code points
 * - Strips parenthetical release years like "(2013)" ONLY when comparing aliases
 *   if explicitly matched or stripped cleanly without losing sequel numbers ("2", "II")!
 * - Normalizes punctuation and collapses repeated whitespace.
 */
export function normalizeSceneFreezeAnswer(raw: string): string {
  return raw
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[.,!?;:'"`~_\[\]{}/\\|@#\$%\^&\*\-\u200c\u200d()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strictly validates an answer against approved aliases/titles of the movie.
 * Never accepts sequels ("Drishyam 2" vs "Drishyam") or unrelated partial matches.
 */
export function validateSceneFreezeAnswer(
  rawGuess: string,
  movie: Pick<SceneFreezeMovieRecord, 'title' | 'original_title' | 'release_year' | 'aliases'>
): boolean {
  const cleanGuess = normalizeSceneFreezeAnswer(rawGuess);
  if (!cleanGuess) return false;

  const approvedSet = new Set<string>();
  const rawCandidates = [
    movie.title,
    movie.original_title,
    `${movie.title} (${movie.release_year})`,
    `${movie.original_title} (${movie.release_year})`,
    ...(movie.aliases || []),
  ];

  for (const cand of rawCandidates) {
    const norm = normalizeSceneFreezeAnswer(cand);
    if (norm) {
      approvedSet.add(norm);
    }
  }

  return approvedSet.has(cleanGuess);
}

/**
 * Extracts an 11-character YouTube video ID from a raw ID or standard YouTube URL
 * (youtube.com/watch?v=..., youtu.be/..., youtube.com/embed/...). Returns null if invalid.
 */
export function parseYouTubeVideoId(input: string): string | null {
  const trimmed = (input || '').trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const seg = url.pathname.replace(/^\/+/, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(seg) ? seg : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
      const parts = url.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') && parts[1]) {
        return /^[a-zA-Z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    // Not a URL
  }

  return null;
}

/**
 * Converts HH:MM:SS (or MM:SS or SS) to integer seconds >= 0. Returns null if invalid.
 */
export function parseTimestampHMS(hms: string): number | null {
  const trimmed = (hms || '').trim();
  if (!trimmed) return null;

  if (/^\d+$/.test(trimmed)) {
    const secs = Number(trimmed);
    return Number.isSafeInteger(secs) && secs >= 0 ? secs : null;
  }

  const parts = trimmed.split(':');
  if (parts.length < 2 || parts.length > 3) return null;

  if (!parts.every((p) => /^\d{1,2}$/.test(p) || (parts.length === 3 && parts[0] === p && /^\d+$/.test(p)))) {
    return null;
  }

  const nums = parts.map(Number);
  if (parts.length === 2) {
    const [m, s] = nums;
    if (s >= 60) return null;
    return m * 60 + s;
  }
  const [h, m, s] = nums;
  if (m >= 60 || s >= 60) return null;
  return h * 3600 + m * 60 + s;
}

export function formatSecondsToHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export interface CreateMovieInput {
  title: string;
  original_title?: string;
  release_year: number;
  language?: string;
  director?: string;
  aliases?: string[];
}

export interface UpdateMovieInput {
  title?: string;
  original_title?: string;
  release_year?: number;
  language?: string;
  director?: string;
  aliases?: string[];
}

export interface CreateChallengeInput {
  movie_id: string;
  youtube_video_id: string;
  timestamp_seconds?: number;
  timestamp_hms?: string;
  difficulty: SceneFreezeDifficulty;
  category?: string;
  is_active?: boolean;
}

export interface UpdateChallengeInput {
  youtube_video_id?: string;
  timestamp_seconds?: number;
  timestamp_hms?: string;
  difficulty?: SceneFreezeDifficulty;
  category?: string;
  is_active?: boolean;
}

export class SceneFreezeDatabase {
  private dbPath: string;
  private data: SceneFreezeDbSchema;

  constructor(customDbPath?: string) {
    this.dbPath =
      customDbPath ||
      process.env.SCENE_FREEZE_DB_PATH ||
      path.resolve(process.cwd(), 'packages/server/data/scene-freeze-db.json');
    this.data = this.loadAndMigrate();
  }

  private loadAndMigrate(): SceneFreezeDbSchema {
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    let raw: SceneFreezeDbSchema = {
      schema_migrations: [],
      movies: [],
      movie_challenges: [],
    };

    if (fs.existsSync(this.dbPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(this.dbPath, 'utf-8'));
        if (parsed && typeof parsed === 'object') {
          raw = {
            schema_migrations: Array.isArray(parsed.schema_migrations) ? parsed.schema_migrations : [],
            movies: Array.isArray(parsed.movies) ? parsed.movies : [],
            movie_challenges: Array.isArray(parsed.movie_challenges) ? parsed.movie_challenges : [],
          };
        }
      } catch (err) {
        console.error('[SceneFreezeDB] Failed to parse existing DB file, initializing fresh schema:', err);
      }
    }

    const migrated = applyMigration001(raw);
    this.data = migrated;
    this.persist();
    return migrated;
  }

  private persist() {
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tmpPath = `${this.dbPath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), 'utf-8');
    fs.renameSync(tmpPath, this.dbPath);
  }

  getMigrations() {
    return [...this.data.schema_migrations];
  }

  // ─── Movies CRUD ──────────────────────────────────────────────────────────

  listMovies(): Array<SceneFreezeMovieRecord & { challenges: SceneFreezeChallengeRecord[] }> {
    return this.data.movies.map((m) => ({
      ...m,
      aliases: [...m.aliases],
      challenges: this.data.movie_challenges
        .filter((c) => c.movie_id === m.id)
        .map((c) => ({ ...c })),
    }));
  }

  getMovieById(id: string): SceneFreezeMovieRecord | undefined {
    const found = this.data.movies.find((m) => m.id === id);
    return found ? { ...found, aliases: [...found.aliases] } : undefined;
  }

  createMovie(input: CreateMovieInput): SceneFreezeMovieRecord {
    const title = (input.title || '').trim();
    if (!title) throw new Error('Movie title is required.');

    const original_title = (input.original_title || title).trim();
    const year = Number(input.release_year);
    if (!Number.isInteger(year) || year < 1928 || year > new Date().getFullYear() + 2) {
      throw new Error('Release year must be a valid year (1928–present).');
    }

    if (input.language && input.language.trim().toLowerCase() !== 'malayalam') {
      throw new Error('All movies in Scene Freeze must be Malayalam-language films.');
    }

    // Prevent duplicate movie (same normalized title & year)
    const normNew = normalizeSceneFreezeAnswer(title);
    const duplicate = this.data.movies.find(
      (m) => normalizeSceneFreezeAnswer(m.title) === normNew && m.release_year === year
    );
    if (duplicate) {
      throw new Error(`Movie "${title}" (${year}) already exists.`);
    }

    const aliases = this.cleanAliases([title, original_title, ...(input.aliases || [])]);
    const now = new Date().toISOString();
    const record: SceneFreezeMovieRecord = {
      id: `sfm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      original_title,
      release_year: year,
      language: 'Malayalam',
      director: input.director?.trim() || undefined,
      aliases,
      created_at: now,
      updated_at: now,
    };

    this.data.movies.push(record);
    this.persist();
    return { ...record, aliases: [...record.aliases] };
  }

  updateMovie(id: string, input: UpdateMovieInput): SceneFreezeMovieRecord {
    const idx = this.data.movies.findIndex((m) => m.id === id);
    if (idx === -1) throw new Error('Movie not found.');

    const existing = this.data.movies[idx];
    if (input.language && input.language.trim().toLowerCase() !== 'malayalam') {
      throw new Error('All movies in Scene Freeze must be Malayalam-language films.');
    }

    const title = input.title !== undefined ? input.title.trim() : existing.title;
    if (!title) throw new Error('Movie title cannot be empty.');

    const original_title =
      input.original_title !== undefined ? input.original_title.trim() || title : existing.original_title;

    const release_year =
      input.release_year !== undefined ? Number(input.release_year) : existing.release_year;
    if (!Number.isInteger(release_year) || release_year < 1928 || release_year > new Date().getFullYear() + 2) {
      throw new Error('Release year must be a valid year (1928–present).');
    }

    const aliases =
      input.aliases !== undefined
        ? this.cleanAliases([title, original_title, ...input.aliases])
        : this.cleanAliases([title, original_title, ...existing.aliases]);

    const updated: SceneFreezeMovieRecord = {
      ...existing,
      title,
      original_title,
      release_year,
      language: 'Malayalam',
      director: input.director !== undefined ? input.director.trim() || undefined : existing.director,
      aliases,
      updated_at: new Date().toISOString(),
    };

    this.data.movies[idx] = updated;
    this.persist();
    return { ...updated, aliases: [...updated.aliases] };
  }

  deleteMovie(id: string): boolean {
    const before = this.data.movies.length;
    this.data.movies = this.data.movies.filter((m) => m.id !== id);
    if (this.data.movies.length === before) return false;

    this.data.movie_challenges = this.data.movie_challenges.filter((c) => c.movie_id !== id);
    this.persist();
    return true;
  }

  // ─── Movie Challenges CRUD ────────────────────────────────────────────────

  listChallenges(filter?: {
    difficulty?: SceneFreezeDifficulty | 'mixed';
    activeOnly?: boolean;
  }): SceneFreezeChallengeRecord[] {
    return this.data.movie_challenges
      .filter((c) => {
        if (filter?.activeOnly && !c.is_active) return false;
        if (filter?.difficulty && filter.difficulty !== 'mixed' && c.difficulty !== filter.difficulty) {
          return false;
        }
        return true;
      })
      .map((c) => ({ ...c }));
  }

  getChallengeById(id: string): SceneFreezeChallengeRecord | undefined {
    const found = this.data.movie_challenges.find((c) => c.id === id);
    return found ? { ...found } : undefined;
  }

  createChallenge(input: CreateChallengeInput): SceneFreezeChallengeRecord {
    const movie = this.data.movies.find((m) => m.id === input.movie_id);
    if (!movie) throw new Error('Referenced movie_id does not exist.');

    const videoId = parseYouTubeVideoId(input.youtube_video_id);
    if (!videoId) {
      throw new Error('Invalid or missing YouTube video ID (must be an 11-character YouTube ID or valid YouTube URL).');
    }

    let tsSeconds: number | null = null;
    if (input.timestamp_hms !== undefined && input.timestamp_hms.trim() !== '') {
      tsSeconds = parseTimestampHMS(input.timestamp_hms);
    } else if (input.timestamp_seconds !== undefined) {
      const n = Number(input.timestamp_seconds);
      tsSeconds = Number.isInteger(n) && n >= 0 ? n : null;
    }

    if (tsSeconds === null) {
      throw new Error('Invalid timestamp. Provide HH:MM:SS (e.g. 01:25:30) or non-negative seconds.');
    }

    const difficulty: SceneFreezeDifficulty = ['easy', 'medium', 'hard'].includes(input.difficulty)
      ? input.difficulty
      : (() => {
          throw new Error('Difficulty must be easy, medium, or hard.');
        })();

    const duplicate = this.data.movie_challenges.find(
      (c) =>
        c.movie_id === input.movie_id &&
        c.youtube_video_id === videoId &&
        c.timestamp_seconds === tsSeconds
    );
    if (duplicate) {
      throw new Error('Duplicate challenge: this video ID and timestamp already exist for this movie.');
    }

    const now = new Date().toISOString();
    const challenge: SceneFreezeChallengeRecord = {
      id: `sfc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      movie_id: input.movie_id,
      youtube_video_id: videoId,
      timestamp_seconds: tsSeconds,
      difficulty,
      category: input.category?.trim() || undefined,
      is_active: input.is_active ?? true,
      created_at: now,
      updated_at: now,
    };

    this.data.movie_challenges.push(challenge);
    this.persist();
    return { ...challenge };
  }

  updateChallenge(id: string, input: UpdateChallengeInput): SceneFreezeChallengeRecord {
    const idx = this.data.movie_challenges.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error('Challenge not found.');

    const existing = this.data.movie_challenges[idx];
    let videoId = existing.youtube_video_id;
    if (input.youtube_video_id !== undefined) {
      const parsed = parseYouTubeVideoId(input.youtube_video_id);
      if (!parsed) throw new Error('Invalid YouTube video ID or URL.');
      videoId = parsed;
    }

    let tsSeconds = existing.timestamp_seconds;
    if (input.timestamp_hms !== undefined && input.timestamp_hms.trim() !== '') {
      const parsedTs = parseTimestampHMS(input.timestamp_hms);
      if (parsedTs === null) throw new Error('Invalid HH:MM:SS timestamp.');
      tsSeconds = parsedTs;
    } else if (input.timestamp_seconds !== undefined) {
      const n = Number(input.timestamp_seconds);
      if (!Number.isInteger(n) || n < 0) throw new Error('Timestamp seconds must be a non-negative integer.');
      tsSeconds = n;
    }

    const difficulty = input.difficulty !== undefined ? input.difficulty : existing.difficulty;
    if (!['easy', 'medium', 'hard'].includes(difficulty)) {
      throw new Error('Difficulty must be easy, medium, or hard.');
    }

    const duplicate = this.data.movie_challenges.find(
      (c) =>
        c.id !== id &&
        c.movie_id === existing.movie_id &&
        c.youtube_video_id === videoId &&
        c.timestamp_seconds === tsSeconds
    );
    if (duplicate) {
      throw new Error('Another challenge with the same video ID and timestamp already exists for this movie.');
    }

    const updated: SceneFreezeChallengeRecord = {
      ...existing,
      youtube_video_id: videoId,
      timestamp_seconds: tsSeconds,
      difficulty,
      category: input.category !== undefined ? input.category.trim() || undefined : existing.category,
      is_active: input.is_active !== undefined ? Boolean(input.is_active) : existing.is_active,
      updated_at: new Date().toISOString(),
    };

    this.data.movie_challenges[idx] = updated;
    this.persist();
    return { ...updated };
  }

  toggleChallenge(id: string): SceneFreezeChallengeRecord {
    const existing = this.data.movie_challenges.find((c) => c.id === id);
    if (!existing) throw new Error('Challenge not found.');
    return this.updateChallenge(id, { is_active: !existing.is_active });
  }

  deleteChallenge(id: string): boolean {
    const before = this.data.movie_challenges.length;
    this.data.movie_challenges = this.data.movie_challenges.filter((c) => c.id !== id);
    if (this.data.movie_challenges.length === before) return false;
    this.persist();
    return true;
  }

  getStats() {
    const active = this.data.movie_challenges.filter((c) => c.is_active);
    return {
      totalMovies: this.data.movies.length,
      totalChallenges: this.data.movie_challenges.length,
      activeChallenges: active.length,
      byDifficulty: {
        easy: active.filter((c) => c.difficulty === 'easy').length,
        medium: active.filter((c) => c.difficulty === 'medium').length,
        hard: active.filter((c) => c.difficulty === 'hard').length,
      },
    };
  }

  private cleanAliases(raw: string[]): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of raw) {
      const trimmed = item.trim();
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(trimmed);
      }
    }
    return out;
  }
}

export const sceneFreezeDb = new SceneFreezeDatabase();
