import { Router } from 'express';
import crypto from 'node:crypto';
import type { SceneFreezeDatabase } from '../db/SceneFreezeDatabase';
import { parseYouTubeVideoId } from '../db/SceneFreezeDatabase';

const ADMIN_PASSCODE = process.env.SCENE_FREEZE_ADMIN_KEY || process.env.ADMIN_KEY || 'mallugamez-admin';

function adminAuth(req: any, res: any, next: any) {
  const headerKey = req.headers['x-admin-key'] || req.query.adminKey;
  if (typeof headerKey !== 'string' || headerKey !== ADMIN_PASSCODE) {
    return res.status(401).json({ error: 'Unauthorized: invalid admin key.' });
  }
  next();
}

export function createSceneFreezeAdminRouter(db: SceneFreezeDatabase): Router {
  const router = Router();

  // Public stats (movie library count only, zero secrets/titles)
  router.get('/stats', (_req, res) => {
    const s = db.getStats();
    res.json({
      activeMovies: s.active_movies,
      totalMovies: s.total_movies,
      verifiedPlayableMovies: s.verified_playable_movies,
      unverifiedMovies: s.unverified_movies,
      unavailableMovies: s.unavailable_movies,
      moviesWithSubtitles: s.movies_with_subtitles,
      moviesWithSelectableSubtitles: s.movies_with_selectable_subtitles,
      moviesWithHardcodedSubtitles: s.movies_with_hardcoded_subtitles,
      schemaVersion: s.schema_version,
    });
  });

  // Verify admin passcode
  router.post('/admin/auth', (req, res) => {
    const key = req.body?.adminKey || req.headers['x-admin-key'];
    const ok = typeof key === 'string' && crypto.timingSafeEqual(
      Buffer.from(key.padEnd(64)),
      Buffer.from(ADMIN_PASSCODE.padEnd(64)),
    );
    if (!ok) return res.status(401).json({ error: 'Invalid admin key.' });
    return res.json({ ok: true });
  });

  // List movies (Admin ONLY - no timestamps exist in library)
  router.get('/admin/movies', adminAuth, (_req, res) => {
    res.json({ movies: db.listMovies(), stats: db.getStats() });
  });

  // Create movie (Admin ONLY - no timestamp fields accepted)
  router.post('/admin/movies', adminAuth, (req, res) => {
    const {
      title,
      original_title,
      release_year,
      language,
      actors,
      director,
      genre,
      youtube_video_id,
      accepted_english_answers,
      accepted_malayalam_answers,
      verification_status,
      subtitle_status,
      is_active,
    } = req.body || {};

    const result = db.createMovie({
      title,
      original_title,
      release_year: Number(release_year),
      language: language || 'Malayalam',
      actors: Array.isArray(actors) ? actors : undefined,
      director,
      genre,
      youtube_video_id,
      accepted_english_answers: Array.isArray(accepted_english_answers) ? accepted_english_answers : [],
      accepted_malayalam_answers: Array.isArray(accepted_malayalam_answers) ? accepted_malayalam_answers : [],
      verification_status,
      subtitle_status,
      is_active: is_active !== false,
    });

    if (result.error) return res.status(400).json({ error: result.error });
    return res.status(201).json({ movie: result.movie });
  });

  // Update movie
  router.patch('/admin/movies/:movieId', adminAuth, (req, res) => {
    const result = db.updateMovie(req.params.movieId, req.body || {});
    if (result.error) return res.status(400).json({ error: result.error });
    return res.json({ movie: result.movie });
  });

  // Toggle active/inactive status
  router.post('/admin/movies/:movieId/toggle', adminAuth, (req, res) => {
    const result = db.toggleMovieActive(req.params.movieId);
    if (result.error) return res.status(400).json({ error: result.error });
    return res.json({ movie: result.movie });
  });

  // Delete movie
  router.delete('/admin/movies/:movieId', adminAuth, (req, res) => {
    const out = db.deleteMovie(req.params.movieId);
    if (!out.deleted) return res.status(404).json({ error: 'Movie not found.' });
    return res.json({ deleted: true });
  });

  // Quick server-side YouTube oEmbed sanity check (preview verification)
  router.get('/admin/verify-embed/:videoInput', adminAuth, async (req, res) => {
    const vid = parseYouTubeVideoId(req.params.videoInput);
    if (!vid) return res.status(400).json({ error: 'Invalid YouTube video ID.' });

    try {
      const oembedRes = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${vid}&format=json`,
      );
      if (!oembedRes.ok) {
        return res.json({
          videoId: vid,
          oembedOk: false,
          status: oembedRes.status,
          message: 'Video unavailable or embedding blocked by uploader.',
        });
      }
      const data = (await oembedRes.json()) as { title?: string; author_name?: string };
      return res.json({
        videoId: vid,
        oembedOk: true,
        youtubeTitle: data.title,
        authorName: data.author_name,
      });
    } catch {
      return res.json({
        videoId: vid,
        oembedOk: false,
        message: 'Network error checking YouTube oEmbed endpoint.',
      });
    }
  });

  return router;
}
