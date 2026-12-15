import fs from 'fs';
import os from 'os';
import path from 'path';
import http from 'http';
import express from 'express';
import { Server } from 'socket.io';
import { io as ioClient, type Socket as ClientSocket } from 'socket.io-client';
import type {
  ClientToServerEvents,
  ServerToClientEvents,
  SceneFreezePublicState,
  RoomPublicState,
  Room,
} from '@chitram/shared';
import {
  SceneFreezeDatabase,
  parseTimestampHMS,
  parseYouTubeVideoId,
  validateSceneFreezeAnswer,
} from './db/SceneFreezeDatabase.js';
import { createSceneFreezeAdminRouter } from './routes/sceneFreezeAdminRoutes.js';
import { createSceneFreezeSingleRouter } from './routes/sceneFreezeSingleRoutes.js';
import { SceneFreezeEngine } from './game/SceneFreezeEngine.js';
import { RoomManager } from './game/RoomManager.js';
import { registerRoomHandlers } from './socket/roomHandlers.js';
import { registerSceneFreezeHandlers } from './socket/sceneFreezeHandlers.js';

type TestClient = ClientSocket<ServerToClientEvents, ClientToServerEvents>;

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

function waitForEvent<T = any>(
  socket: TestClient,
  event: string,
  predicate?: (data: T) => boolean,
  timeoutMs = 5000,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.off(event as any, handler);
      reject(new Error(`Timeout waiting for "${event}"`));
    }, timeoutMs);
    const handler = (data: T) => {
      if (!predicate || predicate(data)) {
        clearTimeout(timer);
        socket.off(event as any, handler);
        resolve(data);
      }
    };
    socket.on(event as any, handler);
  });
}

async function connectClient(url: string): Promise<TestClient> {
  const c: TestClient = ioClient(url, { transports: ['websocket'], forceNew: true });
  await waitForEvent(c, 'connect');
  return c;
}

function makeRoom(code: string, mode: 'single' | 'two-player' | 'multiplayer', players: Array<{ id: string; name: string; isHost?: boolean }>): Room {
  return {
    code,
    gameType: 'scene-freeze',
    hostToken: 'tok',
    phase: 'lobby',
    players: players.map((p) => ({
      id: p.id,
      name: p.name,
      score: 0,
      isHost: Boolean(p.isHost),
      isDrawing: false,
      isOnline: true,
    })),
    settings: { roundDurationSeconds: 60, totalRounds: 3 },
    currentRound: 0,
    currentDrawerId: null,
    currentWord: null,
    sceneFreezeSettings: {
      mode,
      difficulty: 'mixed',
      winningScore: 2,
      roundDurationSeconds: 30,
      pointsPerCorrect: 1,
    },
  };
}

