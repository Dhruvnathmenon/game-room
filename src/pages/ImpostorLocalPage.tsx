import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ImpostorEngine } from '../games/impostor/engine';
import type { ImpostorPlayer, PublicImpostorState } from '../games/impostor/types';
import { CATEGORIES } from '../games/impostor/words';
import { Avatar } from '../components/Avatar';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';
import { AVATARS, COLORS } from '../lib/profile';

const INITIAL_PLAYERS: ImpostorPlayer[] = [
  { id: 'p1', name: 'Alex', avatar: AVATARS[0], color: COLORS[0], role: 'civilian', word: '', eliminated: false },
  { id: 'p2', name: 'Sam', avatar: AVATARS[1], color: COLORS[1], role: 'civilian', word: '', eliminated: false },
  { id: 'p3', name: 'Jordan', avatar: AVATARS[2], color: COLORS[2], role: 'civilian', word: '', eliminated: false },
  { id: 'p4', name: 'Taylor', avatar: AVATARS[3], color: COLORS[3], role: 'civilian', word: '', eliminated: false }
];

export function ImpostorLocalPage() {
  const [engineState, setEngineState] = useState<PublicImpostorState | null>(null);

  // Engine instance initialized once
  const engineRef = useRef<ImpostorEngine | null>(null);
  if (!engineRef.current) {
    const eng = new ImpostorEngine('local', (s) => setEngineState(s));
    eng.setPlayers(INITIAL_PLAYERS);
    engineRef.current = eng;
  }
  const engine = engineRef.current;
  const s = engineState || engine.snapshot();

  return (
    <main className="screen impostor-bg">
      <header className="topbar">
        <Link to="/impostor" className="icon-btn" aria-label="Back" onClick={() => sound.tap()}>
          ‹
        </Link>
        <div className="center">
          <h1 className="title small">🕵️ Impostor</h1>
          <span className="spy-badge">Pass &amp; Play</span>
        </div>
        <SoundToggle />
      </header>

      {s.phase === 'lobby' && <LobbyView engine={engine} s={s} />}
      {s.phase === 'pass_reveal' && <PassRevealView engine={engine} s={s} />}
      {s.phase === 'clues' && <CluesView engine={engine} s={s} />}
      {s.phase === 'vote' && <VoteView engine={engine} s={s} />}
      {s.phase === 'elimination' && <EliminationView engine={engine} s={s} />}
      {s.phase === 'gameover' && <GameOverView engine={engine} s={s} />}
    </main>
  );
}

