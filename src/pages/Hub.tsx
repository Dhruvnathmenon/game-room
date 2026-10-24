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
            background: 'var(--color-lab-yellow)',
            color: 'var(--color-lab-dark)',
          }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🎭</span>
          <strong>ROLECALL</strong>
          <span style={{ color: 'var(--color-lab-dark)' }}>Match friends to quirky roles &amp; archetypes.</span>
        </Link>

        <Link
          to="/psych"
          className="game-card pop"
          style={{
            background: 'var(--color-lab-teal)',
            color: '#FFFFFF',
          }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🤪</span>
          <strong style={{ color: '#FFFFFF' }}>{PSYCH_NAME}</strong>
          <span style={{ color: '#FFFFFF' }}>Fake answers. Real laughs.</span>
        </Link>

        <Link
          to="/impostor"
          className="game-card pop"
          style={{
            background: 'var(--color-lab-orange)',
            color: '#FFFFFF',
          }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🕵️</span>
          <strong style={{ color: '#FFFFFF' }}>Undercover</strong>
          <span style={{ color: '#FFFFFF' }}>Spot the fake word. Catch the spy.</span>
        </Link>
      </div>

      {edit && <ProfileEditor onDone={() => setEdit(false)} onCancel={() => setEdit(false)} />}
    </main>
  );
}
