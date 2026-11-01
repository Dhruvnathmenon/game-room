import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useProfile } from '../lib/profile';
import { useImpostorRoom, type HostInit } from '../games/impostor/useImpostorRoom';
import { CATEGORIES } from '../games/impostor/words';
import type { PublicImpostorState } from '../games/impostor/types';
import { Avatar } from '../components/Avatar';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';
import { AnonChat } from '../components/AnonChat';

export function ImpostorRoomPage() {
  const { code = '' } = useParams();
  const loc = useLocation();
  const me = useProfile()!;
  const hostInit = (loc.state as { host?: HostInit } | null)?.host;
  const upper = code.toUpperCase();
  const nav = useNavigate();

  const { state, status, myWord, isHost, actions, chatMsg } = useImpostorRoom(upper, me, hostInit);

  if (status === 'notfound') {
    return <MsgCard title="Room Not Found" body={`No active room found with code ${upper}.`} onBack={() => nav('/impostor')} />;
  }
  if (status === 'error') {
    return <MsgCard title="Connection Problem" body="Could not connect to game server. Check your connection." onBack={() => nav('/impostor')} />;
  }
  if (status === 'hostleft') {
    return <MsgCard title="Host Left" body="The host has closed this room." onBack={() => nav('/impostor')} />;
  }
  if (!state) {
    return (
      <main className="screen impostor-bg center-all">
        <div className="spinner" />
      </main>
    );
  }

  return (
    <main className="screen impostor-bg">
      <header className="topbar">
        <Link to="/impostor" className="icon-btn" aria-label="Leave room" onClick={() => sound.tap()}>
          ‹
        </Link>
        <div className="center">
          <h1 className="title small">🕵️ Undercover</h1>
          {state.phase !== 'lobby' && state.phase !== 'gameover' && (
            <span className="spy-badge">Round {state.round}</span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <SoundToggle />
          <span className="code-pill">{upper}</span>
        </div>
      </header>

      {state.phase === 'lobby' && (
        <OnlineLobby s={state} meId={me.id} isHost={isHost} actions={actions} />
      )}
      {state.phase === 'clues' && (
        <OnlineClues s={state} meId={me.id} myWord={myWord} isHost={isHost} actions={actions} />
      )}
      {state.phase === 'vote' && (
        <OnlineVote s={state} meId={me.id} myWord={myWord} actions={actions} />
      )}
      {state.phase === 'elimination' && (
        <OnlineElimination s={state} isHost={isHost} actions={actions} />
      )}
      {state.phase !== 'lobby' && state.phase !== 'gameover' && (
        <AnonChat onSend={actions.sendChat} incoming={chatMsg} roundKey={state.round} />
      )}
      {state.phase === 'gameover' && (
        <OnlineGameOver s={state} isHost={isHost} actions={actions} />
      )}
    </main>
  );
}

function MsgCard({ title, body, onBack }: { title: string; body: string; onBack: () => void }) {
  return (
    <main className="screen impostor-bg center-all">
      <div className="sheet-card pop">
        <h2>{title}</h2>
        <p className="muted">{body}</p>
        <button className="btn primary" onClick={onBack}>
          Back
        </button>
      </div>
    </main>
  );
}

// =================== 1. ONLINE LOBBY ===================
function OnlineLobby({
  s,
  isHost,
  actions
}: {
  s: PublicImpostorState;
  meId: string;
  isHost: boolean;
  actions: ReturnType<typeof useImpostorRoom>['actions'];
}) {
  const [copied, setCopied] = useState(false);
  const link = `${location.origin}/impostor/room/${s.code}`;
  const connected = s.players.filter((p) => p.connected !== false);
  const total = connected.length;
  const maxImpostors = Math.max(1, total - 1);

  const share = async () => {
    sound.tap();
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Undercover / Impostor', text: `Join my room: ${s.code}`, url: link });
      } else {
        await navigator.clipboard.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }
    } catch {
      /* cancelled */
    }
  };

  return (
    <section className="panel pop">
      <div className="code-big" onClick={share}>
        {s.code}
      </div>
      <button className="btn light small" onClick={share}>
        {copied ? 'Link copied! ✓' : 'Invite Friends'}
      </button>

      <div className="stack">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Players in Room ({total})</h3>
          <span className="muted" style={{ fontSize: 13 }}>Min 3 to start</span>
        </div>

        <ul className="players" style={{ maxHeight: '34dvh' }}>
          {s.players.map((p) => (
            <li key={p.id} className={`player-item ${p.connected === false ? 'off' : ''}`}>
              <Avatar p={p} size={36} dim={p.connected === false} />
              <strong style={{ flex: 1, fontSize: 16 }}>{p.name}</strong>
              {p.id === s.hostId && <span style={{ fontSize: 13, opacity: 0.8 }}>👑 Host</span>}
            </li>
          ))}
        </ul>
      </div>

      {isHost ? (
        <>
          <div className="settings" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 'auto' }}>
            <label className="setting">
              <span>Category</span>
              <select
                value={s.settings.category ?? 'All'}
                onChange={(e) => {
                  sound.select();
                  actions.updateSettings({ category: e.target.value });
                }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="setting">
              <span>Impostors</span>
              <select
                value={s.settings.impostorCount}
                onChange={(e) => {
                  sound.select();
                  actions.updateSettings({ impostorCount: Number(e.target.value) });
                }}
              >
                {Array.from({ length: maxImpostors }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Impostor' : 'Impostors'} ({n} of {total})
                  </option>
                ))}
              </select>
            </label>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--color-lab-card)', border: 'var(--border-thick)', borderRadius: 12, boxShadow: 'var(--shadow-retro-sm)', marginTop: 8 }}>
              <div style={{ textAlign: 'left' }}>
                <strong style={{ fontSize: 16 }}>🔞 18+ Mode</strong>
                <div className="muted" style={{ fontSize: 12 }}>Include cheeky &amp; spicy party words</div>
              </div>
              <button
                type="button"
                className={`toggle-switch ${s.settings.is18Plus ? 'active' : ''}`}
                onClick={() => {
                  sound.tap();
                  actions.updateSettings({ is18Plus: !s.settings.is18Plus });
                }}
                aria-label="Toggle 18+ Mode"
              >
                <span>{s.settings.is18Plus ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

          <button
            className="btn primary"
            disabled={total < 3}
            onClick={() => {
              sound.submit();
              actions.start();
            }}
          >
            {total < 3 ? 'Waiting for 3+ players…' : 'Start Match 🚀'}
          </button>
        </>
      ) : (
        <p className="muted center" style={{ marginTop: 'auto' }}>
          Waiting for the host to start the game…
        </p>
      )}
    </section>
  );
}