// =================== 1. LOBBY & SETUP ===================
function LobbyView({ engine, s }: { engine: ImpostorEngine; s: PublicImpostorState }) {
  const players = engine.getPlayers();
  const [newName, setNewName] = useState('');
  const total = players.length;

  const maxImpostors = Math.max(1, total - 1);

  const addPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newName.trim();
    if (!clean || total >= 16) return;
    const nextIdx = total;
    const avatar = AVATARS[nextIdx % AVATARS.length];
    const color = COLORS[nextIdx % COLORS.length];
    const newPlayer: ImpostorPlayer = {
      id: `p_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: clean,
      avatar,
      color,
      role: 'civilian',
      word: '',
      eliminated: false
    };
    sound.tap();
    engine.setPlayers([...players, newPlayer]);
    setNewName('');
  };

  const removePlayer = (id: string) => {
    if (players.length <= 3) return;
    sound.tap();
    engine.setPlayers(players.filter((p) => p.id !== id));
  };

  return (
    <section className="panel pop">
      <div className="prompt-card compact">
        <h2 style={{ fontSize: 20 }}>Local Pass &amp; Play</h2>
        <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>
          Play on one phone! Pass the device around to secretly view your word, give clues out loud, and hunt the impostor.
        </p>
      </div>

      <div className="stack">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Players ({total})</h3>
          <span className="muted" style={{ fontSize: 13 }}>Min 3 · Max 16</span>
        </div>

        <ul className="players" style={{ maxHeight: '32dvh' }}>
          {players.map((p) => (
            <li key={p.id} className="player-item">
              <Avatar p={p} size={36} />
              <strong style={{ flex: 1, fontSize: 16 }}>{p.name}</strong>
              {players.length > 3 && (
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 34, height: 34, fontSize: 18, background: 'rgba(255,255,255,0.1)', color: '#ff5f6d' }}
                  onClick={() => removePlayer(p.id)}
                  aria-label={`Remove ${p.name}`}
                >
                  ✕
                </button>
              )}
            </li>
          ))}
        </ul>

        {total < 16 && (
          <form onSubmit={addPlayer} style={{ display: 'flex', gap: 8 }}>
            <input
              className="input"
              placeholder="Add friend's name"
              value={newName}
              maxLength={12}
              onChange={(e) => setNewName(e.target.value)}
              style={{ fontSize: 16, padding: '10px 14px' }}
            />
            <button className="btn primary small" disabled={!newName.trim()} type="submit">
              + Add
            </button>
          </form>
        )}
      </div>

      <div className="settings" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 'auto' }}>
        <label className="setting">
          <span>Category</span>
          <select
            value={s.settings.category ?? 'All'}
            onChange={(e) => {
              sound.select();
              engine.updateSettings({ category: e.target.value });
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
              engine.updateSettings({ impostorCount: Number(e.target.value) });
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
              engine.updateSettings({ is18Plus: !s.settings.is18Plus });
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
          engine.startMatch();
        }}
      >
        Start Match 🚀
      </button>
    </section>
  );
}

// =================== 2. PASS & REVEAL ===================
function PassRevealView({ engine, s }: { engine: ImpostorEngine; s: PublicImpostorState }) {
  const currentIndex = s.currentRevealIndex ?? 0;
  const player = engine.getRevealPlayer(currentIndex);
  const [revealed, setRevealed] = useState(false);
  const total = s.players.length;

  if (!player) return null;

  const handleNext = () => {
    sound.tap();
    setRevealed(false);
    engine.nextReveal();
  };

  const startHold = () => {
    sound.tap();
    setRevealed(true);
  };

  const endHold = () => {
    setRevealed(false);
  };

  return (
    <section className="panel pop center" key={player.id}>
      <span className="chip">
        Player {currentIndex + 1} of {total}
      </span>

      <div className={`secret-card ${revealed ? 'revealed' : ''}`}>
        <Avatar p={player} size={76} />
        <h2 style={{ fontSize: 26, letterSpacing: 0.5 }}>Pass to {player.name}</h2>
        <p className="muted" style={{ fontSize: 15 }}>
          {revealed
            ? 'Keep holding to view · Release to hide!'
            : `Hand the phone to ${player.name}. No one else look!`}
        </p>

        {revealed ? (
          <div className="secret-word pop" style={{ margin: '14px 0' }}>
            {player.word}
          </div>
        ) : (
          <div style={{ height: 60, display: 'grid', placeItems: 'center', opacity: 0.6 }}>
            <span style={{ fontSize: 34 }}>🔒</span>
            <span style={{ fontSize: 13, marginTop: 4 }}>Word Hidden</span>
          </div>
        )}
      </div>

      <div className="stack bottom">
        <button
          type="button"
          className={`hold-btn ${revealed ? 'holding' : ''}`}
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
          onPointerCancel={endHold}
          onContextMenu={(e) => e.preventDefault()}
          style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'none' }}
        >
          <span>{revealed ? '👀 RELEASE TO HIDE' : '👆 HOLD TO REVEAL WORD'}</span>
        </button>

        <button className="btn light" onClick={handleNext}>
          {currentIndex + 1 < total
            ? `Next: Pass to ${s.players[currentIndex + 1]?.name} ›`
            : 'All Players Ready! Start Clues ›'}
        </button>
      </div>
    </section>
  );
}

// =================== 3. CLUES & DISCUSSION ===================
function CluesView({ engine, s }: { engine: ImpostorEngine; s: PublicImpostorState }) {
  const activePlayers = engine.getActivePlayers();
  const currentSpeaker = activePlayers[s.activeSpeakerIndex ?? 0] ?? activePlayers[0];

  return (
    <section className="panel pop">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="chip">Round {s.round}: Clues</span>
        <span className="muted" style={{ fontSize: 13 }}>
          {activePlayers.length} players alive
        </span>
      </div>

      <div className="speaker-spotlight pop" key={currentSpeaker?.id}>
        <span className="muted" style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>
          Current Speaker
        </span>
        {currentSpeaker && <Avatar p={currentSpeaker} size={68} />}
        <h2 style={{ fontSize: 26 }}>{currentSpeaker?.name}&apos;s Turn!</h2>
        <p className="muted" style={{ fontSize: 15, maxWidth: 320 }}>
          Say <strong>one clue</strong> out loud describing your word. Be subtle so the impostor can&apos;t figure it out!
        </p>
      </div>

      <div className="stack">
        <h3 className="muted" style={{ fontSize: 14 }}>Speaking Order</h3>
        <ul className="players" style={{ maxHeight: '22dvh' }}>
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
                <Avatar p={p} size={32} />
                <span style={{ flex: 1, fontWeight: isSpeaking ? 900 : 700 }}>
                  {p.name}
                  {isSpeaking && <em style={{ fontStyle: 'normal', color: '#38bdf8' }}> (speaking)</em>}
                </span>
                <span className="muted" style={{ fontSize: 13 }}>
                  #{idx + 1}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="stack bottom">
        <button
          className="btn light"
          onClick={() => {
            sound.tap();
            engine.nextSpeaker();
          }}
        >
          Next Speaker ›
        </button>
        <button
          className="btn primary"
          onClick={() => {
            sound.submit();
            engine.startVoting();
          }}
        >
          Start Vote 🗳️
        </button>
      </div>
    </section>
  );
}

// =================== 4. VOTING ===================
function VoteView({ engine, s }: { engine: ImpostorEngine; s: PublicImpostorState }) {
  const activePlayers = engine.getActivePlayers();
  const [voteMode, setVoteMode] = useState<'secret' | 'group'>('secret');
  const [pickedTarget, setPickedTarget] = useState<string | null>(null);

  // For secret pass-and-vote
  const voterIndex = s.currentVoteIndex ?? 0;
  const currentVoter = activePlayers[voterIndex] ?? activePlayers[0];

  const handleCastSecretVote = () => {
    if (!pickedTarget || !currentVoter) return;
    sound.submit();
    const target = pickedTarget;
    setPickedTarget(null);
    engine.submitVote(currentVoter.id, target);
  };

  const handleGroupEliminate = (targetId: string) => {
    sound.timeUp();
    engine.directEliminate(targetId);
  };

  return (
    <section className="panel pop">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="chip">Voting Phase</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className={`btn small ${voteMode === 'secret' ? 'primary' : 'ghost'}`}
            style={{ fontSize: 12, padding: '4px 10px', minHeight: 32 }}
            onClick={() => setVoteMode('secret')}
          >
            Pass &amp; Vote
          </button>
          <button
            className={`btn small ${voteMode === 'group' ? 'primary' : 'ghost'}`}
            style={{ fontSize: 12, padding: '4px 10px', minHeight: 32 }}
            onClick={() => setVoteMode('group')}
          >
            Group Vote
          </button>
        </div>
      </div>

      {voteMode === 'secret' ? (
        <>
          <div className="center">
            <h2 style={{ fontSize: 22 }}>Pass phone to {currentVoter?.name}</h2>
            <p className="muted" style={{ fontSize: 14 }}>
              Vote {voterIndex + 1} of {activePlayers.length}: Who do you suspect?
            </p>
          </div>

          <div className="candidate-grid">
            {activePlayers
              .filter((p) => p.id !== currentVoter?.id)
              .map((p) => (
                <div
                  key={p.id}
                  className={`candidate-card ${pickedTarget === p.id ? 'picked' : ''}`}
                  onClick={() => {
                    sound.select();
                    setPickedTarget(p.id);
                  }}
                >
                  <Avatar p={p} size={44} />
                  <strong style={{ fontSize: 16 }}>{p.name}</strong>
                  {pickedTarget === p.id && <span style={{ color: '#ef4444', fontSize: 12, fontWeight: 900 }}>VOTED</span>}
                </div>
              ))}
          </div>

          <button
            className="btn primary"
            style={{ marginTop: 'auto' }}
            disabled={!pickedTarget}
            onClick={handleCastSecretVote}
          >
            Confirm Vote ✓
          </button>
        </>
      ) : (
        <>
          <div className="center">
            <h2 style={{ fontSize: 22 }}>Group Decision</h2>
            <p className="muted" style={{ fontSize: 14 }}>
              Discuss and point! Tap the player everyone agreed to eliminate:
            </p>
          </div>

          <div className="candidate-grid">
            {activePlayers.map((p) => (
              <div
                key={p.id}
                className="candidate-card"
                onClick={() => handleGroupEliminate(p.id)}
              >
                <Avatar p={p} size={44} />
                <strong style={{ fontSize: 16 }}>{p.name}</strong>
                <span style={{ fontSize: 12, opacity: 0.7 }}>Tap to eliminate</span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

// =================== 5. ELIMINATION REVEAL ===================
function EliminationView({ engine, s }: { engine: ImpostorEngine; s: PublicImpostorState }) {
  const elim = s.eliminatedPlayer;
  const isImpostor = elim?.role === 'impostor';

  return (
    <section className="panel pop center">
      <span className="chip">Elimination</span>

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

      <div className="stack bottom">
        <p className="muted">
          The game is not over yet! Impostors are still hiding among the group.
        </p>
        <button
          className="btn primary"
          onClick={() => {
            sound.submit();
            engine.nextRound();
          }}
        >
          Next Clue Round ›
        </button>
      </div>
    </section>
  );
}

// =================== 6. GAME OVER ===================
function GameOverView({ engine, s }: { engine: ImpostorEngine; s: PublicImpostorState }) {
  const civWon = s.winner === 'civilians';
  const allPlayers = s.allRolesRevealed ?? engine.getPlayers();

  return (
    <section className="panel pop center">
      <div style={{ fontSize: 64, margin: '8px 0' }}>{civWon ? '🎉' : '🤫'}</div>
      <h2 style={{ fontSize: 32, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
        {civWon ? 'Civilians Win!' : 'Impostors Win!'}
      </h2>
      <p className="muted" style={{ fontSize: 16, maxWidth: 360 }}>
        {s.winReason}
      </p>

      <div className="prompt-card compact">
        <div style={{ display: 'flex', justifyContent: 'space-around', gap: 10 }}>
          <div>
            <span className="muted" style={{ fontSize: 12 }}>CIVILIAN WORD</span>
            <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--color-lab-teal)' }}>
              {s.civilianWord}
            </div>
          </div>
          <div style={{ width: 2, background: 'var(--color-lab-dark)' }} />
          <div>
            <span className="muted" style={{ fontSize: 12 }}>IMPOSTOR WORD</span>
            <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--color-lab-orange)' }}>
              {s.impostorWord}
            </div>
          </div>
        </div>
      </div>

      <div className="stack" style={{ textAlign: 'left', width: '100%' }}>
        <h3 className="muted" style={{ fontSize: 14 }}>Secret Roles Revealed:</h3>
        <ul className="players" style={{ maxHeight: '26dvh' }}>
          {allPlayers.map((p) => (
            <li key={p.id} className="player-item">
              <Avatar p={p} size={34} />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <strong>{p.name}</strong>
                <div style={{ fontSize: 13, color: '#94a3b8' }}>Word: &ldquo;{p.word}&rdquo;</div>
              </div>
              <span className={`role-tag ${p.role}`}>{p.role}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="stack bottom">
        <button
          className="btn primary"
          onClick={() => {
            sound.submit();
            engine.startMatch();
          }}
        >
          Play Again (New Words) 🔁
        </button>
        <Link to="/impostor" className="btn ghost" onClick={() => sound.tap()}>
          Back to Impostor Home
        </Link>
      </div>
    </section>
  );
}
