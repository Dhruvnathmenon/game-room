import { useCallback, useEffect, useRef, useState } from 'react';
import { createTransport, type Msg, type Peer, type Transport } from '../../lib/transport';
import { RolecallEngine } from './engine';
import type { PlayerMatchSubmission, PublicRolecallState } from './types';
import type { Profile } from '../psych/types';
import { registerRoomInLobby, updateRoomInLobby, unregisterRoom } from '../../lib/lobby';
import { type ChatMsg, parseChatMsg } from '../../components/AnonChat';

export type RolecallRoomStatus = 'connecting' | 'joined' | 'notfound' | 'error' | 'hostleft';

export interface RolecallHostInit {
  totalRounds?: number;
}

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const newRolecallCode = () =>
  Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');

export function useRolecallRoom(code: string, me: Profile, hostInit?: RolecallHostInit) {
  const [state, setState] = useState<PublicRolecallState | null>(null);
  const [status, setStatus] = useState<RolecallRoomStatus>('connecting');
  const [offset, setOffset] = useState(0);
  const [chatMsg, setChatMsg] = useState<ChatMsg | undefined>();

  const tx = useRef<Transport | null>(null);
  const engine = useRef<RolecallEngine | null>(null);
  const isHost = Boolean(hostInit);
  const meRef = useRef(me);
  meRef.current = me;

  useEffect(() => {
    const t = createTransport();
    tx.current = t;
    let dead = false;
    const unsubs: (() => void)[] = [];
    const timers: ReturnType<typeof setInterval>[] = [];

    const applyState = (s: PublicRolecallState) => {
      if (s.serverNow) setOffset(s.serverNow - Date.now());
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
        let latest: PublicRolecallState | undefined;
        let flushTimer: ReturnType<typeof setTimeout> | undefined;

        const eng = new RolecallEngine(
          'online',
          code,
          me.id,
          (s) => {
            applyState(s);
            updateRoomInLobby({ playerCount: s.players.filter((p) => p.connected !== false).length, phase: s.phase });
            latest = s;
            if (!flushTimer) {
              flushTimer = setTimeout(() => {
                flushTimer = undefined;
                if (latest) t.send({ t: 'rolecall_state', from: me.id, s: latest });
              }, 80);
            }
          }
        );

        engine.current = eng;
        eng.join(me);
        setStatus('joined');

        registerRoomInLobby({ code, game: 'rolecall', hostName: me.name, hostAvatar: me.avatar, playerCount: 1, phase: 'lobby', createdAt: Date.now() });

        unsubs.push(
          t.onMessage((m: Msg) => {
            if (m.to && m.to !== me.id) return;
            const from = m.from;

            if (m.t === 'join') {
              eng.join(m.profile as Profile);
            } else if (m.t === 'leave') {
              eng.leave(from);
            } else if (m.t === 'submit_matches') {
              eng.submitMatches(from, m.matches as PlayerMatchSubmission);
            } else if (m.t === 'tie_vote') {
              eng.submitTieBreakerVote(from, String(m.candidateId ?? ''));
            } else if (m.t === 'settings') {
              eng.updateSettings(m.settings as { is18Plus?: boolean });
            } else if (m.t === 'chat') {
              const cm = parseChatMsg(m); if (cm) setChatMsg(cm);
              t.send(m); // relay to all guests
            } else if (m.t === 'sync') {
              t.send({ t: 'rolecall_state', from: me.id, s: eng.snapshot() });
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
            t.send({ t: 'rolecall_state', from: me.id, s: eng.snapshot() });
          }, 3000)
        );

        return;
      }

      // Guest Player path
      let hostSeen = false;
      let gotState = false;

      unsubs.push(
        t.onMessage((m: Msg) => {
          if (m.to && m.to !== meRef.current.id) return;

          if (m.t === 'rolecall_state') {
            gotState = true;
            applyState(m.s as PublicRolecallState);
            setStatus('joined');
            try { sessionStorage.setItem('lastRoom', location.pathname); } catch { /* ignore */ }
          } else if (m.t === 'chat') {
            const cm = parseChatMsg(m); if (cm) setChatMsg(cm);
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
    startMatch: () => engine.current?.startMatch(),
    submitMatches: (matches: PlayerMatchSubmission) => {
      if (isHost) {
        engine.current?.submitMatches(me.id, matches);
      } else {
        send({ t: 'submit_matches', matches });
      }
    },
    nextReveal: () => engine.current?.nextReveal(),
    submitTieBreakerVote: (candidateId: string) => {
      if (isHost) {
        engine.current?.submitTieBreakerVote(me.id, candidateId);
      } else {
        send({ t: 'tie_vote', candidateId });
      }
    },
    updateSettings: (settings: { is18Plus?: boolean }) => {
      if (isHost) {
        engine.current?.updateSettings(settings);
      } else {
        send({ t: 'settings', settings });
      }
    },
    advanceToNextRound: () => engine.current?.advanceToNextRound(),
    playAgain: () => engine.current?.startMatch(),
    sendChat: (alias: string, text: string) => {
      const msg: Msg = { t: 'chat', from: me.id, alias, text, msgId: `${Date.now()}-${Math.random()}` };
      if (isHost) { const cm = parseChatMsg(msg); if (cm) setChatMsg(cm); tx.current?.send(msg); }
      else send({ t: 'chat', alias, text, msgId: msg.msgId });
    }
  };

  return { state, status, offset, isHost, actions, chatMsg };
}
