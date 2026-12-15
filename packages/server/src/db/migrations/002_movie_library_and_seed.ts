import {
  SEED_MALAYALAM_MOVIES,
  type MovieSubtitleStatus,
  type MovieVerificationStatus,
} from '../seedMalayalamMovies';
import type { SceneFreezeDbSchema, SceneFreezeMovieRecord } from './001_init_scene_freeze';

export interface SceneFreezeMovieV2Record {
  id: string;
  title: string;
  original_title: string;
  release_year: number;
  language: 'Malayalam';
  actors?: string[];
  director?: string;
  genre?: string;
  youtube_video_id: string;
  duration_seconds?: number;
  accepted_english_answers: string[];
  accepted_malayalam_answers: string[];
  aliases: string[]; // combined union of English & Malayalam variations for backend validation
  verification_status: MovieVerificationStatus;
  subtitle_status: MovieSubtitleStatus;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SceneFreezeDbSchemaV2 {
  schema_version: number;
  applied_migrations: string[];
  movies: SceneFreezeMovieV2Record[];
}

export function applyMigration002(db: SceneFreezeDbSchema | SceneFreezeDbSchemaV2): SceneFreezeDbSchemaV2 {
  const now = new Date().toISOString();
  const applied: string[] = [];
  if ('applied_migrations' in db && Array.isArray(db.applied_migrations)) {
    applied.push(...db.applied_migrations);
  }
  if ('schema_migrations' in db && Array.isArray(db.schema_migrations)) {
    for (const m of db.schema_migrations) {
      if (m?.name && !applied.includes(m.name)) applied.push(m.name);
    }
  }

  const legacyChallenges = ('movie_challenges' in db && Array.isArray(db.movie_challenges)) ? db.movie_challenges : [];
  const legacyMovies: SceneFreezeMovieRecord[] = Array.isArray(db.movies) ? (db.movies as SceneFreezeMovieRecord[]) : [];

  const existingByVideoId = new Map<string, SceneFreezeMovieV2Record>();
  const existingById = new Map<string, SceneFreezeMovieV2Record>();

  for (const m of legacyMovies) {
    const existingV2 = m as unknown as Partial<SceneFreezeMovieV2Record>;
    let vid = typeof existingV2.youtube_video_id === 'string' ? existingV2.youtube_video_id : '';
    if (!vid) {
      const linked = legacyChallenges.find((c) => c.movie_id === m.id && c.is_active)
        || legacyChallenges.find((c) => c.movie_id === m.id);
      vid = linked?.youtube_video_id || '';
    }
    if (!vid) continue; // drop empty legacy movies that had no YouTube video ID

    const english = Array.isArray(existingV2.accepted_english_answers) && existingV2.accepted_english_answers.length > 0
      ? existingV2.accepted_english_answers
      : [m.title, ...(Array.isArray(m.aliases) ? m.aliases.filter((a) => !/[\u0D00-\u0D7F]/.test(a)) : [])];

    const malayalam = Array.isArray(existingV2.accepted_malayalam_answers) && existingV2.accepted_malayalam_answers.length > 0
      ? existingV2.accepted_malayalam_answers
      : [m.original_title, ...(Array.isArray(m.aliases) ? m.aliases.filter((a) => /[\u0D00-\u0D7F]/.test(a)) : [])];

    const dedup = (arr: string[]) => Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));
    const cleanEng = dedup(english);
    const cleanMal = dedup(malayalam);

    const converted: SceneFreezeMovieV2Record = {
      id: m.id,
      title: m.title,
      original_title: m.original_title || m.title,
      release_year: m.release_year,
      language: 'Malayalam',
      actors: Array.isArray(existingV2.actors) ? existingV2.actors : undefined,
      director: m.director,
      genre: typeof existingV2.genre === 'string' ? existingV2.genre : undefined,
      youtube_video_id: vid,
      duration_seconds: existingV2.duration_seconds,
      accepted_english_answers: cleanEng,
      accepted_malayalam_answers: cleanMal,
      aliases: dedup([m.title, m.original_title, ...cleanEng, ...cleanMal]),
      verification_status: existingV2.verification_status ?? (vid ? 'verified_playable' : 'unverified'),
      subtitle_status: existingV2.subtitle_status ?? 'unknown',
      is_active: typeof existingV2.is_active === 'boolean' ? existingV2.is_active : true,
      created_at: m.created_at || now,
      updated_at: m.updated_at || now,
    };

    existingById.set(converted.id, converted);
    existingByVideoId.set(converted.youtube_video_id, converted);
  }

  // Idempotently seed the verified Malayalam movie library if missing
  for (const seed of SEED_MALAYALAM_MOVIES) {
    if (existingById.has(seed.id) || existingByVideoId.has(seed.youtube_video_id)) {
      continue;
    }
    const dedup = (arr: string[]) => Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));
    const record: SceneFreezeMovieV2Record = {
      id: seed.id,
      title: seed.title,
      original_title: seed.original_title,
      release_year: seed.release_year,
      language: 'Malayalam',
      actors: seed.actors,
      director: seed.director,
      genre: seed.genre,
      youtube_video_id: seed.youtube_video_id,
      duration_seconds: seed.duration_seconds,
      accepted_english_answers: dedup(seed.accepted_english_answers),
      accepted_malayalam_answers: dedup(seed.accepted_malayalam_answers),
      aliases: dedup([
        seed.title,
        seed.original_title,
        ...seed.accepted_english_answers,
        ...seed.accepted_malayalam_answers,
      ]),
      verification_status: seed.verification_status ?? 'verified_playable',
      subtitle_status: seed.subtitle_status ?? 'none',
      is_active: seed.is_active ?? true,
      created_at: now,
      updated_at: now,
    };
    existingById.set(record.id, record);
    existingByVideoId.set(record.youtube_video_id, record);
  }

  if (!applied.includes('002_movie_library_and_seed')) {
    applied.push('002_movie_library_and_seed');
  }

  return {
    schema_version: 2,
    applied_migrations: applied,
    movies: Array.from(existingById.values()),
  };
}
