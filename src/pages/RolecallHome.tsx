import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';
import { newRolecallCode } from '../games/rolecall/useRolecallRoom';

export function RolecallHome() {
  const nav = useNavigate();
  const [joining, setJoining] = useState(false);
  const [code, setCode] = useState('');

  return (
    <main className="screen rolecall-bg">
      <header className="topbar">
        <Link to="/" className="icon-btn" aria-label="Back to hub" onClick={() => sound.tap()}>
          ‹
        </Link>
        <div className="center">
          <h1 className="title">🎭 ROLECALL</h1>
          <span className="lab-badge">Consensus Laboratory</span>
        </div>
        <SoundToggle />
      </header>

      <div
        className="prompt-card pop"
        style={{
          background: 'var(--color-lab-card)',
          color: 'var(--color-lab-dark)',
          border: 'var(--border-thick)',
          boxShadow: 'var(--shadow-retro)',
          textAlign: 'center',
          padding: '24px 18px'
        }}
      >
        <div style={{ fontSize: 52, marginBottom: 8 }}>🧪</div>
        <h2 style={{ fontSize: 24 }}>Who in the room fits the role?</h2>
        <p className="muted" style={{ fontSize: 15, marginTop: 6, lineHeight: 1.4 }}>
          Each round generates <strong>exactly $N$ quirky roles for $N$ players</strong>. Drag and match your friends to
          their true archetypes, discover hilarious group consensus, and survive Frankenstein hybrid rounds!
        </p>
      </div>

      <div className="stack" style={{ gap: 14 }}>
        <button
          type="button"
          className="game-card pop"
          style={{
            background: 'var(--color-lab-yellow)',
            textAlign: 'left',
            cursor: 'pointer',
            color: 'var(--color-lab-dark)'
          }}
          onClick={() => {
            sound.submit();
            const c = newRolecallCode();
            nav(`/rolecall/room/${c}`, { state: { host: {} } });
          }}
        >
          <span className="game-emoji">📺</span>
          <strong>Host Online Room</strong>
          <span style={{ color: 'var(--color-lab-dark)' }}>Display on TV/laptop or stream. Friends join on their mobile phones with a code!</span>
        </button>

        <button
          type="button"
          className="game-card pop"
          style={{
            background: 'var(--color-lab-teal)',
            textAlign: 'left',
            cursor: 'pointer',
            color: '#fff'
          }}
          onClick={() => {
            sound.tap();
            setJoining(true);
          }}
        >
          <span className="game-emoji">📱</span>
          <strong style={{ color: '#fff' }}>Join with Room Code</strong>
          <span style={{ color: '#fff' }}>Enter 4-letter room code to use your phone as a drag-and-match controller!</span>
        </button>
      </div>

      <div className="stack bottom">
        <Link to="/" className="btn ghost" onClick={() => sound.tap()}>
          Back to Hub
        </Link>
      </div>

      {joining && (
        <div
          className="sheet"
          onClick={() => {
            sound.tap();
            setJoining(false);
          }}
        >
          <form
            className="sheet-card pop"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (code.length === 4) {
                sound.submit();
                nav(`/rolecall/room/${code}`);
              }
            }}
          >
            <h2>Enter room code</h2>
            <input
              className="input code-input"
              value={code}
              autoFocus
              maxLength={4}
              inputMode="text"
              autoCapitalize="characters"
              autoComplete="off"
              placeholder="RCXY"
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
            />
            <button className="btn primary" disabled={code.length !== 4}>
              Join Rolecall
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
