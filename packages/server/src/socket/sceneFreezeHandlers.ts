import type { Socket } from 'socket.io';
import type { ClientToServerEvents, ServerToClientEvents } from '@chitram/shared';
import type { GameServer } from './index';
import type { RoomManager } from '../game/RoomManager';

type GameSocket = Socket<ClientToServerEvents, ServerToClientEvents>;

export function registerSceneFreezeHandlers(io: GameServer, socket: GameSocket, rm: RoomManager) {
  // Host updates settings before starting (locked once playing)
  socket.on('scene-freeze:update-settings', (settings) => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;
      if (room.phase !== 'lobby') return;

      const host = room.players.find((p) => p.id === socket.id);
      if (!host?.isHost) return;

      const engine = rm.ensureSceneFreezeEngine(room.code, io);
      engine.updateSettings(settings);

      io.to(room.code).emit('room:updated', rm.publicState(room.code));
      io.to(room.code).emit('scene-freeze:state', engine.getPublicState());
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });

  // Host starts Scene Freeze
  socket.on('scene-freeze:start-game', () => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;

      const host = room.players.find((p) => p.id === socket.id);
      if (!host?.isHost) return;

      const engine = rm.ensureSceneFreezeEngine(room.code, io);
      engine.startGame();
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });

  // TV Host reports embedded YouTube player state (loading, metadata_ready, seeking, paused_ready, error)
  socket.on('scene-freeze:video-status', (payload) => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;

      const engine = rm.getSceneFreezeEngine(room.code);
      if (!engine) return;

      engine.handleVideoStatus(socket.id, payload);
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });

  // Active turn player submits HH:MM:SS timestamp from mobile
  socket.on('scene-freeze:submit-timestamp', ({ timestampHms, sessionId, challengeId }) => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;

      const engine = rm.getSceneFreezeEngine(room.code);
      if (!engine) return;

      engine.submitTimestamp(socket.id, timestampHms, sessionId, challengeId);
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });

  // Opposing players judge active player's spoken guess (Correct / Incorrect) in multiplayer & 2-player
  socket.on('scene-freeze:judge-answer', ({ isCorrect, sessionId, challengeId }) => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;

      const engine = rm.getSceneFreezeEngine(room.code);
      if (!engine) return;

      const res = engine.judgeAnswer(socket.id, isCorrect, sessionId, challengeId);
      if (!res.accepted) {
        socket.emit('room:error', res.message);
      }
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });

  // Active turn player submits typed movie guess (used in Single Player mode)
  socket.on('scene-freeze:submit-answer', ({ guess, sessionId, challengeId }) => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;

      const engine = rm.getSceneFreezeEngine(room.code);
      if (!engine) return;

      const outcome = engine.submitAnswer(socket.id, guess, sessionId, challengeId);
      if (outcome.earlyRejected) {
        socket.emit('scene-freeze:answer-result', {
          challengeId: outcome.challengeId,
          isCorrect: outcome.isCorrect,
          message: outcome.message,
          pointsAwarded: outcome.pointsAwarded,
        });
      }
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });

  // Host manually advances if needed
  socket.on('scene-freeze:next-turn', () => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;

      const host = room.players.find((p) => p.id === socket.id);
      if (!host?.isHost) return;

      const engine = rm.getSceneFreezeEngine(room.code);
      if (!engine) return;

      engine.advanceToNextTurn();
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });

  // Host restarts match
  socket.on('scene-freeze:restart-game', () => {
    try {
      const room = rm.getRoomByPlayer(socket.id);
      if (!room || room.gameType !== 'scene-freeze') return;

      const host = room.players.find((p) => p.id === socket.id);
      if (!host?.isHost) return;

      const engine = rm.getSceneFreezeEngine(room.code);
      if (!engine) return;

      engine.restartGame();
    } catch (err: any) {
      socket.emit('room:error', err.message);
    }
  });
}
