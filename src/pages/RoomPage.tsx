import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useProfile, recordGame } from '../lib/profile';
import { useRoom, type HostInit } from '../games/psych/useRoom';
import { useDecks } from '../lib/decks';
import type { Player, PublicState } from '../games/psych/types';
import { Avatar } from '../components/Avatar';
import { TimerBar } from '../components/TimerBar';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';
import { PSYCH_NAME } from '../config';

export function RoomPage() {
  const { code = '' } = useParams();
  const loc = useLocation();
  const me = useProfile()!;
  const hostInit = (loc.state as { host?: HostInit } | null)?.host;
  const upper = code.toUpperCase();
  const { state, status, notice, offset, isHost, actions } = useRoom(upper, me, hostInit);
  const nav = useNavigate();

  const prevPhase = useRef<string | undefined>(state?.phase);
  const prevLocking = useRef<boolean | undefined>(state?.locking);

  useEffect(() => {
    if (!state) return;

    if (state.locking && !prevLocking.current) {
      sound.timeUp();
    }
    prevLocking.current = state.locking;

    if (state.phase !== prevPhase.current) {
      const oldPhase = prevPhase.current;
      prevPhase.current = state.phase;

      if (state.phase === 'reveal' && oldPhase !== 'reveal') {
        sound.reveal();
        const timer = setTimeout(() => {
          const votedReal = state.reveal?.some((r) => r.isReal && r.voters.includes(me.id));
          const earned = (state.roundDelta?.[me.id] ?? 0) > 0;
          if (votedReal || earned) {
            sound.correct();
          } else {
            const votedFake = state.reveal?.some((r) => !r.isReal && r.voters.includes(me.id));
            if (votedFake) sound.psyched();
          }
        }, 320);
        return () => clearTimeout(timer);
      } else if (state.phase === 'final' && oldPhase !== 'final') {
        sound.win();
      }
    }
  }, [state, me.id]);

  if (status === 'notfound')
    return (
      <Message title="Room not found" body={`No game with code ${upper} is open right now.`} action={() => nav('/psych')} />
    );
  if (status === 'error')
    return <Message title="Connection problem" body="Could not reach the game server. Check your internet." action={() => nav('/psych')} />;
  if (status === 'hostleft')
    return <Message title="Host left" body="The host closed the game." action={() => nav('/psych')} />;
  if (!state) return <main className="screen psych-bg center-all"><div className="spinner" /></main>;

  return (
    <main className="screen psych-bg room">
      <RoomHeader s={state} />
      {state.phase === 'lobby' && <Lobby s={state} me={me.id} isHost={isHost} actions={actions} />}
      {state.phase === 'write' && <Write s={state} me={me.id} offset={offset} notice={notice} actions={actions} />}
      {state.phase === 'vote' && <Vote s={state} me={me.id} offset={offset} notice={notice} actions={actions} />}
      {(state.phase === 'reveal' || state.phase === 'scores') && (
        <Reveal s={state} me={me.id} offset={offset} isHost={isHost} actions={actions} />
      )}
      {state.phase === 'final' && <Final s={state} me={me.id} isHost={isHost} actions={actions} />}
      {state.locking && (
        <div className="lock-banner pop" aria-live="assertive">
          Time&apos;s up!
        </div>
      )}
    </main>
  );
}

type Actions = ReturnType<typeof useRoom>['actions'];

function Message({ title, body, action }: { title: string; body: string; action: () => void }) {
  return (
    <main className="screen psych-bg center-all">
      <div className="sheet-card pop">
        <h2>{title}</h2>
        <p className="muted">{body}</p>
        <button className="btn primary" onClick={action}>
          Back
        </button>
      </div>
    </main>
  );
}

