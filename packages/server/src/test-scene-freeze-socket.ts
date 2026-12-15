import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import express from 'express';
import { Server as SocketIOServer } from 'socket.io';
import { io as ioClient, type Socket } from 'socket.io-client';
import type { ClientToServerEvents, ServerToClientEvents, SceneFreezePublicState } from '@chitram/shared';
import {
  SceneFreezeDatabase,
  parseTimestampHMS,
  normalizeSceneFreezeAnswer,
  validateSceneFreezeAnswer,
} from './db/SceneFreezeDatabase';
import { RoomManager } from './game/RoomManager';
import { registerRoomHandlers } from './socket/roomHandlers';
import { registerSceneFreezeHandlers } from './socket/sceneFreezeHandlers';
import { createSceneFreezeAdminRouter } from './routes/sceneFreezeAdminRoutes';
import { createSceneFreezeSingleRouter } from './routes/sceneFreezeSingleRoutes';

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitFor<T>(predicate: () => T | undefined | null, label: string, timeoutMs = 6000): Promise<T> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const val = predicate();
    if (val) return val;
    await wait(25);
  }
  throw new Error(`Timed out waiting for: ${label}`);
}

async function runTests() {
  console.log('--- Scene Freeze Unit + Integration Verification ---');

  // 1. Fresh DB migration + curated verified Malayalam movie seed check
  const tmpDbPath = path.join(os.tmpdir(), `scene-freeze-test-${Date.now()}.json`);
  const db = new SceneFreezeDatabase(tmpDbPath);
  const stats = db.getStats();
  assert.strictEqual(stats.schema_version, 3, 'Should migrate to schema v3');
  assert.ok(stats.applied_migrations.includes('003_expand_300_movies'), 'Should run migration 003');
  assert.ok(stats.total_movies >= 355, `Expected >= 355 total Malayalam movies (53 + 305), got ${stats.total_movies}`);
  assert.ok(stats.active_movies >= 255, `Expected >= 255 verified playable active movies, got ${stats.active_movies}`);
  assert.ok(stats.unverified_movies > 0 && stats.unavailable_movies > 0, 'Should track unverified & unavailable separately');
  for (const active of db.listActiveMovies()) {
    assert.strictEqual(active.verification_status, 'verified_playable', 'Active pool must only contain verified_playable movies');
    assert.ok(active.youtube_video_id, 'Active pool movies must have a YouTube video ID');
  }
  console.log(`[PASS] Migrated & seeded ${stats.total_movies} total (${stats.active_movies} verified playable, ${stats.unverified_movies} unverified, ${stats.unavailable_movies} unavailable, ${stats.movies_with_subtitles} with CC).`);

  // 2. Admin movie CRUD without any timestamp fields
  const created = db.createMovie({
    title: 'Drishyam Test Movie',
    original_title: 'ദൃശ്യം ടെസ്റ്റ്',
    release_year: 2013,
    language: 'Malayalam',
    youtube_video_id: 'https://www.youtube.com/watch?v=xYz987AbCdE',
    accepted_english_answers: ['Drishyam Test'],
    accepted_malayalam_answers: ['ദൃശ്യം ടെസ്റ്റ്'],
  });
  assert.ok(created.movie, 'Should create movie without timestamps');
  assert.strictEqual(created.movie!.youtube_video_id, 'xYz987AbCdE');
  assert.strictEqual((created.movie as any).timestamp_seconds, undefined, 'Must NOT store timestamps in movie record');

  const dupVid = db.createMovie({
    title: 'Another Movie',
    release_year: 2015,
    language: 'Malayalam',
    youtube_video_id: 'xYz987AbCdE',
  });
  assert.ok(dupVid.error, 'Duplicate YouTube ID must be rejected');

  const nonMal = db.createMovie({
    title: 'Inception',
    release_year: 2010,
    language: 'English',
    youtube_video_id: 'YoHD9XEInc0',
  });
  assert.ok(nonMal.error, 'Non-Malayalam language must be rejected');

  // 3. Timestamp HH:MM:SS validation & answer normalization
  assert.strictEqual(parseTimestampHMS('00:00:00').seconds, null, '00:00:00 must fail (>0 required)');
  assert.strictEqual(parseTimestampHMS('12:34').seconds, null, 'MM:SS without HH must fail');
  assert.strictEqual(parseTimestampHMS('01:75:00').seconds, null, 'Invalid minutes must fail');
  assert.strictEqual(parseTimestampHMS('01:12:05').seconds, 4325, 'Valid HH:MM:SS must parse cleanly');

  assert.strictEqual(normalizeSceneFreezeAnswer('  Drishyam (2013)  '), 'drishyam');
  assert.strictEqual(validateSceneFreezeAnswer('ദൃശ്യം ടെസ്റ്റ്', created.movie!), true);
  assert.strictEqual(validateSceneFreezeAnswer('Drishyam 2', created.movie!), false);
  console.log('[PASS] Movie CRUD, HH:MM:SS parser, and Malayalam/English validation verified.');

  // 4. Spin up live HTTP + Socket.IO server to verify multiplayer + REST single-player
  const app = express();
  app.use(express.json());
  app.use('/api/scene-freeze', createSceneFreezeAdminRouter(db));
  app.use('/api/scene-freeze/single', createSceneFreezeSingleRouter(db));

  const server = http.createServer(app);
  const io = new SocketIOServer<ClientToServerEvents, ServerToClientEvents>(server, { cors: { origin: '*' } });
  const rm = new RoomManager();

  io.on('connection', (socket) => {
    registerRoomHandlers(io, socket, rm);
    registerSceneFreezeHandlers(io, socket, rm);
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = (server.address() as any).port;
  const baseUrl = `http://127.0.0.1:${port}`;

  // 4A. Admin HTTP endpoint check (no timestamp field required)
  const adminRes = await fetch(`${baseUrl}/api/scene-freeze/admin/movies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-admin-key': 'mallugamez-admin' },
    body: JSON.stringify({
      title: 'Kumbalangi Nights Test',
      original_title: 'കുമ്പളങ്ങി നൈറ്റ്സ്',
      release_year: 2019,
      youtube_video_id: 'AbCdEf12345',
      accepted_english_answers: ['Kumbalangi Nights'],
      accepted_malayalam_answers: ['കുമ്പളങ്ങി നൈറ്റ്സ്'],
    }),
  });
  assert.strictEqual(adminRes.status, 201, 'Admin POST movie without timestamp should succeed');

  // 4B. Single-Player HTTP flow with timestamp entry & validation
  const spStart = await fetch(`${baseUrl}/api/scene-freeze/single/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerName: 'Tester', totalRounds: 3, roundDurationSeconds: 30 }),
  }).then((r) => r.json());
  assert.strictEqual(spStart.stage, 'ENTERING_TIMESTAMP');
  assert.strictEqual((spStart.challenge as any).title, undefined, 'Title must NOT be exposed before round ends');

  const spTooLong = await fetch(`${baseUrl}/api/scene-freeze/single/submit-timestamp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId: spStart.sessionId,
      challengeId: spStart.challenge.challengeId,
      timestampHms: '09:00:00',
    }),
  });
  assert.strictEqual(spTooLong.status, 400, 'Timestamp exceeding movie duration must be rejected');

  const spTsOk = await fetch(`${baseUrl}/api/scene-freeze/single/submit-timestamp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId: spStart.sessionId,
      challengeId: spStart.challenge.challengeId,
      timestampHms: '00:25:10',
    }),
  }).then((r) => r.json());
  assert.strictEqual(spTsOk.stage, 'GUESSING');
  assert.strictEqual(spTsOk.challenge.timestampSeconds, 1510);
  console.log('[PASS] Admin & Single-player HTTP timestamp validation verified.');

  // 4C. Socket.IO Multiplayer flow: TV + Alice + Bob
  const tv: Socket<ServerToClientEvents, ClientToServerEvents> = ioClient(baseUrl);
  const alice: Socket<ServerToClientEvents, ClientToServerEvents> = ioClient(baseUrl);
  const bob: Socket<ServerToClientEvents, ClientToServerEvents> = ioClient(baseUrl);

  let tvRoomCode = '';
  let tvPlayerCount = 0;
  let tvState: SceneFreezePublicState | null = null;
  let aliceState: SceneFreezePublicState | null = null;
  let bobState: SceneFreezePublicState | null = null;

  let tvSecret: any = null;
  let aliceSecret: any = null;
  let bobSecret: any = null;
  let aliceTsErr: string | null = null;

  tv.on('room:joined', (r) => { tvRoomCode = r.code; tvPlayerCount = r.players.length; });
  tv.on('room:updated', (r) => { tvPlayerCount = r.players.length; });
  tv.on('scene-freeze:state', (s) => { tvState = s; });
  alice.on('scene-freeze:state', (s) => { aliceState = s; });
  bob.on('scene-freeze:state', (s) => { bobState = s; });

  tv.on('scene-freeze:secret-movie', (s) => { if (s) tvSecret = s; });
  alice.on('scene-freeze:secret-movie', (s) => { if (s) aliceSecret = s; });
  bob.on('scene-freeze:secret-movie', (s) => { bobSecret = s; });
  alice.on('scene-freeze:timestamp-error', (e) => { aliceTsErr = e.message; });

  await Promise.all([
    waitFor(() => tv.connected, 'tv connect'),
    waitFor(() => alice.connected, 'alice connect'),
    waitFor(() => bob.connected, 'bob connect'),
  ]);

  tv.emit('room:create', { playerName: 'TV', gameType: 'scene-freeze' });
  await waitFor(() => tvRoomCode, 'room created');

  alice.emit('room:join', { roomCode: tvRoomCode, playerName: 'Alice' });
  bob.emit('room:join', { roomCode: tvRoomCode, playerName: 'Bob' });
  await waitFor(() => tvPlayerCount === 3 && aliceState && bobState, 'players joined');

  tv.emit('scene-freeze:update-settings', { mode: 'two-player', winningScore: 3, roundDurationSeconds: 20 });
  tv.emit('scene-freeze:start-game');

  // Stage 1: ENTERING_TIMESTAMP directly — youtubeVideoId MUST NOT be sent during Stage 1!
  await waitFor(() => tvState?.fsmState === 'ENTERING_TIMESTAMP', 'Stage 1 ENTERING_TIMESTAMP');
  assert.strictEqual(tvState!.activePlayerName, 'Alice');
  assert.strictEqual(tvState!.currentChallenge!.youtubeVideoId, '', 'YouTube videoId must NOT be exposed during Stage 1');
  assert.strictEqual(tvState!.timerDeadlineMs, null, 'Guess timer must NOT start during Stage 1');

  // Non-active player Bob tries submitting timestamp -> ignored
  bob.emit('scene-freeze:submit-timestamp', {
    sessionId: bobState!.sessionId,
    challengeId: bobState!.currentChallenge!.challengeId,
    timestampHms: '00:10:00',
  });
  await wait(80);
  assert.strictEqual(tvState!.fsmState, 'ENTERING_TIMESTAMP', 'Non-active player must not advance timestamp');

  // Active player Alice sends > duration timestamp -> must reject with timestamp-error
  alice.emit('scene-freeze:submit-timestamp', {
    sessionId: aliceState!.sessionId,
    challengeId: aliceState!.currentChallenge!.challengeId,
    timestampHms: '03:00:00',
  });
  await waitFor(() => aliceTsErr, 'timestamp exceeds error');
  assert.ok(aliceTsErr!.includes('exceeds'), 'Error must explain duration limit');

  // Active player Alice sends valid HH:MM:SS -> Stage 2: SEEKING_TO_TIMESTAMP
  alice.emit('scene-freeze:submit-timestamp', {
    sessionId: aliceState!.sessionId,
    challengeId: aliceState!.currentChallenge!.challengeId,
    timestampHms: '00:35:20',
  });
  await waitFor(() => tvState?.fsmState === 'SEEKING_TO_TIMESTAMP', 'Stage 2 SEEKING_TO_TIMESTAMP');
  assert.strictEqual(tvState!.currentChallenge!.timestampSeconds, 2120);
  assert.ok(tvState!.currentChallenge!.youtubeVideoId.length === 11, 'YouTube videoId sent in Stage 2');
  assert.strictEqual(tvState!.timerDeadlineMs, null, 'Guess timer must wait until Stage 3 frame reveal');

  // Stage 3: TV finishes pause -> GUESSING & starts timer
  tv.emit('scene-freeze:video-status', {
    sessionId: tvState!.sessionId,
    challengeId: tvState!.currentChallenge!.challengeId,
    status: 'paused_ready',
  });
  await waitFor(() => tvState?.fsmState === 'GUESSING', 'Stage 3 GUESSING');
  assert.ok(tvState!.timerDeadlineMs !== null, 'Guess timer starts when Stage 3 reveals frame');

  // Secret movie isolation verification!
  await wait(80);
  assert.strictEqual(tvSecret, null, 'TV must NEVER receive secret movie');
  assert.strictEqual(aliceSecret, null, 'Active guessing player Alice must NEVER receive secret movie');
  assert.ok(bobSecret && bobSecret.title, 'Opponent Bob MUST receive secret movie to verify spoken guess');

  const firstMovieId = tvState!.currentChallenge!.movieId;

  // Alice tries to judge herself -> rejected
  alice.emit('scene-freeze:judge-answer', {
    sessionId: aliceState!.sessionId,
    challengeId: aliceState!.currentChallenge!.challengeId,
    isCorrect: true,
  });
  await wait(60);
  assert.strictEqual(tvState!.fsmState, 'GUESSING', 'Active player cannot self-judge');

  // Opponent Bob marks Alice Correct!
  bob.emit('scene-freeze:judge-answer', {
    sessionId: bobState!.sessionId,
    challengeId: bobState!.currentChallenge!.challengeId,
    isCorrect: true,
  });
  await waitFor(() => tvState?.fsmState === 'SHOWING_RESULT', 'SHOWING_RESULT');
  assert.strictEqual(tvState!.lastResult?.isCorrect, true);
  assert.strictEqual(tvState!.lastResult?.pointsAwarded, 1);

  // Advance to Turn 2 -> Bob becomes active player in Stage 1 (videoId hidden again!)
  tv.emit('scene-freeze:next-turn');
  await waitFor(() => tvState?.roundNumber === 2 && tvState?.fsmState === 'ENTERING_TIMESTAMP', 'Turn 2 Stage 1');
  assert.strictEqual(tvState!.activePlayerName, 'Bob');
  assert.strictEqual(tvState!.currentChallenge!.youtubeVideoId, '', 'Turn 2 Stage 1 must hide YouTube videoId');

  // Bob submits valid timestamp -> Stage 2
  bob.emit('scene-freeze:submit-timestamp', {
    sessionId: bobState!.sessionId,
    challengeId: bobState!.currentChallenge!.challengeId,
    timestampHms: '00:25:00',
  });
  await waitFor(() => tvState?.fsmState === 'SEEKING_TO_TIMESTAMP', 'Turn 2 Stage 2');
  const turn2MovieId = tvState!.currentChallenge!.movieId;
  assert.notStrictEqual(turn2MovieId, firstMovieId, 'Should not repeat Turn 1 movie');

  // Simulate YouTube embed error 150 in Stage 2 -> stays behind black screen & picks another eligible movie!
  const erroredChallengeId = tvState!.currentChallenge!.challengeId;
  tv.emit('scene-freeze:video-status', {
    sessionId: tvState!.sessionId,
    challengeId: erroredChallengeId,
    status: 'error',
    errorCode: 150,
  });
  await waitFor(
    () => tvState?.currentChallenge && tvState.currentChallenge.challengeId !== erroredChallengeId,
    'Auto-skipped broken video while keeping black screen',
  );
  assert.notStrictEqual(tvState!.fsmState, 'GUESSING', 'Failed video must NOT enter GUESSING / reveal frame');
  console.log('[PASS] Socket.IO multiplayer timestamp entry, opponent judging, secret isolation, turn rotation, & error-skip verified!');

  tv.disconnect();
  alice.disconnect();
  bob.disconnect();
  io.close();
  server.close();
  try { fs.unlinkSync(tmpDbPath); } catch {}
  console.log('ALL SCENE FREEZE TESTS PASSED.');
  process.exit(0);
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
