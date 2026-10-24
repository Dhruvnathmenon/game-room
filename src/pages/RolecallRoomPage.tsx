import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useProfile } from '../lib/profile';
import { useRolecallRoom, type RolecallHostInit } from '../games/rolecall/useRolecallRoom';
import type { PlayerMatchSubmission, PublicRolecallState, RoleConsensus } from '../games/rolecall/types';
import { Avatar } from '../components/Avatar';
import { SoundToggle } from '../components/SoundToggle';
import { TimerBar } from '../components/TimerBar';
import { DragMatchBoard } from '../components/DragMatchBoard';
import { sound } from '../lib/sound';

export function RolecallRoomPage() {
  const { code = '' } = useParams();
  const loc = useLocation();
  const me = useProfile()!;
  const hostInit = (loc.state as { host?: RolecallHostInit } | null)?.host;
  const upper = code.toUpperCase();
  const nav = useNavigate();

  const { state, status, offset, isHost, actions } = useRolecallRoom(upper, me, hostInit);

  if (status === 'notfound') {
    return <MsgCard title="Room Not Found" body={`No active room found with code ${upper}.`} onBack={() => nav('/rolecall')} />;
  }
  if (status === 'error') {
    return <MsgCard title="Connection Problem" body="Could not connect to game server. Check your connection." onBack={() => nav('/rolecall')} />;
  }
  if (status === 'hostleft') {
    return <MsgCard title="Host Left" body="The host has closed this room." onBack={() => nav('/rolecall')} />;
  }
  if (!state) {
    return (
      <main className="screen rolecall-bg center-all">
        <div className="spinner" />
      </main>
    );
  }

  return (
    <main className="screen rolecall-bg">
      <header className="topbar">
        <Link to="/rolecall" className="icon-btn" aria-label="Leave room" onClick={() => sound.tap()}>
          ‹
        </Link>
        <div className="center">
          <h1 className="title small">🎭 ROLECALL</h1>
          {state.phase !== 'lobby' && state.phase !== 'gameover' && (
            <span className="lab-badge">
              Round {state.round}/{state.totalRounds}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <SoundToggle />
          <span className="code-pill">{upper}</span>
        </div>
      </header>

      {state.phase === 'lobby' && (
        <LobbyView s={state} isHost={isHost} actions={actions} />
      )}
      {state.phase === 'matching' && (
        <MatchingView s={state} meId={me.id} offset={offset} actions={actions} />
      )}
      {state.phase === 'reveal' && (
        <RevealView s={state} isHost={isHost} actions={actions} />
      )}
      {state.phase === 'tie_breaker' && (
        <TieBreakerView s={state} meId={me.id} offset={offset} actions={actions} />
      )}
      {state.phase === 'scores' && (
        <ScoresView s={state} isHost={isHost} actions={actions} />
      )}
      {state.phase === 'gameover' && (
        <GameOverView s={state} isHost={isHost} actions={actions} />
      )}
    </main>
  );
}

function MsgCard({ title, body, onBack }: { title: string; body: string; onBack: () => void }) {
  return (
    <main className="screen rolecall-bg center-all">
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

// =================== 1. LOBBY ===================
function LobbyView({
  s,
  isHost,
  actions
}: {
  s: PublicRolecallState;
  isHost: boolean;
  actions: ReturnType<typeof useRolecallRoom>['actions'];
}) {
  const [copied, setCopied] = useState(false);
  const link = `${location.origin}/rolecall/room/${s.code}`;
  const total = s.players.filter((p) => p.connected !== false).length;

  const share = async () => {
    sound.tap();
    try {
      if (navigator.share) {
        await navigator.share({ title: 'ROLECALL Room', text: `Join our Rolecall match: ${s.code}`, url: link });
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
      <div className="code-big" onClick={share} style={{ letterSpacing: 8 }}>
        {s.code}
      </div>
      <button className="btn light small" onClick={share}>
        {copied ? 'Link copied! ✓' : 'Invite Players'}
      </button>

      <div className="prompt-card compact pop" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>
        <p style={{ fontSize: 14, margin: 0, lineHeight: 1.4 }}>
          <strong>The 1-to-1 Match Rule:</strong> Every round generates exactly <strong>{total} roles for {total} players</strong>.
          You must match every friend in the room to a unique role!
        </p>
      </div>

      <div className="stack">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Players in Room ({total})</h3>
          <span className="muted" style={{ fontSize: 13 }}>3 to 10 Players</span>
        </div>

        <ul className="players" style={{ maxHeight: '36dvh' }}>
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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--color-lab-card)', border: 'var(--border-thick)', borderRadius: 12, boxShadow: 'var(--shadow-retro-sm)', marginTop: 'auto', marginBottom: 12 }}>
            <div style={{ textAlign: 'left' }}>
              <strong style={{ fontSize: 16 }}>🔞 18+ Mode</strong>
              <div className="muted" style={{ fontSize: 12 }}>Include spicy, scandalous party archetypes</div>
            </div>
            <button
              type="button"
              className={`toggle-switch ${s.settings?.is18Plus ? 'active' : ''}`}
              onClick={() => {
                sound.tap();
                actions.updateSettings({ is18Plus: !s.settings?.is18Plus });
              }}
              aria-label="Toggle 18+ Mode"
            >
              <span>{s.settings?.is18Plus ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          <button
            className="btn primary"
            disabled={total < 3}
            onClick={() => {
              sound.submit();
              actions.startMatch();
            }}
          >
            {total < 3 ? 'Waiting for 3+ players…' : 'Start Rolecall 🚀'}
          </button>
        </>
      ) : (
        <div style={{ marginTop: 'auto' }}>
          {s.settings?.is18Plus && (
            <div className="badge spicy-pill" style={{ margin: '0 auto 12px auto', display: 'inline-block' }}>
              🔞 18+ Mode Active
            </div>
          )}
          <p className="muted center">
            Waiting for the host to start the match…
          </p>
        </div>
      )}
    </section>
  );
}

// =================== 2. MATCHING ===================
function MatchingView({
  s,
  meId,
  offset,
  actions
}: {
  s: PublicRolecallState;
  meId: string;
  offset: number;
  actions: ReturnType<typeof useRolecallRoom>['actions'];
}) {
  const activePlayers = s.players.filter((p) => p.connected !== false);
  const activeRoles = s.activeRoles ?? [];
  const hasSubmitted = s.submittedPlayerIds.includes(meId);
  const submittedCount = s.submittedPlayerIds.length;
  const isFrankenstein = s.currentCategory?.isFrankenstein;

  const handleSubmit = (matches: PlayerMatchSubmission) => {
    sound.submit();
    actions.submitMatches(matches);
  };

  return (
    <section className="panel pop">
      <TimerBar endsAt={s.phaseEndsAt} total={60} offset={offset} />

      {/* Category header */}
      <div
        className="prompt-card compact pop"
        style={{
          background: isFrankenstein ? 'var(--color-lab-yellow)' : 'var(--color-lab-card)',
          border: 'var(--border-thick)',
          boxShadow: 'var(--shadow-retro)',
          color: 'var(--color-lab-dark)',
          textAlign: 'center'
        }}
      >
        {isFrankenstein && <span className="frankenstein-badge">⚡ Frankenstein Hybrid Round ⚡</span>}
        <h2 style={{ fontSize: 20, marginTop: 4 }}>{s.currentCategory?.name}</h2>
        <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>
          &ldquo;{s.currentCategory?.prompt}&rdquo;
        </p>
      </div>

      {hasSubmitted ? (
        <div className="locked pop center" style={{ margin: 'auto 0' }}>
          <span style={{ fontSize: 44 }}>🔒</span>
          <h2 style={{ fontSize: 22, marginTop: 8 }}>Role Call Locked In!</h2>
          <p className="muted" style={{ fontSize: 15 }}>
            Waiting for friends to finish matching ({submittedCount} / {activePlayers.length} locked in)...
          </p>
        </div>
      ) : (
        <DragMatchBoard
          roles={activeRoles}
          players={activePlayers}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
}

// =================== 3. REVEAL ===================
function RevealView({
  s,
  isHost,
  actions
}: {
  s: PublicRolecallState;
  isHost: boolean;
  actions: ReturnType<typeof useRolecallRoom>['actions'];
}) {
  const consensuses = s.roleConsensuses ?? [];
  const curIdx = s.currentRevealIndex ?? 0;
  const cur: RoleConsensus | undefined = consensuses[curIdx];
  const winner = s.players.find((p) => p.id === cur?.winnerId);
  const totalRoles = consensuses.length;

  if (!cur) return null;

  return (
    <section className="panel pop center" key={cur.role.id}>
      <span className="chip">
        Role {curIdx + 1} of {totalRoles}
      </span>

      {/* Spotlight Role Card */}
      <div className="reveal-spotlight pop">
        <span style={{ fontSize: 52 }}>{cur.role.emoji ?? '🎭'}</span>
        <h2 style={{ fontSize: 26, letterSpacing: 0.5 }}>{cur.role.title}</h2>
        <p className="muted" style={{ fontSize: 15, lineHeight: 1.4 }}>
          {cur.role.definition}
        </p>

        {/* Crowned Winner Banner */}
        {winner && (
          <div
            className="pop"
            style={{
              background: 'rgba(234, 179, 8, 0.2)',
              border: '2px solid #eab308',
              borderRadius: 16,
              padding: '12px 18px',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12
            }}
          >
            <Avatar p={winner} size={48} />
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: '#fde047', textTransform: 'uppercase' }}>
                Group Consensus Award
              </span>
              <strong style={{ fontSize: 20, display: 'block' }}>{winner.name}</strong>
            </div>
          </div>
        )}

        {/* Bonus Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
          <span className="role-badge-tag" style={{ color: '#fde047' }}>
            👑 Identity Award +150
          </span>
          <span className="role-badge-tag" style={{ color: '#6ee7b7' }}>
            🎯 Consensus Match +100
          </span>
          {cur.selfAwareIds.includes(cur.winnerId) && (
            <span className="role-badge-tag" style={{ color: '#93c5fd' }}>
              💡 Self-Awareness Bonus +50
            </span>
          )}
          {cur.isUnanimous && (
            <span className="role-badge-tag" style={{ color: '#f43f5e', background: 'rgba(244,63,94,0.3)' }}>
              🔥 UNANIMOUS SWEEP +300
            </span>
          )}
        </div>
      </div>

      {/* Vote Breakdown */}
      <div className="stack" style={{ textAlign: 'left', width: '100%' }}>
        <h3 className="muted" style={{ fontSize: 13, textTransform: 'uppercase' }}>Who voted for who:</h3>
        <div className="vote-tally-list">
          {Object.entries(cur.votes).map(([targetId, voterIds]) => {
            const target = s.players.find((p) => p.id === targetId);
            if (!target || voterIds.length === 0) return null;
            const isTargetWinner = target.id === cur.winnerId;

            return (
              <div key={targetId} className={`vote-tally-item ${isTargetWinner ? 'winner' : ''}`}>
                <Avatar p={target} size={32} />
                <strong style={{ flex: 1, fontSize: 15 }}>{target.name}</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span className="muted" style={{ fontSize: 13, marginRight: 4 }}>
                    {voterIds.length} {voterIds.length === 1 ? 'vote' : 'votes'}:
                  </span>
                  {voterIds.map((vId) => {
                    const voter = s.players.find((p) => p.id === vId);
                    return voter ? <Avatar key={vId} p={voter} size={24} /> : null;
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {isHost && (
        <div className="stack bottom">
          <button
            className="btn primary"
            onClick={() => {
              sound.tap();
              actions.nextReveal();
            }}
          >
            {curIdx + 1 < totalRoles ? 'Next Role ›' : 'View Round Scores ›'}
          </button>
        </div>
      )}
    </section>
  );
}

// =================== 4. TIE-BREAKER ===================
function TieBreakerView({
  s,
  meId,
  offset,
  actions
}: {
  s: PublicRolecallState;
  meId: string;
  offset: number;
  actions: ReturnType<typeof useRolecallRoom>['actions'];
}) {
  const tb = s.tieBreaker;
  const [votedCandidate, setVotedCandidate] = useState<string | null>(null);

  if (!tb) return null;

  const handleVote = (candidateId: string) => {
    sound.select();
    setVotedCandidate(candidateId);
    actions.submitTieBreakerVote(candidateId);
  };

  return (
    <section className="panel pop center">
      <TimerBar endsAt={tb.phaseEndsAt} total={15} offset={offset} />

      <div className="roast-card pop">
        <span style={{ fontSize: 44 }}>⚖️</span>
        <h2 style={{ fontSize: 24 }}>The Quick Roast-Off!</h2>
        <span className="chip" style={{ background: 'rgba(255,255,255,0.2)' }}>
          Tie for: {tb.role.emoji} {tb.role.title}
        </span>
        <p style={{ fontSize: 16, lineHeight: 1.4 }}>
          {tb.question}
        </p>

        <div className="candidate-grid" style={{ marginTop: 8 }}>
          {tb.candidates.map((c) => {
            const isPicked = votedCandidate === c.id || tb.votes[meId] === c.id;
            return (
              <button
                key={c.id}
                type="button"
                className={`candidate-card ${isPicked ? 'picked' : ''}`}
                onClick={() => handleVote(c.id)}
              >
                <Avatar p={c} size={52} />
                <strong style={{ fontSize: 18 }}>{c.name}</strong>
                {isPicked && <span style={{ color: '#f43f5e', fontSize: 12, fontWeight: 900 }}>VOTED</span>}
              </button>
            );
          })}
        </div>
      </div>

      <p className="muted" style={{ marginTop: 'auto' }}>
        {votedCandidate ? 'Tie-breaker vote cast! ✓ Waiting for tally…' : 'Tap who fits this role best!'}
      </p>
    </section>
  );
}

// =================== 5. SCORES & ROUND INTERMISSION ===================
function ScoresView({
  s,
  isHost,
  actions
}: {
  s: PublicRolecallState;
  isHost: boolean;
  actions: ReturnType<typeof useRolecallRoom>['actions'];
}) {
  const sorted = [...s.players].sort((a, b) => b.score - a.score);
  const nextIsRound3 = s.round + 1 === 3;

  return (
    <section className="panel pop center">
      <span className="chip">Round {s.round} Leaderboard</span>
      <h2 style={{ fontSize: 28 }}>Current Standings</h2>

      {nextIsRound3 && (
        <div
          className="prompt-card compact pop"
          style={{
            background: 'var(--color-lab-yellow)',
            border: 'var(--border-thick)',
            boxShadow: 'var(--shadow-retro)',
            color: 'var(--color-lab-dark)'
          }}
        >
          <span className="frankenstein-badge">Next: Round 3</span>
          <p style={{ fontSize: 15, marginTop: 4 }}>
            Prepare for the <strong>Frankenstein Mix &amp; Match Round</strong>! Two unrelated categories cross-breed into chaotic hybrid roles!
          </p>
        </div>
      )}

      <ul className="players" style={{ width: '100%', maxHeight: '42dvh' }}>
        {sorted.map((p, idx) => (
          <li key={p.id} className="player-item">
            <span style={{ fontSize: 18, fontWeight: 900, minWidth: 24, textAlign: 'center' }}>
              #{idx + 1}
            </span>
            <Avatar p={p} size={36} />
            <strong style={{ flex: 1, fontSize: 16 }}>{p.name}</strong>
            <span className="score" style={{ color: '#fde047' }}>
              {p.score} pts
            </span>
          </li>
        ))}
      </ul>

      {isHost ? (
        <div className="stack bottom">
          <button
            className="btn primary"
            onClick={() => {
              sound.submit();
              actions.advanceToNextRound();
            }}
          >
            Start Round {s.round + 1} ›
          </button>
        </div>
      ) : (
        <p className="muted center" style={{ marginTop: 'auto' }}>
          Waiting for the host to advance to Round {s.round + 1}…
        </p>
      )}
    </section>
  );
}

// =================== 6. GAME OVER & PERSONA CARDS ===================
function GameOverView({
  s,
  isHost,
  actions
}: {
  s: PublicRolecallState;
  isHost: boolean;
  actions: ReturnType<typeof useRolecallRoom>['actions'];
}) {
  const sorted = [...s.players].sort((a, b) => b.score - a.score);
  const winner = sorted[0];

  return (
    <section className="panel pop center">
      <div style={{ fontSize: 52, margin: '6px 0' }}>🏆</div>
      <h2 style={{ fontSize: 32 }}>Rolecall Complete!</h2>
      <p className="muted" style={{ fontSize: 15 }}>
        Consensus Champion: <strong>{winner?.name}</strong> with {winner?.score} points!
      </p>

      {/* Collectible Personality Profile Cards */}
      <div className="stack" style={{ textAlign: 'left', width: '100%' }}>
        <h3 className="muted" style={{ fontSize: 13, textTransform: 'uppercase' }}>
          Personalities Diagnosed by the Room:
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: '48dvh', overflowY: 'auto' }}>
          {sorted.map((p) => (
            <div key={p.id} className="persona-card pop">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar p={p} size={52} />
                <div>
                  <strong style={{ fontSize: 20 }}>{p.name}</strong>
                  <div style={{ fontSize: 13, color: '#d8b4fe', fontWeight: 800 }}>
                    Final Score: {p.score} pts
                  </div>
                </div>
              </div>

              <div>
                <span className="muted" style={{ fontSize: 12, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
                  Assigned Roles:
                </span>
                {p.wonRoles.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {p.wonRoles.map((wr, i) => (
                      <span key={i} className="role-badge-tag" style={{ color: '#fff', background: 'rgba(255,255,255,0.14)' }}>
                        {wr.role.emoji} {wr.role.title}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="muted" style={{ fontSize: 13 }}>
                    The Wildcard (Eluded specific consensus)
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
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
            Play Again 🔁
          </button>
          <Link to="/rolecall" className="btn ghost" onClick={() => sound.tap()}>
            Back to Rolecall Home
          </Link>
        </div>
      ) : (
        <div className="stack bottom">
          <p className="muted center">Waiting for the host to restart…</p>
          <Link to="/rolecall" className="btn ghost" onClick={() => sound.tap()}>
            Leave Room
          </Link>
        </div>
      )}
    </section>
  );
}