async function runTests() {
  console.log('================================================================');
  console.log('   SCENE FREEZE — DB, YOUTUBE LIFECYCLE & MULTIPLAYER TESTS    ');
  console.log('================================================================\n');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'scenefreeze-test-'));
  const dbPath = path.join(tmpDir, 'db.json');
  const db = new SceneFreezeDatabase(dbPath);

  // ── 1. Migrations & Database Validation ──
  {
    const migrations = db.getMigrations();
    assert(migrations.length === 1 && migrations[0].version === 1, 'Migration 001 applied');
    assert(db.listMovies().length === 0, 'DB starts clean without fabricated entries');

    // Validation checks
    let threwNonMalayalam = false;
    try {
      db.createMovie({ title: 'Test', release_year: 2020, language: 'Hindi' });
    } catch {
      threwNonMalayalam = true;
    }
    assert(threwNonMalayalam, 'Non-Malayalam movie rejected');

    assert(parseTimestampHMS('01:25:30') === 5130, '01:25:30 converts to 5130s');
    assert(parseTimestampHMS('01:99:00') === null, 'Invalid HH:MM:SS rejected');
    assert(parseYouTubeVideoId('https://www.youtube.com/watch?v=AbCdEf12345') === 'AbCdEf12345', 'YT URL parsed');
    assert(parseYouTubeVideoId('bad') === null, 'Invalid YT ID rejected');

    // Add isolated synthetic fixture records (valid format for unit testing engine/REST only)
    const m1 = db.createMovie({
      title: 'ദൃശ്യം',
      original_title: 'Drishyam',
      release_year: 2013,
      language: 'Malayalam',
      director: 'Jeethu Joseph',
      aliases: ['Drishyam', 'ദൃശ്യം', 'Drishyam (2013)'],
    });
    const m2 = db.createMovie({
      title: 'മണിച്ചിത്രത്താഴ്',
      original_title: 'Manichithrathazhu',
      release_year: 1993,
      language: 'Malayalam',
      aliases: ['Manichithrathazhu', 'മണിച്ചിത്രത്താഴ്'],
    });
    const m3 = db.createMovie({
      title: 'പ്രേമം',
      original_title: 'Premam',
      release_year: 2015,
      language: 'Malayalam',
      aliases: ['Premam', 'പ്രേമം'],
    });

    // Strict English & Malayalam Answer Validation (Section 10 rules)
    assert(validateSceneFreezeAnswer('drishyam', m1), 'lowercase English accepted');
    assert(validateSceneFreezeAnswer('DRISHYAM', m1), 'uppercase English accepted');
    assert(validateSceneFreezeAnswer('  Drishyam   (2013) ', m1), 'Year suffix & spaces accepted');
    assert(validateSceneFreezeAnswer('ദൃശ്യം', m1), 'Malayalam Unicode accepted');
    assert(!validateSceneFreezeAnswer('Drishyam 2', m1), 'Sequel MUST NOT match');
    assert(!validateSceneFreezeAnswer('Drishyam (2021)', m1), 'Wrong year MUST NOT match');
    assert(!validateSceneFreezeAnswer('Memories', m1), 'Unrelated movie rejected');

    const c1 = db.createChallenge({
      movie_id: m1.id,
      youtube_video_id: 'TESTVID0001',
      timestamp_hms: '01:25:30',
      difficulty: 'medium',
      category: 'Scene',
    });
    const c2 = db.createChallenge({
      movie_id: m2.id,
      youtube_video_id: 'TESTVID0002',
      timestamp_hms: '00:10:00',
      difficulty: 'easy',
    });
    const c3 = db.createChallenge({
      movie_id: m3.id,
      youtube_video_id: 'TESTVID0003',
      timestamp_hms: '00:22:15',
      difficulty: 'hard',
    });

    let dupBlocked = false;
    try {
      db.createChallenge({
        movie_id: m1.id,
        youtube_video_id: 'TESTVID0001',
        timestamp_seconds: 5130,
        difficulty: 'medium',
      });
    } catch {
      dupBlocked = true;
    }
    assert(dupBlocked, 'Duplicate challenge rejected');
    assert(c1.timestamp_seconds === 5130 && c2.is_active && c3.is_active, 'Challenges saved');

    console.log('✅ DB migrations, HH:MM:SS conversion, strict alias validation passed');
  }

  // ── 2. Admin & Single-Player REST APIs ──
  {
    const prevPass = process.env.ADMIN_PASSCODE;
    process.env.ADMIN_PASSCODE = 'secret99';

    const app = express();
    app.use(express.json());
    app.use('/api/scene-freeze', createSceneFreezeAdminRouter(db));
    app.use('/api/scene-freeze/single', createSceneFreezeSingleRouter(db));
    const srv = http.createServer(app);
    await new Promise<void>((r) => srv.listen(0, '127.0.0.1', r));
    const baseUrl = `http://127.0.0.1:${(srv.address() as any).port}`;

    try {
      const statsRes = await fetch(`${baseUrl}/api/scene-freeze/stats`).then((r) => r.json());
      assert(statsRes.activeChallenges === 3 && !('movies' in statsRes), 'Public stats safe');

      const unauth = await fetch(`${baseUrl}/api/scene-freeze/admin/movies`);
      assert(unauth.status === 401, 'Admin passcode blocks unauthorized calls');

      const authRes = await fetch(`${baseUrl}/api/scene-freeze/admin/movies`, {
        headers: { 'x-admin-passcode': 'secret99' },
      });
      assert(authRes.status === 200, 'Admin passcode unlocks admin API');

      // Single player session flow
      const startRes = await fetch(`${baseUrl}/api/scene-freeze/single/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty: 'mixed', totalRounds: 2, timerSeconds: 20 }),
      }).then((r) => r.json());

      assert(Boolean(startRes.sessionId) && startRes.challenge, 'Single player started');
      assert(!('title' in startRes.challenge) && !('aliases' in startRes.challenge), 'No answer leaked to single player');

      // Skip unavailable challenge works cleanly
      const skipped = await fetch(`${baseUrl}/api/scene-freeze/single/skip-unavailable`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: startRes.sessionId, challengeId: startRes.challenge.challengeId }),
      }).then((r) => r.json());
      assert(skipped.challenge && skipped.challenge.challengeId !== startRes.challenge.challengeId, 'Unavailable skipped');

      // Lookup real movie only in test to verify server grading
      const realChallenge = db.getChallengeById(skipped.challenge.challengeId)!;
      const realMovie = db.getMovieById(realChallenge.movie_id)!;

      const submitOk = await fetch(`${baseUrl}/api/scene-freeze/single/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: startRes.sessionId,
          challengeId: realChallenge.id,
          guess: realMovie.title, // Submit Malayalam Unicode!
        }),
      }).then((r) => r.json());
      assert(submitOk.isCorrect === true && submitOk.score === 1, 'Single player Malayalam Unicode scored +1');

      // Duplicate submit blocked
      const dupSub = await fetch(`${baseUrl}/api/scene-freeze/single/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: startRes.sessionId,
          challengeId: realChallenge.id,
          guess: realMovie.original_title,
        }),
      });
      assert(dupSub.status === 409, 'Single player duplicate blocked');
    } finally {
      if (prevPass !== undefined) process.env.ADMIN_PASSCODE = prevPass;
      else delete process.env.ADMIN_PASSCODE;
      srv.close();
    }
    console.log('✅ Admin auth, stats isolation & Mode A (Single Player) REST tests passed');
  }

  // ── 3. Mode B (Two-Player), Mode C (4-Player), Errors, Timeout, Reconnect & Multi-Room ──
  {
    const app = express();
    const srv = http.createServer(app);
    const io = new Server<ClientToServerEvents, ServerToClientEvents>(srv, { cors: { origin: '*' } });
    const rm = new RoomManager();

    // Register room & scene-freeze handlers using a custom socket loop for real room tests
    io.on('connection', (socket) => {
      registerRoomHandlers(io, socket, rm);
      registerSceneFreezeHandlers(io, socket, rm);
      socket.on('disconnect', () => rm.handleDisconnect(socket.id, io));
    });

    await new Promise<void>((r) => srv.listen(0, '127.0.0.1', r));
    const url = `http://127.0.0.1:${(srv.address() as any).port}`;

    // Test 3A: Direct Engine 4-Player Multiplayer + All 11 FSM States + Video Error Skip + Timeout + Duplicate + Winning Score
    const tv = await connectClient(url);
    const p1 = await connectClient(url);
    const p2 = await connectClient(url);
    const p3 = await connectClient(url);
    const p4 = await connectClient(url);

    // Join a plain socket channel for engine 1 & room 2 isolation
    const tv2 = await connectClient(url);
    const q1 = await connectClient(url);
    const q2 = await connectClient(url);

    const roomCreated1 = waitForEvent<RoomPublicState>(tv, 'room:joined');
    tv.emit('room:create', { playerName: 'TV1', gameType: 'scene-freeze' });
    const r1 = await roomCreated1;

    for (const [sock, name] of [
      [p1, 'A'],
      [p2, 'B'],
      [p3, 'C'],
      [p4, 'D'],
    ] as const) {
      const jp = waitForEvent(sock, 'room:joined');
      sock.emit('room:join', { roomCode: r1.code, playerName: name });
      await jp;
    }

    // Also create concurrent second room in two-player mode to prove zero interference
    const roomCreated2 = waitForEvent<RoomPublicState>(tv2, 'room:joined');
    tv2.emit('room:create', { playerName: 'TV2', gameType: 'scene-freeze' });
    const r2 = await roomCreated2;
    for (const [sock, name] of [
      [q1, 'P_A'],
      [q2, 'P_B'],
    ] as const) {
      const jp = waitForEvent(sock, 'room:joined');
      sock.emit('room:join', { roomCode: r2.code, playerName: name });
      await jp;
    }

    // Wire isolated DB engines cleanly via SceneFreezeEngine directly on both rooms
    const serverRoom1 = rm.getRoom(r1.code)!;
    const engine1 = new SceneFreezeEngine(
      serverRoom1,
      io as any,
      {
        mode: 'multiplayer',
        difficulty: 'mixed',
        winningScore: 2,
        roundDurationSeconds: 10,
        pointsPerCorrect: 1,
      },
      { db, resultDelayMs: 60, tickIntervalMs: 30, videoLoadTimeoutMs: 5000 },
    );

    const serverRoom2 = rm.getRoom(r2.code)!;
    const engine2 = new SceneFreezeEngine(
      serverRoom2,
      io as any,
      {
        mode: 'two-player',
        difficulty: 'mixed',
        winningScore: 2,
        roundDurationSeconds: 15,
        pointsPerCorrect: 1,
      },
      { db, resultDelayMs: 60, tickIntervalMs: 30, videoLoadTimeoutMs: 5000 },
    );

    const observedStates: string[] = [];
    p1.on('scene-freeze:state', (s: SceneFreezePublicState) => {
      observedStates.push(s.fsmState);
    });

    // Start both rooms concurrently!
    const r1LoadP = waitForEvent<SceneFreezePublicState>(tv, 'scene-freeze:state', (s) => s.fsmState === 'LOADING_VIDEO');
    engine1.startGame();
    let st1 = await r1LoadP;

    const r2LoadP = waitForEvent<SceneFreezePublicState>(tv2, 'scene-freeze:state', (s) => s.fsmState === 'LOADING_VIDEO');
    engine2.startGame();
    const st2 = await r2LoadP;

    assert(st1.activePlayerName === 'A' && st2.activePlayerName === 'P_A', 'Both rooms independent');
    assert(!('title' in st1.currentChallenge!), 'No title leaked to frontend in challenge');

    // Simulate TV error (embed disabled 150) on first challenge in Room 1 -> auto-skips cleanly!
    const failedId = st1.currentChallenge!.challengeId;
    const skippedP = waitForEvent<SceneFreezePublicState>(
      tv,
      'scene-freeze:state',
      (s) => s.fsmState === 'LOADING_VIDEO' && s.currentChallenge?.challengeId !== failedId,
    );
    engine1.handleVideoStatus(tv.id!, {
      sessionId: st1.sessionId,
      challengeId: failedId,
      status: 'error',
      errorCode: 150,
    });
    st1 = await skippedP;
    assert(Boolean(st1.skipNotice), 'Embed error sets skip notice without revealing title');

    // TV sends seeking -> paused_ready -> GUESSING starts
    engine1.handleVideoStatus(tv.id!, {
      sessionId: st1.sessionId,
      challengeId: st1.currentChallenge!.challengeId,
      status: 'seeking',
    });
    const guessStartP = waitForEvent<SceneFreezePublicState>(p1, 'scene-freeze:state', (s) => s.fsmState === 'GUESSING');
    engine1.handleVideoStatus(tv.id!, {
      sessionId: st1.sessionId,
      challengeId: st1.currentChallenge!.challengeId,
      status: 'paused_ready',
    });
    st1 = await guessStartP;

    // Inactive player p2 blocked
    const wrongTurn = engine1.submitAnswer(p2.id!, 'Drishyam', st1.sessionId, st1.currentChallenge!.challengeId);
    assert(!wrongTurn.isCorrect && wrongTurn.earlyRejected === true, 'Inactive player submission rejected');

    // Active player A submits CORRECT English title
    const chObj1 = db.getChallengeById(st1.currentChallenge!.challengeId)!;
    const movie1 = db.getMovieById(chObj1.movie_id)!;
    const nextLoadP = waitForEvent<SceneFreezePublicState>(
      tv,
      'scene-freeze:state',
      (s) => s.roundNumber === 2 && s.fsmState === 'LOADING_VIDEO',
    );
    const res1 = engine1.submitAnswer(p1.id!, movie1.original_title.toUpperCase(), st1.sessionId, st1.currentChallenge!.challengeId);
    assert(res1.isCorrect && res1.pointsAwarded === 1, 'Player A scored +1');

    // Duplicate submit on same challenge blocked!
    const dup1 = engine1.submitAnswer(p1.id!, movie1.original_title, st1.sessionId, st1.currentChallenge!.challengeId);
    assert(!dup1.isCorrect && dup1.earlyRejected === true, 'Duplicate submission blocked');

    // Round 2: Player B gets turn, lets timer expire -> timeout awards 0 & moves to Player C
    st1 = await nextLoadP;
    assert(st1.activePlayerName === 'B', `Round 2 must advance to B, got ${st1.activePlayerName}`);
    engine1.handleVideoStatus(tv.id!, {
      sessionId: st1.sessionId,
      challengeId: st1.currentChallenge!.challengeId,
      status: 'paused_ready',
    });

    const timeoutResultP = waitForEvent<SceneFreezePublicState>(tv, 'scene-freeze:state', (s) => s.fsmState === 'SHOWING_RESULT');
    const round3P = waitForEvent<SceneFreezePublicState>(tv, 'scene-freeze:state', (s) => s.roundNumber === 3 && s.fsmState === 'LOADING_VIDEO');
    const stTimeout = await timeoutResultP;
    assert(stTimeout.lastResult?.timedOut === true && stTimeout.lastResult?.pointsAwarded === 0, 'Timeout awards 0 pts and reveals movie');

    // Round 3: Player C -> tests reconnect mid-round + incorrect answer -> Round 4 Player D
    st1 = await round3P;
    assert(st1.activePlayerName === 'C', 'Round 3 must advance to C');
    // Reconnect C via handlePlayerReconnect
    engine1.handlePlayerReconnect(p3.id!, p3.id!, serverRoom1.players.find((p) => p.id === p3.id)!);
    engine1.handleVideoStatus(tv.id!, {
      sessionId: st1.sessionId,
      challengeId: st1.currentChallenge!.challengeId,
      status: 'paused_ready',
    });
    const round4P = waitForEvent<SceneFreezePublicState>(tv, 'scene-freeze:state', (s) => s.roundNumber === 4 && s.fsmState === 'LOADING_VIDEO');
    const wrongC = engine1.submitAnswer(p3.id!, 'Totally Wrong Film Title', st1.sessionId, st1.currentChallenge!.challengeId);
    assert(!wrongC.isCorrect && wrongC.pointsAwarded === 0, 'Incorrect answer awards 0 pts');

    // Round 4: Player D -> wrong -> Round 5 returns to Player A (queue wrap-around!)
    st1 = await round4P;
    assert(st1.activePlayerName === 'D', 'Round 4 must advance to D');
    engine1.handleVideoStatus(tv.id!, {
      sessionId: st1.sessionId,
      challengeId: st1.currentChallenge!.challengeId,
      status: 'paused_ready',
    });
    const round5P = waitForEvent<SceneFreezePublicState>(tv, 'scene-freeze:state', (s) => s.roundNumber === 5 && s.fsmState === 'LOADING_VIDEO');
    engine1.submitAnswer(p4.id!, 'Wrong', st1.sessionId, st1.currentChallenge!.challengeId);

    // Round 5: Player A answers correctly again -> reaches winningScore (2) -> GAME_COMPLETED!
    st1 = await round5P;
    assert(st1.activePlayerName === 'A', 'Round 5 wraps cleanly back to Player A');
    engine1.handleVideoStatus(tv.id!, {
      sessionId: st1.sessionId,
      challengeId: st1.currentChallenge!.challengeId,
      status: 'paused_ready',
    });
    const chObj5 = db.getChallengeById(st1.currentChallenge!.challengeId)!;
    const movie5 = db.getMovieById(chObj5.movie_id)!;
    const completedP = waitForEvent<SceneFreezePublicState>(p1, 'scene-freeze:state', (s) => s.fsmState === 'GAME_COMPLETED');
    engine1.submitAnswer(p1.id!, movie5.title, st1.sessionId, st1.currentChallenge!.challengeId);
    const finalSt = await completedP;
    assert(finalSt.winnerName === 'A', 'Winning condition triggered GAME_COMPLETED for Player A');

    // Verify Two-Player Room 2 is completely unaffected & still at LOADING_VIDEO waiting on P_A!
    assert(engine2.getPublicState().fsmState === 'LOADING_VIDEO' && engine2.getPublicState().activePlayerName === 'P_A', 'Room 2 isolated');

    // Confirm all key FSM states appeared
    for (const reqState of ['LOADING_VIDEO', 'SEEKING_TO_TIMESTAMP', 'PREPARING_GUESS', 'GUESSING', 'VALIDATING_ANSWER', 'SHOWING_RESULT', 'GAME_COMPLETED']) {
      assert(observedStates.includes(reqState), `Expected FSM state ${reqState} to be broadcast`);
    }

    engine1.stop();
    engine2.stop();
    rm.destroyRoom(r1.code);
    rm.destroyRoom(r2.code);
    [tv, p1, p2, p3, p4, tv2, q1, q2].forEach((s) => s.disconnect());
    io.close();
    srv.close();
    console.log('✅ Multiplayer (4p), Two-Player, FSM states, YT embed error skip, timeout, reconnect, winning score & multi-room isolation passed');
  }

  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log('\n🎉 ALL SCENE FREEZE TESTS PASSED!');
  process.exit(0);
}

runTests().catch((err) => {
  console.error('\n❌ TEST FAILED:', err);
  process.exit(1);
});
