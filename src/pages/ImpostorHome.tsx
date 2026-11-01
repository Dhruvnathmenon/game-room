import { useNavigate, Link } from 'react-router-dom';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';
import { newImpostorCode } from '../games/impostor/useImpostorRoom';

export function ImpostorHome() {
  const nav = useNavigate();

  return (
    <main className="screen impostor-bg">
      <header className="topbar">
        <Link to="/" className="icon-btn" aria-label="Back to hub" onClick={() => sound.tap()}>
          ‹
        </Link>
        <h1 className="title">🕵️ Undercover</h1>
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
        <div style={{ fontSize: 52, marginBottom: 8 }}>🕵️‍♂️</div>
        <h2 style={{ fontSize: 24 }}>Find the Impostor</h2>
        <p className="muted" style={{ fontSize: 15, marginTop: 6, lineHeight: 1.4 }}>
          Civilians receive the secret word. The Impostor gets a closely related word without realizing they are the spy!
          Give clues, listen closely, and eliminate the fake.
        </p>
      </div>

      <div className="stack" style={{ gap: 14 }}>
        <button
          type="button"
          className="game-card pop"
          style={{
            background: 'var(--color-lab-teal)',
            textAlign: 'left',
            cursor: 'pointer',
            color: '#fff'
          }}
          onClick={() => { sound.select(); nav('/impostor/local'); }}
        >
          <span className="game-emoji">📱</span>
          <strong>Pass &amp; Play (1 Phone)</strong>
          <span>Play right now on this device. Pass the phone to reveal words &amp; vote!</span>
        </button>

        <button
          type="button"
          className="game-card pop"
          style={{
            background: 'var(--color-lab-orange)',
            textAlign: 'left',
            cursor: 'pointer',
            color: '#fff'
          }}
          onClick={() => {
            sound.submit();
            const c = newImpostorCode();
            nav(`/impostor/room/${c}`, { state: { host: {} } });
          }}
        >
          <span className="game-emoji">🌐</span>
          <strong>Host Online Room</strong>
          <span>Your room appears live on the hub for friends to join instantly — no code needed!</span>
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
