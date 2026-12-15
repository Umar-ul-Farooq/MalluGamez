import { SEED_EXPANDED_300_MOVIES } from '../seedExpandedMovies300';
import type { SceneFreezeDbSchemaV2, SceneFreezeMovieV2Record } from './002_movie_library_and_seed';

export function applyMigration003(db: SceneFreezeDbSchemaV2): SceneFreezeDbSchemaV2 {
  const now = new Date().toISOString();
  const applied = Array.isArray(db.applied_migrations) ? [...db.applied_migrations] : [];
  const movies = Array.isArray(db.movies) ? [...db.movies] : [];

  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\u0D00-\u0D7F]/g, '');
  const dedup = (arr: string[]) => Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));

  const byId = new Set(movies.map((m) => m.id));
  const byTitleYear = new Set(movies.map((m) => `${norm(m.title)}:${m.release_year}`));
  const byVideoId = new Set(movies.map((m) => m.youtube_video_id).filter(Boolean));

  for (const seed of SEED_EXPANDED_300_MOVIES) {
    const tyKey = `${norm(seed.title)}:${seed.release_year}`;
    if (byId.has(seed.id) || byTitleYear.has(tyKey)) continue;
    if (seed.youtube_video_id && byVideoId.has(seed.youtube_video_id)) continue;

    const record: SceneFreezeMovieV2Record = {
      id: seed.id,
      title: seed.title,
      original_title: seed.original_title,
      release_year: seed.release_year,
      language: 'Malayalam',
      actors: seed.actors,
      director: seed.director,
      genre: seed.genre,
      youtube_video_id: seed.youtube_video_id || '',
      duration_seconds: seed.duration_seconds,
      accepted_english_answers: dedup(seed.accepted_english_answers),
      accepted_malayalam_answers: dedup(seed.accepted_malayalam_answers),
      aliases: dedup([
        seed.title,
        seed.original_title,
        ...seed.accepted_english_answers,
        ...seed.accepted_malayalam_answers,
      ]),
      verification_status: seed.verification_status ?? (seed.youtube_video_id ? 'verified_playable' : 'unverified'),
      subtitle_status: seed.subtitle_status ?? 'unknown',
      is_active: seed.is_active ?? (seed.verification_status === 'verified_playable' && Boolean(seed.youtube_video_id)),
      created_at: now,
      updated_at: now,
    };

    movies.push(record);
    byId.add(record.id);
    byTitleYear.add(tyKey);
    if (record.youtube_video_id) byVideoId.add(record.youtube_video_id);
  }

  if (!applied.includes('003_expand_300_movies')) {
    applied.push('003_expand_300_movies');
  }

  return {
    schema_version: 3,
    applied_migrations: applied,
    movies,
  };
}
