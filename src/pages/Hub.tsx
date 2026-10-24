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
        <div>
          <h1 className="title">{HUB_NAME}</h1>
          <span className="chip" style={{ fontSize: 11, padding: '2px 8px', marginTop: 2 }}>
            🧪 Social Party Game Lab
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SoundToggle />
          <button
            className="icon-btn"
            onClick={() => {
              sound.tap();
              setEdit(true);
            }}
            aria-label="Edit profile"
            title="Edit profile"
          >
            <Avatar p={me} size={40} />
          </button>
        </div>
      </header>

      <p className="muted center" style={{ fontSize: 14, fontWeight: 700 }}>
        {s.games} matches played · {s.wins} wins · {s.fooled} friends fooled
      </p>

      <div className="grid">
        <Link
          to="/rolecall"
          className="game-card pop"
          style={{
            background: 'linear-gradient(150deg, #ec4899 0%, #8b5cf6 100%)',
            borderColor: 'rgba(236, 72, 153, 0.4)'
          }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🎭</span>
          <strong>ROLECALL</strong>
          <span>Match friends to quirky roles &amp; archetypes.</span>
        </Link>

        <Link
          to="/psych"
          className="game-card pop"
          style={{
            background: 'linear-gradient(150deg, #f59e0b 0%, #ea580c 100%)',
            borderColor: 'rgba(245, 158, 11, 0.4)'
          }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🤪</span>
          <strong>{PSYCH_NAME}</strong>
          <span>Fake answers. Real laughs.</span>
        </Link>

        <Link
          to="/impostor"
          className="game-card pop"
          style={{
            background: 'linear-gradient(150deg, #06b6d4 0%, #0284c7 100%)',
            borderColor: 'rgba(6, 182, 212, 0.4)'
          }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🕵️</span>
          <strong>Undercover</strong>
          <span>Spot the fake word. Catch the spy.</span>
        </Link>
      </div>

      {edit && <ProfileEditor onDone={() => setEdit(false)} onCancel={() => setEdit(false)} />}
    </main>
  );
}
