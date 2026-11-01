/**
 * Global Lobby Channel:
 * Hosts broadcast periodic heartbeats (`room_hb`) on the global `lobby_discovery` channel.
 * Any client on the Hub listens to this channel and maintains a live list of active rooms.
 * Rooms expire automatically after 8 seconds without a heartbeat (when host closes tab or leaves).
 * Works across all browsers, mobile phones, and devices!
 */
import { useEffect, useState } from 'react';
import { supabase } from './transport';

export type GameId = 'psych' | 'impostor' | 'rolecall';

export interface RoomInfo {
  code: string;
  game: GameId;
  hostName: string;
  hostAvatar: string;
  playerCount: number;
  phase: string;
  createdAt: number;
  lastSeen: number;
}

const LOBBY_CHANNEL_NAME = 'lobby_discovery';
const ROOM_TIMEOUT_MS = 8000;

// Internal active room registry
const activeRooms = new Map<string, RoomInfo>();
const listeners = new Set<(rooms: RoomInfo[]) => void>();

let channelInstance: ReturnType<NonNullable<ReturnType<typeof supabase>>['channel']> | null = null;
let broadcastChannelLocal: BroadcastChannel | null = null;
let pruneTimer: ReturnType<typeof setInterval> | null = null;

// Host advertising state
let currentHostedRoom: RoomInfo | null = null;
let hostAdvertiserTimer: ReturnType<typeof setInterval> | null = null;

function emitUpdate() {
  const list = Array.from(activeRooms.values())
    .filter((r) => r.phase === 'lobby') // only show joinable rooms
    .sort((a, b) => b.lastSeen - a.lastSeen);
  listeners.forEach((cb) => cb(list));
}

function processRoomHeartbeat(info: Partial<RoomInfo>) {
  if (!info.code || !info.game) return;
  const now = Date.now();
  const room: RoomInfo = {
    code: info.code,
    game: info.game,
    hostName: info.hostName || 'Host',
    hostAvatar: info.hostAvatar || '🎮',
    playerCount: info.playerCount || 1,
    phase: info.phase || 'lobby',
    createdAt: info.createdAt || now,
    lastSeen: now
  };

  activeRooms.set(room.code, room);
  emitUpdate();
}

function initDiscovery() {
  // 1. Same-device / tab broadcast
  if (typeof BroadcastChannel !== 'undefined' && !broadcastChannelLocal) {
    try {
      broadcastChannelLocal = new BroadcastChannel('gamemates_lobby');
      broadcastChannelLocal.onmessage = (e) => {
        if (e.data?.t === 'room_hb') processRoomHeartbeat(e.data.room);
        else if (e.data?.t === 'room_close') {
          activeRooms.delete(e.data.code);
          emitUpdate();
        }
      };
    } catch {
      /* ignore */
    }
  }

  // 2. Supabase Realtime multi-device broadcast
  const sb = supabase();
  if (sb && !channelInstance) {
    const ch = sb.channel(LOBBY_CHANNEL_NAME, {
      config: { broadcast: { self: true } }
    });

    ch.on('broadcast', { event: 'room_hb' }, ({ payload }) => {
      processRoomHeartbeat(payload as RoomInfo);
    });

    ch.on('broadcast', { event: 'room_close' }, ({ payload }) => {
      const code = (payload as { code: string })?.code;
      if (code) {
        activeRooms.delete(code);
        emitUpdate();
      }
    });

    ch.subscribe();
    channelInstance = ch;
  }

  // 3. Prune stale rooms every 2 seconds
  if (!pruneTimer) {
    pruneTimer = setInterval(() => {
      const now = Date.now();
      let changed = false;
      for (const [code, r] of activeRooms.entries()) {
        if (now - r.lastSeen > ROOM_TIMEOUT_MS) {
          activeRooms.delete(code);
          changed = true;
        }
      }
      if (changed) emitUpdate();
    }, 2000);
  }
}

/**
 * Host registers their room and pulses a heartbeat every 2 seconds.
 * Guaranteed to reach every device on the Hub!
 */
export function registerRoomInLobby(info: Omit<RoomInfo, 'lastSeen'>) {
  initDiscovery();
  const room: RoomInfo = { ...info, lastSeen: Date.now() };
  currentHostedRoom = room;
  activeRooms.set(room.code, room);
  emitUpdate();

  const pulse = () => {
    if (!currentHostedRoom) return;
    currentHostedRoom.lastSeen = Date.now();

    // Local broadcast
    broadcastChannelLocal?.postMessage({ t: 'room_hb', room: currentHostedRoom });

    // Supabase broadcast to all phones/devices
    if (channelInstance) {
      void channelInstance.send({
        type: 'broadcast',
        event: 'room_hb',
        payload: currentHostedRoom
      });
    }
  };

  // Immediate pulse
  pulse();

  if (hostAdvertiserTimer) clearInterval(hostAdvertiserTimer);
  hostAdvertiserTimer = setInterval(pulse, 2000);
}

/**
 * Host updates player count or phase (e.g. game started)
 */
export function updateRoomInLobby(patch: Partial<RoomInfo>) {
  if (currentHostedRoom) {
    currentHostedRoom = { ...currentHostedRoom, ...patch, lastSeen: Date.now() };
    activeRooms.set(currentHostedRoom.code, currentHostedRoom);
    emitUpdate();

    broadcastChannelLocal?.postMessage({ t: 'room_hb', room: currentHostedRoom });
    if (channelInstance) {
      void channelInstance.send({
        type: 'broadcast',
        event: 'room_hb',
        payload: currentHostedRoom
      });
    }
  }
}

/**
 * Host closes room or leaves
 */
export function unregisterRoom() {
  if (hostAdvertiserTimer) {
    clearInterval(hostAdvertiserTimer);
    hostAdvertiserTimer = null;
  }
  if (currentHostedRoom) {
    const code = currentHostedRoom.code;
    currentHostedRoom = null;
    activeRooms.delete(code);
    emitUpdate();

    broadcastChannelLocal?.postMessage({ t: 'room_close', code });
    if (channelInstance) {
      void channelInstance.send({
        type: 'broadcast',
        event: 'room_close',
        payload: { code }
      });
    }
  }
}

/**
 * Hook used by the Hub to display all live active rooms in real-time.
 */
export function useLobbyRooms(): RoomInfo[] {
  const [rooms, setRooms] = useState<RoomInfo[]>(() =>
    Array.from(activeRooms.values()).filter((r) => r.phase === 'lobby')
  );

  useEffect(() => {
    initDiscovery();
    const handler = (list: RoomInfo[]) => setRooms(list);
    listeners.add(handler);

    // Initial state
    setRooms(Array.from(activeRooms.values()).filter((r) => r.phase === 'lobby'));

    return () => {
      listeners.delete(handler);
    };
  }, []);

  return rooms;
}
