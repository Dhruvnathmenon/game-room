import { Link } from 'react-router-dom';
import { useState } from 'react';
import { HUB_NAME, PSYCH_NAME } from '../config';
import { useProfile, getStats } from '../lib/profile';
import { Avatar } from '../components/Avatar';
import { ProfileEditor } from '../components/ProfileSheet';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';

export function Hub() {
  const me = useProfile()!;
  const [edit, setEdit] = useState(false);
  const s = getStats();
  return (
    <main className="screen">
      <header className="topbar">
        <h1 className="title">{HUB_NAME}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SoundToggle />
          <button
            className="icon-btn"
            onClick={() => {
              sound.tap();
              setEdit(true);
            }}
            aria-label="Edit profile"
          >
            <Avatar p={me} size={40} />
          </button>
        </div>
      </header>
      <p className="muted center">
        {s.games} games · {s.wins} wins · {s.fooled} friends fooled
      </p>
      <div className="grid">
        <Link
          to="/psych"
          className="game-card"
          style={{ background: 'linear-gradient(160deg,#ffb627,#ff7a3d)' }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🤪</span>
          <strong>{PSYCH_NAME}</strong>
          <span>Fake answers. Real laughs.</span>
        </Link>
        <Link
          to="/impostor"
          className="game-card"
          style={{ background: 'linear-gradient(160deg,#0ea5e9,#0284c7)' }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🕵️</span>
          <strong>Undercover</strong>
          <span>Spot the fake word. Catch the spy.</span>
        </Link>
        <Link
          to="/rolecall"
          className="game-card"
          style={{ background: 'linear-gradient(160deg,#8b5cf6,#6d28d9)' }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🎭</span>
          <strong>ROLECALL</strong>
          <span>Match friends to quirky roles &amp; archetypes.</span>
        </Link>
      </div>
      {edit && <ProfileEditor onDone={() => setEdit(false)} onCancel={() => setEdit(false)} />}
    </main>
  );
}
