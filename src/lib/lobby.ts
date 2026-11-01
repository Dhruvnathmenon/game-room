/**
 * Lobby channel: hosts register their active rooms here so players can browse
 * and join without entering a code. Uses Supabase Realtime Presence on a single
 * global channel `lobby`. Falls back gracefully when Supabase is unavailable.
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
}

let lobbyChannel: ReturnType<NonNullable<ReturnType<typeof supabase>>['channel']> | null = null;
let myPresenceKey: string | null = null;
const listeners = new Set<(rooms: RoomInfo[]) => void>();
let roomCache: RoomInfo[] = [];

function getOrCreateLobbyChannel() {
  const sb = supabase();
  if (!sb) return null;
  if (lobbyChannel) return lobbyChannel;

  const ch = sb.channel('lobby:rooms', {
    config: { presence: { key: 'rooms' } }
  });

  ch.on('presence', { event: 'sync' }, () => {
    const state = ch.presenceState<RoomInfo>();
    const rooms: RoomInfo[] = Object.values(state).flat() as unknown as RoomInfo[];
    roomCache = rooms.sort((a, b) => a.createdAt - b.createdAt);
    listeners.forEach((l) => l(roomCache));
  });

  ch.subscribe();
  lobbyChannel = ch;
  return ch;
}

/**
 * Host calls this when a room becomes active. Tracks the room in the global
 * lobby presence so other players can see and join it.
 */
export function registerRoomInLobby(info: RoomInfo) {
  const ch = getOrCreateLobbyChannel();
  if (!ch) return;
  myPresenceKey = info.code;
  void ch.track(info);
}

/**
 * Update the player count / phase for an already-registered room.
 */
export function updateRoomInLobby(patch: Partial<RoomInfo>) {
  const ch = lobbyChannel;
  if (!ch) return;
  const current = roomCache.find((r) => r.code === myPresenceKey);
  if (!current) return;
  void ch.track({ ...current, ...patch });
}

/**
 * Host calls this when they close/navigate away.
 */
export function unregisterRoom() {
  if (lobbyChannel) {
    void lobbyChannel.untrack();
    myPresenceKey = null;
  }
}

/**
 * React hook — returns live list of active rooms across all games.
 */
export function useLobbyRooms(): RoomInfo[] {
  const [rooms, setRooms] = useState<RoomInfo[]>(roomCache);

  useEffect(() => {
    const handler = (r: RoomInfo[]) => setRooms([...r]);
    listeners.add(handler);
    getOrCreateLobbyChannel();
    setRooms([...roomCache]);
    return () => { listeners.delete(handler); };
  }, []);

  return rooms;
}
