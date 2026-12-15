import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { applyMigration001, type SceneFreezeDbSchema } from './migrations/001_init_scene_freeze';
import {
  applyMigration002,
  type SceneFreezeDbSchemaV2,
  type SceneFreezeMovieV2Record,
} from './migrations/002_movie_library_and_seed';
import { applyMigration003 } from './migrations/003_expand_300_movies';
import type { MovieSubtitleStatus, MovieVerificationStatus } from './seedMalayalamMovies';

export type SceneFreezeMovieRecord = SceneFreezeMovieV2Record;

const DEFAULT_DB_PATH = process.env.SCENE_FREEZE_DB_PATH
  || path.resolve(__dirname, '../../data/scene-freeze-db.json');

export function parseYouTubeVideoId(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) {
    return raw;
  }

  try {
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();

    if (host === 'youtu.be') {
      const seg = url.pathname.split('/').filter(Boolean)[0];
      return seg && /^[a-zA-Z0-9_-]{11}$/.test(seg) ? seg : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

      const parts = url.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') && parts[1]) {
        return /^[a-zA-Z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Strictly validates player-entered HH:MM:SS timestamps during gameplay.
 * Requires HH:MM:SS format (00:00:01 .. 23:59:59) and strictly > 0 seconds.
 */
export function parseTimestampHMS(input: string): { seconds: number | null; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { seconds: null, error: 'Timestamp is required in HH:MM:SS format.' };

  const match = /^(\d{1,2}):([0-5]\d):([0-5]\d)$/.exec(trimmed);
  if (!match) {
    return {
      seconds: null,
      error: 'Invalid format. Please use HH:MM:SS (for example, 00:42:15).',
    };
  }

  const hh = Number(match[1]);
  const mm = Number(match[2]);
  const ss = Number(match[3]);
  if (hh > 23) {
    return { seconds: null, error: 'Hours must be between 00 and 23.' };
  }

  const total = hh * 3600 + mm * 60 + ss;
  if (total <= 0) {
    return { seconds: null, error: 'Timestamp must be greater than 00:00:00.' };
  }
  return { seconds: total };
}

export function formatSecondsToHMS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hh = Math.floor(clamped / 3600);
  const mm = Math.floor((clamped % 3600) / 60);
  const ss = clamped % 60;
  return [hh, mm, ss].map((v) => String(v).padStart(2, '0')).join(':');
}

export function normalizeSceneFreezeAnswer(raw: string): string {
  let text = raw.normalize('NFKC').trim();
  text = text.replace(/\(\s*(?:19|20)\d{2}\s*\)/g, ' ');
  text = text.replace(/[\u200B-\u200D\uFEFF]/g, '');
  text = text.toLowerCase();
  text = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"?\u2018\u2019\u201C\u201D|]+/g, ' ');
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}

export function validateSceneFreezeAnswer(guess: string, movie: SceneFreezeMovieRecord): boolean {
  const normGuess = normalizeSceneFreezeAnswer(guess);
  if (!normGuess) return false;

  const candidates = new Set<string>();
  const allForms = [
    movie.title,
    movie.original_title,
    ...movie.accepted_english_answers,
    ...movie.accepted_malayalam_answers,
    ...movie.aliases,
  ];
  for (const form of allForms) {
    const n = normalizeSceneFreezeAnswer(form);
    if (n) candidates.add(n);
  }

  return candidates.has(normGuess);
}

function dedupeStrings(arr: string[]): string[] {
  return Array.from(new Set(arr.map((v) => v.trim()).filter(Boolean)));
}

export class SceneFreezeDatabase {
  private dbPath: string;
  private data: SceneFreezeDbSchemaV2;

  constructor(customPath?: string) {
    this.dbPath = customPath || DEFAULT_DB_PATH;
    this.data = this.loadAndMigrate();
  }

  private loadAndMigrate(): SceneFreezeDbSchemaV2 {
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    let rawDb: SceneFreezeDbSchema | SceneFreezeDbSchemaV2 = {
      schema_migrations: [],
      movies: [],
      movie_challenges: [],
    };

    if (fs.existsSync(this.dbPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(this.dbPath, 'utf-8'));
        rawDb = parsed;
      } catch (err) {
        console.error('[SceneFreezeDB] Failed to parse existing DB JSON, starting cleanly:', err);
      }
    }

    let migrated: SceneFreezeDbSchema | SceneFreezeDbSchemaV2 = rawDb;
    const version = 'schema_version' in rawDb ? rawDb.schema_version : 0;
    if (version < 2) {
      if ('schema_migrations' in rawDb && Array.isArray(rawDb.schema_migrations)) {
        migrated = applyMigration001(rawDb as SceneFreezeDbSchema);
      }
    }

    const v2 = applyMigration002(migrated);
    const v3 = applyMigration003(v2);
    this.saveRaw(v3);
    return v3;
  }

  private saveRaw(db: SceneFreezeDbSchemaV2): void {
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tmp = `${this.dbPath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf-8');
    fs.renameSync(tmp, this.dbPath);
  }

  private persist(): void {
    this.saveRaw(this.data);
  }

  getStats() {
    const totalMovies = this.data.movies.length;
    const verifiedPlayable = this.data.movies.filter((m) => m.verification_status === 'verified_playable').length;
    const unverified = this.data.movies.filter((m) => m.verification_status === 'unverified').length;
    const unavailable = this.data.movies.filter((m) => m.verification_status === 'unavailable').length;
    const activeMovies = this.listActiveMovies().length;
    const withSelectableCC = this.data.movies.filter((m) => m.subtitle_status === 'selectable_cc_disabled').length;
    const withHardcodedSubs = this.data.movies.filter((m) => m.subtitle_status === 'hardcoded').length;
    const withSubtitles = withSelectableCC + withHardcodedSubs;

    return {
      schema_version: this.data.schema_version,
      applied_migrations: this.data.applied_migrations,
      total_movies: totalMovies,
      active_movies: activeMovies,
      verified_playable_movies: verifiedPlayable,
      unverified_movies: unverified,
      unavailable_movies: unavailable,
      movies_with_subtitles: withSubtitles,
      movies_with_selectable_subtitles: withSelectableCC,
      movies_with_hardcoded_subtitles: withHardcodedSubs,
    };
  }

  listMovies(): SceneFreezeMovieRecord[] {
    return [...this.data.movies].sort((a, b) => a.title.localeCompare(b.title));
  }

  listActiveMovies(): SceneFreezeMovieRecord[] {
    return this.data.movies.filter(
      (m) => m.is_active && m.verification_status === 'verified_playable' && Boolean(m.youtube_video_id),
    );
  }

  getMovie(movieId: string): SceneFreezeMovieRecord | undefined {
    return this.data.movies.find((m) => m.id === movieId);
  }

  getRandomActiveMovie(excludeMovieIds: Set<string>): SceneFreezeMovieRecord | null {
    const active = this.listActiveMovies();
    if (active.length === 0) return null;

    let pool = active.filter((m) => !excludeMovieIds.has(m.id));
    if (pool.length === 0) {
      pool = active; // All active movies played once; allow reuse rather than deadlocking
    }

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    return chosen ?? null;
  }

  updateMovieDuration(movieId: string, durationSeconds: number): void {
    const movie = this.getMovie(movieId);
    if (!movie) return;
    const rounded = Math.floor(durationSeconds);
    if (!Number.isFinite(rounded) || rounded <= 0) return;
    if (movie.duration_seconds !== rounded) {
      movie.duration_seconds = rounded;
      movie.updated_at = new Date().toISOString();
      this.persist();
    }
  }

  createMovie(input: {
    title: string;
    original_title?: string;
    release_year: number;
    language?: string;
    actors?: string[];
    director?: string;
    genre?: string;
    youtube_video_id?: string;
    accepted_english_answers?: string[];
    accepted_malayalam_answers?: string[];
    verification_status?: MovieVerificationStatus;
    subtitle_status?: MovieSubtitleStatus;
    is_active?: boolean;
  }): { movie?: SceneFreezeMovieRecord; error?: string } {
    const title = input.title?.trim();
    const originalTitle = (input.original_title || input.title || '').trim();
    const releaseYear = Number(input.release_year);

    if (!title) return { error: 'Movie title is required.' };
    if (!Number.isInteger(releaseYear) || releaseYear < 1920 || releaseYear > 2035) {
      return { error: 'Valid release year (1920–2035) is required.' };
    }

    const lang = (input.language || 'Malayalam').trim();
    if (lang.toLowerCase() !== 'malayalam') {
      return { error: 'Only Malayalam-language films are permitted in Scene Freeze.' };
    }

    const rawVid = (input.youtube_video_id || '').trim();
    let videoId = '';
    if (rawVid) {
      const parsed = parseYouTubeVideoId(rawVid);
      if (!parsed) return { error: 'Invalid YouTube video ID or URL.' };
      videoId = parsed;
    }

    const verificationStatus: MovieVerificationStatus = input.verification_status
      ?? (videoId ? 'verified_playable' : 'unverified');

    if (verificationStatus === 'verified_playable' && !videoId) {
      return { error: 'A valid YouTube video ID is required for verified playable movies.' };
    }

    const normTitle = normalizeSceneFreezeAnswer(title);
    const dupTitle = this.data.movies.find(
      (m) => normalizeSceneFreezeAnswer(m.title) === normTitle && m.release_year === releaseYear,
    );
    if (dupTitle) {
      return { error: `Movie "${title} (${releaseYear})" already exists in the library.` };
    }

    if (videoId) {
      const dupVideo = this.data.movies.find((m) => m.youtube_video_id === videoId);
      if (dupVideo) {
        return { error: `YouTube video "${videoId}" is already linked to "${dupVideo.title}".` };
      }
    }

    const engAnswers = dedupeStrings([title, ...(input.accepted_english_answers || [])]);
    const malAnswers = dedupeStrings([
      ...(originalTitle && /[\u0D00-\u0D7F]/.test(originalTitle) ? [originalTitle] : []),
      ...(input.accepted_malayalam_answers || []),
    ]);

    const now = new Date().toISOString();
    const movie: SceneFreezeMovieRecord = {
      id: `mov_${crypto.randomBytes(6).toString('hex')}`,
      title,
      original_title: originalTitle || title,
      release_year: releaseYear,
      language: 'Malayalam',
      actors: Array.isArray(input.actors) ? dedupeStrings(input.actors) : undefined,
      director: input.director?.trim() || undefined,
      genre: input.genre?.trim() || undefined,
      youtube_video_id: videoId,
      accepted_english_answers: engAnswers,
      accepted_malayalam_answers: malAnswers,
      aliases: dedupeStrings([title, originalTitle, ...engAnswers, ...malAnswers]),
      verification_status: verificationStatus,
      subtitle_status: input.subtitle_status ?? 'unknown',
      is_active: verificationStatus === 'verified_playable' ? (input.is_active !== false) : false,
      created_at: now,
      updated_at: now,
    };

    this.data.movies.push(movie);
    this.persist();
    return { movie };
  }

  updateMovie(
    movieId: string,
    updates: Partial<{
      title: string;
      original_title: string;
      release_year: number;
      actors: string[];
      director: string;
      genre: string;
      youtube_video_id: string;
      accepted_english_answers: string[];
      accepted_malayalam_answers: string[];
      verification_status: MovieVerificationStatus;
      subtitle_status: MovieSubtitleStatus;
      is_active: boolean;
    }>,
  ): { movie?: SceneFreezeMovieRecord; error?: string } {
    const movie = this.getMovie(movieId);
    if (!movie) return { error: 'Movie not found.' };

    const nextTitle = updates.title !== undefined ? updates.title.trim() : movie.title;
    if (!nextTitle) return { error: 'Movie title cannot be empty.' };

    const nextYear = updates.release_year !== undefined ? Number(updates.release_year) : movie.release_year;
    if (!Number.isInteger(nextYear) || nextYear < 1920 || nextYear > 2035) {
      return { error: 'Valid release year (1920–2035) is required.' };
    }

    let nextVideoId = movie.youtube_video_id;
    if (updates.youtube_video_id !== undefined) {
      const trimmed = updates.youtube_video_id.trim();
      if (!trimmed) {
        nextVideoId = '';
      } else {
        const parsed = parseYouTubeVideoId(trimmed);
        if (!parsed) return { error: 'Invalid YouTube video ID or URL.' };
        const dupVideo = this.data.movies.find((m) => m.id !== movieId && m.youtube_video_id === parsed);
        if (dupVideo) {
          return { error: `YouTube video "${parsed}" is already linked to "${dupVideo.title}".` };
        }
        nextVideoId = parsed;
      }
    }

    const dupTitle = this.data.movies.find(
      (m) => m.id !== movieId && normalizeSceneFreezeAnswer(m.title) === normalizeSceneFreezeAnswer(nextTitle) && m.release_year === nextYear,
    );
    if (dupTitle) {
      return { error: `Another movie "${nextTitle} (${nextYear})" already exists.` };
    }

    movie.title = nextTitle;
    movie.original_title = updates.original_title !== undefined ? (updates.original_title.trim() || nextTitle) : movie.original_title;
    movie.release_year = nextYear;
    if (updates.actors !== undefined) movie.actors = dedupeStrings(updates.actors);
    if (updates.director !== undefined) movie.director = updates.director.trim() || undefined;
    if (updates.genre !== undefined) movie.genre = updates.genre.trim() || undefined;
    if (updates.youtube_video_id !== undefined && nextVideoId !== movie.youtube_video_id) {
      movie.duration_seconds = undefined;
    }
    movie.youtube_video_id = nextVideoId;
    if (updates.verification_status !== undefined) {
      movie.verification_status = updates.verification_status;
    } else if (!nextVideoId) {
      movie.verification_status = 'unverified';
    }
    if (updates.subtitle_status !== undefined) {
      movie.subtitle_status = updates.subtitle_status;
    }
    if (updates.accepted_english_answers !== undefined) {
      movie.accepted_english_answers = dedupeStrings([movie.title, ...updates.accepted_english_answers]);
    } else {
      movie.accepted_english_answers = dedupeStrings([movie.title, ...movie.accepted_english_answers]);
    }
    if (updates.accepted_malayalam_answers !== undefined) {
      movie.accepted_malayalam_answers = dedupeStrings(updates.accepted_malayalam_answers);
    }
    if (updates.is_active !== undefined) {
      movie.is_active = Boolean(updates.is_active) && movie.verification_status === 'verified_playable' && Boolean(movie.youtube_video_id);
    } else if (movie.verification_status !== 'verified_playable' || !movie.youtube_video_id) {
      movie.is_active = false;
    }

    movie.aliases = dedupeStrings([
      movie.title,
      movie.original_title,
      ...movie.accepted_english_answers,
      ...movie.accepted_malayalam_answers,
    ]);
    movie.updated_at = new Date().toISOString();
    this.persist();
    return { movie };
  }

  toggleMovieActive(movieId: string): { movie?: SceneFreezeMovieRecord; error?: string } {
    const movie = this.getMovie(movieId);
    if (!movie) return { error: 'Movie not found.' };
    if (!movie.is_active && (movie.verification_status !== 'verified_playable' || !movie.youtube_video_id)) {
      return { error: 'Cannot activate an unverified or unavailable movie until a verified YouTube video ID is attached.' };
    }
    movie.is_active = !movie.is_active;
    movie.updated_at = new Date().toISOString();
    this.persist();
    return { movie };
  }

  deleteMovie(movieId: string): { deleted: boolean } {
    const before = this.data.movies.length;
    this.data.movies = this.data.movies.filter((m) => m.id !== movieId);
    if (this.data.movies.length === before) return { deleted: false };
    this.persist();
    return { deleted: true };
  }
}

export const sceneFreezeDb = new SceneFreezeDatabase();