// =================== 2. ONLINE CLUES ===================
function OnlineClues({
  s,
  meId,
  myWord,
  isHost,
  actions
}: {
  s: PublicImpostorState;
  meId: string;
  myWord: string | null;
  isHost: boolean;
  actions: ReturnType<typeof useImpostorRoom>['actions'];
}) {
  const [hideWord, setHideWord] = useState(false);
  const activePlayers = s.players.filter((p) => !p.eliminated && p.connected !== false);
  const currentSpeaker = activePlayers[s.activeSpeakerIndex ?? 0] ?? activePlayers[0];
  const isMyTurn = currentSpeaker?.id === meId;

  return (
    <section className="panel pop">
      {/* Private Word Badge */}
      <div
        className="prompt-card compact pop"
        style={{
          background: 'var(--color-lab-card)',
          color: 'var(--color-lab-dark)',
          border: 'var(--border-thick)',
          boxShadow: 'var(--shadow-retro)',
          cursor: 'pointer'
        }}
        onClick={() => setHideWord((v) => !v)}
      >
        <span className="muted" style={{ fontSize: 12, textTransform: 'uppercase' }}>
          Your Secret Word (Tap to {hideWord ? 'show' : 'hide'})
        </span>
        <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--color-lab-teal)', marginTop: 4 }}>
          {hideWord ? '••••••••' : myWord ?? 'Loading…'}
        </div>
      </div>

      <div className={`speaker-spotlight pop ${isMyTurn ? 'my-turn' : ''}`} key={currentSpeaker?.id}>
        <span className="muted" style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>
          Current Speaker
        </span>
        {currentSpeaker && <Avatar p={currentSpeaker} size={64} />}
        <h2 style={{ fontSize: 24 }}>{isMyTurn ? '👉 It is YOUR turn to speak!' : `${currentSpeaker?.name}'s Turn`}</h2>
        <p className="muted" style={{ fontSize: 14 }}>
          Say 1 subtle clue out loud describing your word. Don&apos;t give it away!
        </p>
      </div>

      <div className="stack">
        <h3 className="muted" style={{ fontSize: 13 }}>Speaking Order</h3>
        <ul className="players" style={{ maxHeight: '20dvh' }}>
          {activePlayers.map((p, idx) => {
            const isSpeaking = idx === (s.activeSpeakerIndex ?? 0);
            return (
              <li
                key={p.id}
                className="player-item"
                style={{
                  border: isSpeaking ? '2px solid #38bdf8' : '1px solid transparent',
                  background: isSpeaking ? 'rgba(56, 189, 248, 0.15)' : undefined
                }}
              >
                <Avatar p={p} size={28} />
                <span style={{ flex: 1, fontWeight: isSpeaking ? 900 : 700, fontSize: 15 }}>
                  {p.name}
                  {p.id === meId && <em> (you)</em>}
                </span>
                <span className="muted" style={{ fontSize: 12 }}>#{idx + 1}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {isHost && (
        <div className="stack bottom">
          <button
            className="btn light"
            onClick={() => {
              sound.tap();
              actions.nextSpeaker();
            }}
          >
            Next Speaker ›
          </button>
          <button
            className="btn primary"
            onClick={() => {
              sound.submit();
              actions.startVoting();
            }}
          >
            Start Vote 🗳️
          </button>
        </div>
      )}
    </section>
  );
}

// =================== 3. ONLINE VOTE ===================
function OnlineVote({
  s,
  meId,
  myWord,
  actions
}: {
  s: PublicImpostorState;
  meId: string;
  myWord: string | null;
  actions: ReturnType<typeof useImpostorRoom>['actions'];
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const myPlayer = s.players.find((p) => p.id === meId);
  const isEliminated = myPlayer?.eliminated === true;
  const activePlayers = s.players.filter((p) => !p.eliminated && p.connected !== false);
  const hasVoted = isEliminated || s.voted?.includes(meId) || picked !== null;
  const totalVotes = s.voted?.length ?? 0;

  const handleVote = (targetId: string) => {
    if (hasVoted) return;
    sound.select();
    setPicked(targetId);
    actions.vote(targetId);
  };

  return (
    <section className="panel pop">
      <div className="center">
        <h2 style={{ fontSize: 24 }}>{isEliminated ? '👻 Spectator Mode' : 'Who is the Impostor?'}</h2>
        <p className="muted" style={{ fontSize: 14 }}>
          {isEliminated
            ? 'You were eliminated! You are spectating this vote.'
            : hasVoted
            ? 'Your vote is locked in ✓'
            : 'Vote for who gave the most suspicious clue:'}
        </p>
      </div>

      <div className="candidate-grid">
        {activePlayers.map((p) => {
          const isMe = p.id === meId;
          const isSelected = picked === p.id;
          return (
            <button
              key={p.id}
              type="button"
              disabled={isMe || hasVoted}
              className={`candidate-card ${isSelected ? 'picked' : ''}`}
              onClick={() => handleVote(p.id)}
            >
              <Avatar p={p} size={44} />
              <strong style={{ fontSize: 16 }}>{p.name} {isMe && '(You)'}</strong>
              {isSelected && <span style={{ color: '#ef4444', fontSize: 12, fontWeight: 900 }}>VOTED</span>}
            </button>
          );
        })}
      </div>

      <div className="stack bottom">
        <div className="prompt-card compact">
          <span className="muted" style={{ fontSize: 13 }}>
            Votes cast: {totalVotes} / {activePlayers.length}
          </span>
          <div style={{ fontSize: 14, color: 'var(--color-lab-teal)', marginTop: 4 }}>
            Secret word reminder: <strong>{myWord}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

// =================== 4. ONLINE ELIMINATION ===================
function OnlineElimination({
  s,
  isHost,
  actions
}: {
  s: PublicImpostorState;
  isHost: boolean;
  actions: ReturnType<typeof useImpostorRoom>['actions'];
}) {
  const elim = s.eliminatedPlayer;
  const isImpostor = elim?.role === 'impostor';

  return (
    <section className="panel pop center">
      <span className="chip">Elimination Result</span>

      {elim && (
        <div className={`elim-card pop ${isImpostor ? 'impostor' : 'civilian'}`}>
          <Avatar p={elim} size={76} />
          <h2 style={{ fontSize: 28 }}>{elim.name}</h2>
          <span className={`role-tag ${elim.role}`}>
            {isImpostor ? '🕵️ IMPOSTOR' : '👥 CIVILIAN'}
          </span>
          <p style={{ fontSize: 18, marginTop: 8 }}>
            {elim.name} was eliminated!
          </p>
          <div style={{ fontSize: 24, fontWeight: 900, color: isImpostor ? '#f87171' : '#34d399', margin: '4px 0' }}>
            {isImpostor ? 'They were an IMPOSTOR! 🕵️' : 'They were a CIVILIAN! 👥'}
          </div>
        </div>
      )}

      {isHost ? (
        <div className="stack bottom">
          <button
            className="btn primary"
            onClick={() => {
              sound.submit();
              actions.nextRound();
            }}
          >
            Next Clue Round ›
          </button>
        </div>
      ) : (
        <p className="muted center" style={{ marginTop: 'auto' }}>
          Waiting for the host to continue…
        </p>
      )}
    </section>
  );
}

// =================== 5. ONLINE GAME OVER ===================
function OnlineGameOver({
  s,
  isHost,
  actions
}: {
  s: PublicImpostorState;
  isHost: boolean;
  actions: ReturnType<typeof useImpostorRoom>['actions'];
}) {
  const civWon = s.winner === 'civilians';
  const allPlayers = s.allRolesRevealed ?? s.players;

  return (
    <section className="panel pop center">
      <div style={{ fontSize: 60, margin: '8px 0' }}>{civWon ? '🎉' : '🤫'}</div>
      <h2 style={{ fontSize: 32 }}>{civWon ? 'Civilians Win!' : 'Impostors Win!'}</h2>
      <p className="muted" style={{ fontSize: 15, maxWidth: 360 }}>
        {s.winReason}
      </p>

      <div className="prompt-card compact">
        <div style={{ display: 'flex', justifyContent: 'space-around', gap: 10 }}>
          <div>
            <span className="muted" style={{ fontSize: 12 }}>CIVILIAN WORD</span>
            <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--color-lab-teal)' }}>{s.civilianWord}</div>
          </div>
          <div style={{ width: 2, background: 'var(--color-lab-dark)' }} />
          <div>
            <span className="muted" style={{ fontSize: 12 }}>IMPOSTOR WORD</span>
            <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--color-lab-orange)' }}>{s.impostorWord}</div>
          </div>
        </div>
      </div>

      <div className="stack" style={{ textAlign: 'left', width: '100%' }}>
        <h3 className="muted" style={{ fontSize: 14 }}>All Roles Revealed:</h3>
        <ul className="players" style={{ maxHeight: '24dvh' }}>
          {allPlayers.map((p) => {
            const role = 'role' in p ? (p.role as string) : 'civilian';
            const word = 'word' in p ? (p.word as string) : '';
            return (
              <li key={p.id} className="player-item">
                <Avatar p={p} size={32} />
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <strong>{p.name}</strong>
                  {word && <div style={{ fontSize: 13, color: '#94a3b8' }}>Word: &ldquo;{word}&rdquo;</div>}
                </div>
                <span className={`role-tag ${role}`}>{role}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {isHost ? (
        <div className="stack bottom">
          <button
            className="btn primary"
            onClick={() => {
              sound.submit();
              actions.playAgain();
            }}
          >
            Play Again (New Words) 🔁
          </button>
          <Link to="/impostor" className="btn ghost" onClick={() => sound.tap()}>
            Back to Impostor Home
          </Link>
        </div>
      ) : (
        <div className="stack bottom">
          <p className="muted center">Waiting for the host to restart…</p>
          <Link to="/impostor" className="btn ghost" onClick={() => sound.tap()}>
            Leave Game
          </Link>
        </div>
      )}
    </section>
  );
}
