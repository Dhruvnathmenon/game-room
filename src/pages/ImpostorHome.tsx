import { Link, useNavigate } from 'react-router-dom';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';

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
          background: 'linear-gradient(160deg, #1e293b 0%, #0f172a 100%)',
          color: '#fff',
          border: '2px solid rgba(255, 255, 255, 0.12)',
          textAlign: 'center',
          padding: '24px 18px'
        }}
      >
        <div style={{ fontSize: 52, marginBottom: 8 }}>🕵️‍♂️</div>
        <h2 style={{ fontSize: 24, fontWeight: 900 }}>Find the Impostor</h2>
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
            background: 'linear-gradient(160deg, #0ea5e9 0%, #0369a1 100%)',
            textAlign: 'left',
            cursor: 'pointer',
            border: 'none',
            color: '#fff'
          }}
          onClick={() => {
            sound.select();
            nav('/impostor/local');
          }}
        >
          <span className="game-emoji">📱</span>
          <strong>Pass &amp; Play (1 Phone)</strong>
          <span>Play instantly with friends around you. Pass the device to reveal words &amp; vote!</span>
        </button>

        <div
          className="game-card pop"
          style={{
            background: 'linear-gradient(160deg, #6366f1 0%, #4338ca 100%)',
            opacity: 0.9
          }}
        >
          <span className="game-emoji">🌐</span>
          <strong>Online Multiplayer</strong>
          <span>Join with room code across multiple devices (Coming next!)</span>
        </div>
      </div>

      <div className="stack bottom">
        <button
          className="btn primary"
          onClick={() => {
            sound.submit();
            nav('/impostor/local');
          }}
        >
          Start Pass &amp; Play 🎮
        </button>
        <Link to="/" className="btn ghost" onClick={() => sound.tap()}>
          Back to Hub
        </Link>
      </div>
    </main>
  );
}
