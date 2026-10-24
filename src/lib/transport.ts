import { createClient, type RealtimeChannel, type SupabaseClient } from '@supabase/supabase-js';

export type Msg = { t: string; from: string; to?: string; [k: string]: unknown };
export interface Peer {
  id: string;
  role: 'host' | 'player';
}

export interface Transport {
  connect(code: string, me: Peer): Promise<void>;
  send(msg: Msg): void;
  onMessage(cb: (m: Msg) => void): () => void;
  onPresence(cb: (peers: Peer[]) => void): () => void;
  close(): void;
}

const URL = import.meta.env?.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY as string | undefined;

export const hasSupabase = Boolean(URL && KEY);
let client: SupabaseClient | null = null;
export function supabase(): SupabaseClient | null {
  if (!hasSupabase) return null;
  client ??= createClient(URL!, KEY!, { realtime: { params: { eventsPerSecond: 40 } } });
  return client;
}

/** Same-browser transport (BroadcastChannel). Lets us develop and test with several tabs and no backend. */
class LocalTransport implements Transport {
  private bc?: BroadcastChannel;
  private msgCbs = new Set<(m: Msg) => void>();
  private presCbs = new Set<(p: Peer[]) => void>();
  private peers = new Map<string, { peer: Peer; seen: number }>();
  private me!: Peer;
  private timer?: number;

  async connect(code: string, me: Peer) {
    this.me = me;
    this.bc = new BroadcastChannel(`gameroom:${code}`);
    this.bc.onmessage = (e) => {
      const d = e.data;
      if (d.k === 'msg') this.msgCbs.forEach((cb) => cb(d.msg));
      else if (d.k === 'hb') this.seen(d.peer);
      else if (d.k === 'bye') this.drop(d.id);
      else if (d.k === 'hello') this.beat();
    };
    this.beat();
    this.bc.postMessage({ k: 'hello' });
    this.timer = (typeof window !== 'undefined' ? window.setInterval : setInterval)(() => this.beat(), 1000) as unknown as number;
  }

  private beat() {
    this.bc?.postMessage({ k: 'hb', peer: this.me });
    const now = Date.now();
    for (const [id, v] of this.peers) if (now - v.seen > 3500) this.peers.delete(id);
    this.emit();
  }
  private seen(peer: Peer) {
    const had = this.peers.has(peer.id);
    this.peers.set(peer.id, { peer, seen: Date.now() });
    if (!had) this.emit();
  }
  private drop(id: string) {
    this.peers.delete(id);
    this.emit();
  }
  private emit() {
    const list = [this.me, ...[...this.peers.values()].map((v) => v.peer)];
    this.presCbs.forEach((cb) => cb(list));
  }

  send(msg: Msg) {
    this.bc?.postMessage({ k: 'msg', msg });
  }
  onMessage(cb: (m: Msg) => void) {
    this.msgCbs.add(cb);
    return () => this.msgCbs.delete(cb);
  }
  onPresence(cb: (p: Peer[]) => void) {
    this.presCbs.add(cb);
    return () => this.presCbs.delete(cb);
  }
  close() {
    (typeof window !== 'undefined' ? window.clearInterval : clearInterval)(this.timer);
    this.bc?.postMessage({ k: 'bye', id: this.me.id });
    this.bc?.close();
  }
}

/** Supabase Realtime Broadcast + Presence. No database round trips during play. */
class SupabaseTransport implements Transport {
  private ch?: RealtimeChannel;
  private msgCbs = new Set<(m: Msg) => void>();
  private presCbs = new Set<(p: Peer[]) => void>();

  async connect(code: string, me: Peer) {
    const sb = supabase()!;
    const ch = sb.channel(`room:${code}`, {
      config: { broadcast: { self: false, ack: false }, presence: { key: me.id } }
    });
    this.ch = ch;
    ch.on('broadcast', { event: 'm' }, ({ payload }) => this.msgCbs.forEach((cb) => cb(payload as Msg)));
    ch.on('presence', { event: 'sync' }, () => {
      const state = ch.presenceState<{ role: Peer['role'] }>();
      const list = Object.entries(state).map(([id, metas]) => ({ id, role: metas[0]?.role ?? 'player' }));
      this.presCbs.forEach((cb) => cb(list));
    });
    await new Promise<void>((resolve, reject) => {
      ch.subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          void ch.track({ role: me.role });
          resolve();
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          reject(new Error(status));
        }
      });
    });
  }

  send(msg: Msg) {
    void this.ch?.send({ type: 'broadcast', event: 'm', payload: msg });
  }
  onMessage(cb: (m: Msg) => void) {
    this.msgCbs.add(cb);
    return () => this.msgCbs.delete(cb);
  }
  onPresence(cb: (p: Peer[]) => void) {
    this.presCbs.add(cb);
    return () => this.presCbs.delete(cb);
  }
  close() {
    if (this.ch) void supabase()?.removeChannel(this.ch);
  }
}

export function createTransport(): Transport {
  const forceLocal = typeof location !== 'undefined' && new URLSearchParams(location.search).has('local');
  return hasSupabase && !forceLocal ? new SupabaseTransport() : new LocalTransport();
}