function RoomHeader({ s }: { s: PublicState }) {
  return (
    <header className="topbar">
      <Link to="/psych" className="icon-btn" aria-label="Leave game">
        ‹
      </Link>
      <div className="center">
        <h1 className="title small">{PSYCH_NAME}!</h1>
        {s.phase !== 'lobby' && s.phase !== 'final' && (
          <span className="chip">
            Round {s.round}/{s.totalRounds}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <SoundToggle />
        <span className="code-pill">{s.code}</span>
      </div>
    </header>
  );
}

// ---------- Lobby ----------
function Lobby({ s, me, isHost, actions }: { s: PublicState; me: string; isHost: boolean; actions: Actions }) {
  const decks = useDecks();
  const [copied, setCopied] = useState(false);
  const link = `${location.origin}/psych/room/${s.code}`;
  const active = s.players.filter((p) => p.connected).length;
  const is18 = s.deck.id === 'after-dark';
  const availableDecks = is18 ? decks : decks.filter((d) => d.id !== 'after-dark');

  const toggle18 = () => {
    sound.tap();
    if (is18) {
      const regular = decks.find((d) => d.id !== 'after-dark') ?? decks[0];
      if (regular) actions.changeDeck(regular);
    } else {
      const adult = decks.find((d) => d.id === 'after-dark');
      if (adult) actions.changeDeck(adult);
    }
  };

  const share = async () => {
    sound.tap();
    try {
      if (navigator.share) await navigator.share({ title: PSYCH_NAME, text: `Join my game: ${s.code}`, url: link });
      else {
        await navigator.clipboard.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <section className="panel">
      <div className="code-big" onClick={share}>
        {s.code}
      </div>
      <button className="btn light small" onClick={share}>
        {copied ? 'Link copied!' : 'Invite friends'}
      </button>

      <div className="deck-line" style={{ background: s.deck.color }}>
        <span className="deck-emoji">{s.deck.emoji}</span>
        <strong>{s.deck.name}</strong>
        {isHost && (
          <select
            aria-label="Change deck"
            value={s.deck.id}
            onChange={(e) => {
              const d = decks.find((x) => x.id === e.target.value);
              if (d) {
                sound.select();
                actions.changeDeck(d);
              }
            }}
          >
            {availableDecks.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {isHost && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--color-lab-card)', border: 'var(--border-thick)', borderRadius: 12, boxShadow: 'var(--shadow-retro-sm)', margin: '10px 0' }}>
          <div style={{ textAlign: 'left' }}>
            <strong style={{ fontSize: 16 }}>🔞 18+ Mode</strong>
            <div className="muted" style={{ fontSize: 12 }}>Unlock spicy &amp; cheeky trivia (After Dark deck)</div>
          </div>
          <button
            type="button"
            className={`toggle-switch ${is18 ? 'active' : ''}`}
            onClick={toggle18}
            aria-label="Toggle 18+ Mode"
          >
            <span>{is18 ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      )}

      <h3 className="muted">Players ({active})</h3>
      <ul className="players">
        {s.players.map((p) => (
          <PlayerRow key={p.id} p={p} you={p.id === me} host={p.id === s.hostId} />
        ))}
      </ul>

      {isHost ? (
        <>
          <Settings s={s} actions={actions} />
          <button
            className="btn primary"
            disabled={active < 2}
            onClick={() => {
              sound.submit();
              actions.start();
            }}
          >
            {active < 2 ? 'Waiting for players…' : 'Start game'}
          </button>
        </>
      ) : (
        <div style={{ marginTop: 'auto' }}>
          {is18 && (
            <div className="badge spicy-pill" style={{ margin: '0 auto 12px auto', display: 'inline-block' }}>
              🔞 18+ Mode Active
            </div>
          )}
          <p className="muted center">Waiting for the host to start…</p>
        </div>
      )}
    </section>
  );
}

function Settings({ s, actions }: { s: PublicState; actions: Actions }) {
  const st = s.settings;
  const row = (label: string, value: number, key: 'rounds' | 'writeSecs' | 'voteSecs', opts: number[]) => (
    <label className="setting">
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => {
          sound.select();
          actions.settings({ [key]: Number(e.target.value) });
        }}
      >
        {opts.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="settings">
      {row('Rounds', st.rounds, 'rounds', [3, 5, 8, 10, 12, 15, 20])}
      {row('Write time (s)', st.writeSecs, 'writeSecs', [20, 30, 45, 60, 90])}
      {row('Vote time (s)', st.voteSecs, 'voteSecs', [15, 25, 40, 60])}
    </div>
  );
}

function PlayerRow({ p, you, host, delta }: { p: Player; you?: boolean; host?: boolean; delta?: number }) {
  return (
    <li className={`player ${p.connected ? '' : 'off'}`}>
      <Avatar p={p} size={40} dim={!p.connected} />
      <span className="pname">
        {p.name}
        {you && <em> (you)</em>}
        {host && <em> 👑</em>}
      </span>
      {delta !== undefined && delta > 0 && <span className="delta pop">+{delta}</span>}
      <span className="score">{p.score}</span>
    </li>
  );
}

// ---------- Write ----------
function Write({
  s,
  me,
  offset,
  notice,
  actions
}: {
  s: PublicState;
  me: string;
  offset: number;
  notice: string | null;
  actions: Actions;
}) {
  const [text, setText] = useState('');
  const done = s.submitted.includes(me);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setText('');
  }, [s.round]);
  useEffect(() => {
    if (!done) ref.current?.focus({ preventScroll: true });
  }, [s.round, done]);

  return (
    <section className="panel">
      <TimerBar endsAt={s.phaseEndsAt} total={s.settings.writeSecs} offset={offset} />
      {s.category && <span className="chip">{s.category}</span>}
      <div className="prompt-card pop" key={s.round}>
        {s.prompt}
      </div>

      {done ? (
        <div className="locked pop">
          <strong>Answer locked in ✓</strong>
          <span className="muted">
            {s.submitted.length}/{s.players.filter((p) => p.connected).length} players ready
          </span>
        </div>
      ) : (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            if (!s.locking && text.trim()) {
              sound.submit();
              actions.answer(text);
            }
          }}
        >
          <input
            ref={ref}
            className="input"
            placeholder="Write a convincing fake answer"
            value={text}
            maxLength={80}
            autoComplete="off"
            onChange={(e) => setText(e.target.value)}
          />
          {notice && <p className="error">{notice}</p>}
          <button className="btn primary" disabled={!text.trim() || s.locking}>
            Submit
          </button>
        </form>
      )}
      <Progress s={s} ids={s.submitted} />
    </section>
  );
}

function Progress({ s, ids }: { s: PublicState; ids: string[] }) {
  return (
    <div className="progress">
      {s.players
        .filter((p) => p.connected)
        .map((p) => (
          <span key={p.id} className={`ready ${ids.includes(p.id) ? 'on' : ''}`}>
            <Avatar p={p} size={30} dim={!ids.includes(p.id)} />
          </span>
        ))}
    </div>
  );
}

// ---------- Vote ----------
function Vote({
  s,
  me,
  offset,
  notice,
  actions
}: {
  s: PublicState;
  me: string;
  offset: number;
  notice: string | null;
  actions: Actions;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  useEffect(() => setPicked(null), [s.round]);
  const done = s.voted.includes(me);

  return (
    <section className="panel">
      <TimerBar endsAt={s.phaseEndsAt} total={s.settings.voteSecs} offset={offset} />
      <div className="prompt-card compact">{s.prompt}</div>
      <p className="muted center">{done ? 'Vote locked in ✓' : 'Which one is the real answer?'}</p>
      <div className="options">
        {s.options?.map((o, i) => (
          <button
            key={o.id}
            className={`option pop ${picked === o.id ? 'picked' : ''}`}
            style={{ animationDelay: `${i * 40}ms` }}
            disabled={done || s.locking}
            onClick={() => {
              sound.select();
              setPicked(o.id);
              actions.vote(o.id);
            }}
          >
            {o.text}
          </button>
        ))}
      </div>
      {notice && <p className="error center">{notice}</p>}
      <Progress s={s} ids={s.voted} />
    </section>
  );
}

// ---------- Reveal + scores ----------
function Reveal({
  s,
  me,
  offset,
  isHost,
  actions
}: {
  s: PublicState;
  me: string;
  offset: number;
  isHost: boolean;
  actions: Actions;
}) {
  const byId = useMemo(() => new Map(s.players.map((p) => [p.id, p])), [s.players]);
  const showScores = s.phase === 'scores';
  const sorted = [...s.players].sort((a, b) => b.score - a.score);
  const total = showScores ? 6 : s.settings.revealSecs;

  return (
    <section className="panel">
      <TimerBar endsAt={s.phaseEndsAt} total={total} offset={offset} />
      {!showScores ? (
        <>
          <div className="prompt-card compact">{s.prompt}</div>
          <div className="options">
            {s.reveal?.map((r, i) => (
              <div
                key={r.id}
                className={`option reveal pop ${r.isReal ? 'real' : ''}`}
                style={{ animationDelay: `${i * 140}ms` }}
              >
                <div className="reveal-top">
                  <strong>{r.text}</strong>
                  {r.isReal && <span className="tag">REAL</span>}
                </div>
                <div className="reveal-meta">
                  {!r.isReal && r.authors.length > 0 && (
                    <span>
                      by {r.authors.map((a) => byId.get(a)?.name ?? '?').join(', ')}
                    </span>
                  )}
                  <span className="voters">
                    {r.voters.map((v) => {
                      const p = byId.get(v);
                      return p ? <Avatar key={v} p={p} size={26} /> : null;
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {s.roundDelta?.[me] ? <p className="center gain pop">You earned +{s.roundDelta[me]}</p> : null}
        </>
      ) : (
        <>
          <h2 className="center">Scores</h2>
          <ul className="players">
            {sorted.map((p) => (
              <PlayerRow key={p.id} p={p} you={p.id === me} delta={s.roundDelta?.[p.id]} />
            ))}
          </ul>
        </>
      )}
      {isHost && (
        <button
          className="btn light small"
          onClick={() => {
            sound.tap();
            actions.skip();
          }}
        >
          Skip ›
        </button>
      )}
    </section>
  );
}

// ---------- Final ----------
function Final({ s, me, isHost, actions }: { s: PublicState; me: string; isHost: boolean; actions: Actions }) {
  const sorted = [...s.players].sort((a, b) => b.score - a.score);
  const top = sorted[0]?.score ?? 0;
  const recorded = useRef(false);
  useEffect(() => {
    if (recorded.current) return;
    recorded.current = true;
    const mine = s.players.find((p) => p.id === me);
    if (mine) recordGame(mine.score === top && top > 0, 0);
  }, [me, s.players, top]);

  return (
    <section className="panel">
      <h2 className="center">{sorted[0] ? `${sorted[0].name} wins!` : 'Game over'}</h2>
      <div className="podium">
        {sorted.slice(0, 3).map((p, i) => (
          <div key={p.id} className={`step s${i + 1} pop`} style={{ animationDelay: `${(2 - i) * 250}ms` }}>
            <Avatar p={p} size={i === 0 ? 64 : 52} />
            <strong>{p.name}</strong>
            <span>{p.score}</span>
          </div>
        ))}
      </div>
      <ul className="players">
        {sorted.slice(3).map((p) => (
          <PlayerRow key={p.id} p={p} you={p.id === me} />
        ))}
      </ul>
      {isHost ? (
        <button
          className="btn primary"
          onClick={() => {
            sound.submit();
            actions.playAgain();
          }}
        >
          Play again
        </button>
      ) : (
        <p className="muted center">Waiting for the host…</p>
      )}
      <Link to="/psych" className="btn ghost" onClick={() => sound.tap()}>
        Leave
      </Link>
    </section>
  );
}
