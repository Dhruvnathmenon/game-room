import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';
import { newImpostorCode } from '../games/impostor/useImpostorRoom';

export function ImpostorHome() {
  const nav = useNavigate();
  const [joining, setJoining] = useState(false);
  const [code, setCode] = useState('');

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
          <span>Play right now on this device. Pass the phone to reveal words &amp; vote!</span>
        </button>

        <button
          type="button"
          className="game-card pop"
          style={{
            background: 'linear-gradient(160deg, #6366f1 0%, #4338ca 100%)',
            textAlign: 'left',
            cursor: 'pointer',
            border: 'none',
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
          <span>Create a room code and invite friends to play from their own phones!</span>
        </button>
      </div>

      <div className="stack bottom">
        <button
          className="btn light"
          onClick={() => {
            sound.tap();
            setJoining(true);
          }}
        >
          Join Online Room with Code
        </button>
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
                nav(`/impostor/room/${code}`);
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
              placeholder="ABCD"
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
            />
            <button className="btn primary" disabled={code.length !== 4}>
              Join Room
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
