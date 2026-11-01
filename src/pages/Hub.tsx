import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { HUB_NAME, PSYCH_NAME } from '../config';
import { useProfile, getStats } from '../lib/profile';
import { Avatar } from '../components/Avatar';
import { ProfileEditor } from '../components/ProfileSheet';
import { SoundToggle } from '../components/SoundToggle';
import { ThemeToggle } from '../components/ThemeToggle';
import { BogusQuoteBanner } from '../components/BogusQuoteBanner';
import { sound } from '../lib/sound';
import { useLobbyRooms, type RoomInfo } from '../lib/lobby';

const GAME_LABELS: Record<string, { emoji: string; name: string; color: string; path: string }> = {
  psych:    { emoji: '🤪', name: PSYCH_NAME, color: 'var(--color-lab-teal)',   path: '/psych/room/' },
  impostor: { emoji: '🕵️', name: 'Undercover', color: 'var(--color-lab-orange)', path: '/impostor/room/' },
  rolecall: { emoji: '🎭', name: 'ROLECALL',   color: 'var(--color-lab-yellow)', path: '/rolecall/room/' },
};

function RoomCard({ room }: { room: RoomInfo }) {
  const nav = useNavigate();
  const g = GAME_LABELS[room.game];
  if (!g) return null;
  return (
    <button
      type="button"
      className="room-card pop"
      style={{ borderLeft: `6px solid ${g.color}` }}
      onClick={() => { sound.tap(); nav(g.path + room.code); }}
    >
      <span style={{ fontSize: 32 }}>{room.hostAvatar}</span>
      <div style={{ flex: 1, textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <strong style={{ fontSize: 16 }}>{g.emoji} {g.name}</strong>
          <span className="live-dot" title="Live game" />
        </div>
        <div className="muted" style={{ fontSize: 12, marginTop: 2 }}>
          Hosted by <strong>{room.hostName}</strong> &bull; {room.playerCount} player{room.playerCount !== 1 ? 's' : ''} in room
        </div>
      </div>
      <span className="btn primary" style={{ fontSize: 13, padding: '8px 16px', pointerEvents: 'none', borderRadius: 999 }}>
        Join Now &rarr;
      </span>
    </button>
  );
}

export function Hub() {
  const me = useProfile()!;
  const [edit, setEdit] = useState(false);
  const s = getStats();
  const rooms = useLobbyRooms();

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
          <ThemeToggle />
          <SoundToggle />
          <button
            className="icon-btn"
            onClick={() => { sound.tap(); setEdit(true); }}
            aria-label="Edit profile"
            title="Edit profile"
          >
            <Avatar p={me} size={40} />
          </button>
        </div>
      </header>

      {/* Rotating Philosophical Nonsense Card */}
      <BogusQuoteBanner />

      {/* Dedicated ACTIVE ROOMS Section */}
      <section className="active-rooms-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h2 style={{ fontSize: 16, margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>🔥</span> Active Rooms ({rooms.length})
          </h2>
          {rooms.length > 0 && (
            <span className="live-pill">LIVE NOW</span>
          )}
        </div>

        {rooms.length > 0 ? (
          <div className="stack" style={{ gap: 10 }}>
            {rooms.map((r) => <RoomCard key={r.code} room={r} />)}
          </div>
        ) : (
          <div className="empty-rooms-box pop">
            <span style={{ fontSize: 24, marginBottom: 4 }}>👀</span>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>No open rooms right now</p>
            <span className="muted" style={{ fontSize: 12 }}>
              Pick a game below to host one! It will appear here for all your friends instantly.
            </span>
          </div>
        )}
      </section>

      <p className="muted center" style={{ fontSize: 14, fontWeight: 700, margin: '8px 0 12px' }}>
        {s.games} matches played &bull; {s.wins} wins &bull; {s.fooled} friends fooled
      </p>

      {/* Game grid */}
      <div className="grid">
        <Link
          to="/rolecall"
          className="game-card pop"
          style={{ background: 'var(--color-lab-yellow)', color: 'var(--color-lab-dark)' }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🎭</span>
          <strong>ROLECALL</strong>
          <span style={{ color: 'var(--color-lab-dark)' }}>Match friends to quirky roles &amp; archetypes.</span>
        </Link>

        <Link
          to="/psych"
          className="game-card pop"
          style={{ background: 'var(--color-lab-teal)', color: '#FFFFFF' }}
          onClick={() => sound.tap()}
        >
          <span className="game-emoji">🤪</span>
          <strong style={{ color: '#FFFFFF' }}>{PSYCH_NAME}</strong>
          <span style={{ color: '#FFFFFF' }}>Fake answers. Real laughs.</span>
        </Link>

        <Link
          to="/impostor"
          className="game-card pop"
          style={{ background: 'var(--color-lab-orange)', color: '#FFFFFF' }}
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
