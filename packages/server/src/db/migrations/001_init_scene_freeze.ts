export interface SceneFreezeMovieRecord {
  id: string;
  title: string;
  original_title: string;
  release_year: number;
  language: 'Malayalam';
  director?: string;
  aliases: string[];
  created_at: string;
  updated_at: string;
}

export type SceneFreezeDifficulty = 'easy' | 'medium' | 'hard';

export interface SceneFreezeChallengeRecord {
  id: string;
  movie_id: string;
  youtube_video_id: string;
  timestamp_seconds: number;
  difficulty: SceneFreezeDifficulty;
  category?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SchemaMigrationRecord {
  version: number;
  name: string;
  applied_at: string;
}

export interface SceneFreezeDbSchema {
  schema_migrations: SchemaMigrationRecord[];
  movies: SceneFreezeMovieRecord[];
  movie_challenges: SceneFreezeChallengeRecord[];
}

/**
 * Migration 001: Initialize relational schema structure for Scene Freeze
 * (movies table, movie_challenges table, and migration tracking).
 * Intentionally contains zero pre-populated or fabricated YouTube video IDs.
 */
export function applyMigration001(db: SceneFreezeDbSchema): SceneFreezeDbSchema {
  const alreadyApplied = db.schema_migrations.some((m) => m.version === 1);
  if (alreadyApplied) return db;

  return {
    schema_migrations: [
      ...db.schema_migrations,
      {
        version: 1,
        name: '001_init_scene_freeze',
        applied_at: new Date().toISOString(),
      },
    ],
    movies: Array.isArray(db.movies) ? db.movies : [],
    movie_challenges: Array.isArray(db.movie_challenges) ? db.movie_challenges : [],
  };
}
