import { Link, useNavigate } from 'react-router-dom';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';
import { newRolecallCode } from '../games/rolecall/useRolecallRoom';

export function RolecallHome() {
  const nav = useNavigate();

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
          Each round generates <strong>exactly N quirky roles for N players</strong>. Drag and match your friends to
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
          <span style={{ color: 'var(--color-lab-dark)' }}>Room appears on hub instantly — friends join without any code!</span>
        </button>
      </div>

      <div className="stack bottom">
        <Link to="/" className="btn light" onClick={() => sound.tap()}>
          ← Back to Hub (see active rooms)
        </Link>
      </div>
    </main>
  );
}
