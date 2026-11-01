import { useCallback, useEffect, useRef, useState } from 'react';
import { registerRoomInLobby, updateRoomInLobby, unregisterRoom } from '../../lib/lobby';
import { createTransport, type Msg, type Peer, type Transport } from '../../lib/transport';
import { fetchQuestions } from '../../lib/decks';
import { PsychEngine } from './engine';
import type { DeckInfo, Profile, PublicState, Question, Settings } from './types';
import { DEFAULT_SETTINGS } from './types';

export type RoomStatus = 'connecting' | 'joined' | 'notfound' | 'error' | 'hostleft';

export interface HostInit {
  deck: DeckInfo;
  settings?: Partial<Settings>;
}

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const newCode = () =>
  Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');

export function useRoom(code: string, me: Profile, hostInit?: HostInit) {
  const [state, setState] = useState<PublicState | null>(null);
  const [status, setStatus] = useState<RoomStatus>('connecting');
  const [notice, setNotice] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const tx = useRef<Transport | null>(null);
  const engine = useRef<PsychEngine | null>(null);
  const warm = useRef<((deckId: string) => void) | null>(null);
  const isHost = Boolean(hostInit);
  const meRef = useRef(me);
  meRef.current = me;

  useEffect(() => {
    const t = createTransport();
    tx.current = t;
    let dead = false;
    const unsubs: (() => void)[] = [];
    const timers: ReturnType<typeof setInterval>[] = [];

    const applyState = (s: PublicState) => {
      setOffset(s.serverNow - Date.now());
      setState(s);
    };

    const run = async () => {
      const peer: Peer = { id: me.id, role: isHost ? 'host' : 'player' };
      try {
        await t.connect(code, peer);
      } catch {
        if (!dead) setStatus('error');
        return;
      }
      if (dead) return;

      if (hostInit) {
        // Warm the question pool while the lobby fills so "Start" is instant.
        let latest: PublicState | undefined;
        let flushTimer: ReturnType<typeof setTimeout> | undefined;
        const pools = new Map<string, Promise<Question[]>>();
        const pool = (deckId: string) => {
          if (!pools.has(deckId)) pools.set(deckId, fetchQuestions(deckId, 30));
          return pools.get(deckId)!;
        };
        warm.current = (deckId) => void pool(deckId);
        warm.current(hostInit.deck.id);
        const eng = new PsychEngine(
          code,
          me.id,
          hostInit.deck,
          { ...DEFAULT_SETTINGS, ...hostInit.settings },
          async (n, deckId) => (await pool(deckId)).slice(0, n),
          (s) => {
            applyState(s);
            updateRoomInLobby({ playerCount: s.players.filter((p) => p.connected !== false).length, phase: s.phase });
            // Coalesce bursts (e.g. 30 players voting at once) into one broadcast per ~80ms.
            latest = s;
            if (!flushTimer)
              flushTimer = setTimeout(() => {
                flushTimer = undefined;
                if (latest) t.send({ t: 'state', from: me.id, s: latest });
              }, 80);
          }
        );
        engine.current = eng;
        eng.join(me);
        setStatus('joined');
        registerRoomInLobby({ code, game: 'psych', hostName: me.name, hostAvatar: me.avatar, playerCount: 1, phase: 'lobby', createdAt: Date.now() });

        unsubs.push(
          t.onMessage((m: Msg) => {
            if (m.to && m.to !== me.id) return;
            const from = m.from;
            if (m.t === 'join') eng.join(m.profile as Profile);
            else if (m.t === 'leave') eng.leave(from);
            else if (m.t === 'answer') {
              const r = eng.submit(from, String(m.text ?? ''));
              if (!r.ok) t.send({ t: 'reject', from: me.id, to: from, reason: r.reason });
            } else if (m.t === 'vote') {
              const r = eng.vote(from, String(m.option ?? ''));
              if (!r.ok) t.send({ t: 'reject', from: me.id, to: from, reason: r.reason });
            } else if (m.t === 'sync') t.send({ t: 'state', from: me.id, s: eng.snapshot() });
          })
        );
        unsubs.push(
          t.onPresence((peers) => {
            eng.setConnected(new Set(peers.map((p) => p.id)));
          })
        );
        // Heartbeat: heals any dropped packet and keeps every client's clock offset fresh.
        timers.push(setInterval(() => t.send({ t: 'state', from: me.id, s: eng.snapshot() }), 3000));
        return;
      }

      // ---- player path ----
      let hostSeen = false;
      let gotState = false;
      unsubs.push(
        t.onMessage((m: Msg) => {
          if (m.to && m.to !== meRef.current.id) return;
          if (m.t === 'state') {
            gotState = true;
            applyState(m.s as PublicState);
            setStatus('joined');
          } else if (m.t === 'reject') setNotice(String(m.reason));
        })
      );
      unsubs.push(
        t.onPresence((peers) => {
          const hostHere = peers.some((p) => p.role === 'host');
          if (hostHere && !hostSeen) {
            hostSeen = true;
            t.send({ t: 'join', from: meRef.current.id, profile: meRef.current });
          }
          if (!hostHere && hostSeen && gotState) setStatus('hostleft');
        })
      );
      // Retry join until the host answers; give up after a few seconds.
      const started = Date.now();
      const retry = setInterval(() => {
        if (gotState) return;
        if (hostSeen) t.send({ t: 'join', from: meRef.current.id, profile: meRef.current });
        else if (Date.now() - started > 4000) setStatus((s) => (s === 'connecting' ? 'notfound' : s));
      }, 1000);
      timers.push(retry);
    };

    void run();
    return () => {
      dead = true;
      timers.forEach(clearInterval);
      unsubs.forEach((u) => u());
      if (!isHost) t.send({ t: 'leave', from: me.id });
      else unregisterRoom();
      engine.current?.close();
      engine.current = null;
      t.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, me.id]);

  const send = useCallback((msg: Omit<Msg, 'from'>) => tx.current?.send({ ...msg, from: meRef.current.id } as Msg), []);

  const actions = {
    answer: (text: string) => {
      setNotice(null);
      if (isHost) {
        const r = engine.current?.submit(me.id, text);
        if (r && !r.ok) setNotice(r.reason);
      } else send({ t: 'answer', text });
    },
    vote: (option: string) => {
      setNotice(null);
      if (isHost) {
        const r = engine.current?.vote(me.id, option);
        if (r && !r.ok) setNotice(r.reason);
      } else send({ t: 'vote', option });
    },
    start: () => void engine.current?.start(),
    skip: () => engine.current?.skip(),
    playAgain: () => engine.current?.playAgain(),
    settings: (patch: Partial<Settings>) => engine.current?.updateSettings(patch),
    changeDeck: (deck: DeckInfo) => {
      engine.current?.updateSettings({}, deck);
      warm.current?.(deck.id);
    },
    clearNotice: () => setNotice(null)
  };

  return { state, status, notice, offset, isHost, actions };
}
