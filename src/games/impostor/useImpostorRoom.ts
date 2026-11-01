import { useCallback, useEffect, useRef, useState } from 'react';
import { createTransport, type Msg, type Peer, type Transport } from '../../lib/transport';
import { ImpostorEngine } from './engine';
import type { ImpostorSettings, PublicImpostorState } from './types';
import type { Profile } from '../psych/types';
import { registerRoomInLobby, updateRoomInLobby, unregisterRoom } from '../../lib/lobby';
import { type ChatMsg, parseChatMsg } from '../../components/AnonChat';

export type RoomStatus = 'connecting' | 'joined' | 'notfound' | 'error' | 'hostleft';

export interface HostInit {
  settings?: Partial<ImpostorSettings>;
}

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const newImpostorCode = () =>
  Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');

export function useImpostorRoom(code: string, me: Profile, hostInit?: HostInit) {
  const [state, setState] = useState<PublicImpostorState | null>(null);
  const [status, setStatus] = useState<RoomStatus>('connecting');
  const [myWord, setMyWord] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [chatMsg, setChatMsg] = useState<ChatMsg | undefined>();

  const tx = useRef<Transport | null>(null);
  const engine = useRef<ImpostorEngine | null>(null);
  const isHost = Boolean(hostInit);
  const meRef = useRef(me);
  meRef.current = me;
  const lastSnapshotRef = useRef<PublicImpostorState | null>(null);

  useEffect(() => {
    const t = createTransport();
    tx.current = t;
    let dead = false;
    const unsubs: (() => void)[] = [];
    const timers: ReturnType<typeof setInterval>[] = [];

    const applyState = (s: PublicImpostorState) => {
      if (s.serverNow) setOffset(s.serverNow - Date.now());
      setState(s);
      lastSnapshotRef.current = s;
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
        let latest: PublicImpostorState | undefined;
        let flushTimer: ReturnType<typeof setTimeout> | undefined;

        const broadcastSecretWords = (eng: ImpostorEngine) => {
          for (const p of eng.getPlayers()) {
            const word = eng.getPrivateWord(p.id);
            if (word) {
              if (p.id === me.id) {
                setMyWord(word);
              } else {
                t.send({ t: 'secret_word', from: me.id, to: p.id, word });
              }
            }
          }
        };

        const eng = new ImpostorEngine(
          'online',
          (s) => {
            applyState(s);
            updateRoomInLobby({ playerCount: s.players.filter((p) => p.connected !== false).length, phase: s.phase });
            latest = s;
            if (!flushTimer) {
              flushTimer = setTimeout(() => {
                flushTimer = undefined;
                if (latest) t.send({ t: 'impostor_state', from: me.id, s: latest });
              }, 80);
            }
          },
          hostInit.settings,
          code,
          me.id
        );

        engine.current = eng;
        eng.join(me);
        setStatus('joined');

        // Register in global lobby browser
        registerRoomInLobby({ code, game: 'impostor', hostName: me.name, hostAvatar: me.avatar, playerCount: 1, phase: 'lobby', createdAt: Date.now() });

        unsubs.push(
          t.onMessage((m: Msg) => {
            if (m.to && m.to !== me.id) return;
            const from = m.from;

            if (m.t === 'chat') { /* forwarded to all */ t.send(m); return; }
            if (m.t === 'join') {
              eng.join(m.profile as Profile);
              // If match is active, resend this player's private word
              const w = eng.getPrivateWord(from);
              if (w) t.send({ t: 'secret_word', from: me.id, to: from, word: w });
            } else if (m.t === 'leave') {
              eng.leave(from);
            } else if (m.t === 'vote') {
              eng.submitVote(from, String(m.targetId ?? ''));
            } else if (m.t === 'update_settings') {
              eng.updateSettings(m.patch as Partial<ImpostorSettings>);
            } else if (m.t === 'sync') {
              t.send({ t: 'impostor_state', from: me.id, s: eng.snapshot() });
              const w = eng.getPrivateWord(from);
              if (w) t.send({ t: 'secret_word', from: me.id, to: from, word: w });
            } else if (m.t === 'chat') {
              const cm = parseChatMsg(m); if (cm) setChatMsg(cm);
              t.send(m); // relay to all guests
            }
          })
        );

        unsubs.push(
          t.onPresence((peers) => {
            eng.setConnected(new Set(peers.map((p) => p.id)));
          })
        );

        // Heartbeat
        timers.push(
          setInterval(() => {
            t.send({ t: 'impostor_state', from: me.id, s: eng.snapshot() });
          }, 3000)
        );

        // Monkey-patch startMatch & nextRound so host distributes private words
        const origStart = eng.startMatch.bind(eng);
        eng.startMatch = () => {
          origStart();
          broadcastSecretWords(eng);
        };

        return;
      }

      // ---- Player (guest) path ----
      let hostSeen = false;
      let gotState = false;

      unsubs.push(
        t.onMessage((m: Msg) => {
          if (m.to && m.to !== meRef.current.id) return;

          if (m.t === 'impostor_state') {
            gotState = true;
            applyState(m.s as PublicImpostorState);
            setStatus('joined');
            // Persist last room for rejoin
            try { sessionStorage.setItem('lastRoom', location.pathname); } catch { /* ignore */ }
          } else if (m.t === 'secret_word') {
            setMyWord(String(m.word ?? ''));
          } else if (m.t === 'chat') {
            const cm = parseChatMsg(m);
            if (cm) setChatMsg(cm);
          }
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

  const send = useCallback(
    (msg: Omit<Msg, 'from'>) => tx.current?.send({ ...msg, from: meRef.current.id } as Msg),
    []
  );

  const actions = {
    start: () => engine.current?.startMatch(),
    nextSpeaker: () => engine.current?.nextSpeaker(),
    startVoting: () => engine.current?.startVoting(),
    vote: (targetId: string) => {
      if (isHost) {
        engine.current?.submitVote(me.id, targetId);
      } else {
        send({ t: 'vote', targetId });
      }
    },
    directEliminate: (targetId: string) => engine.current?.directEliminate(targetId),
    nextRound: () => engine.current?.nextRound(),
    playAgain: () => engine.current?.startMatch(),
    updateSettings: (patch: Partial<ImpostorSettings>) => engine.current?.updateSettings(patch),
    sendChat: (alias: string, text: string) => {
      const msg: Msg = { t: 'chat', from: me.id, alias, text, msgId: `${Date.now()}-${Math.random()}` };
      if (isHost) { const cm = parseChatMsg(msg); if (cm) setChatMsg(cm); tx.current?.send(msg); }
      else send({ t: 'chat', alias, text, msgId: msg.msgId });
    }
  };

  return { state, status, myWord, offset, isHost, actions, chatMsg };
}
