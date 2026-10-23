import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PSYCH_NAME } from '../config';
import { useDecks } from '../lib/decks';
import { newCode } from '../games/psych/useRoom';

export function PsychHome() {
  const nav = useNavigate();
  const decks = useDecks();
  const [joining, setJoining] = useState(false);
  const [code, setCode] = useState('');

  return (
    <main className="screen psych-bg">
      <header className="topbar">
        <Link to="/" className="icon-btn" aria-label="Back to hub">
          ‹
        </Link>
        <h1 className="title">{PSYCH_NAME}!</h1>
        <span style={{ width: 44 }} />
      </header>

      <div className="carousel" role="list">
        {decks.map((d) => (
          <button
            key={d.id}
            role="listitem"
            className="deck-card"
            style={{ background: d.color }}
            onClick={() => nav('/psych/decks', { state: { open: d.id } })}
          >
            <span className="deck-emoji">{d.emoji}</span>
            <strong>{d.name}</strong>
          </button>
        ))}
      </div>

      <div className="stack bottom">
        <button className="btn primary" onClick={() => setJoining(true)}>
          Join Game
        </button>
        <button
          className="btn light"
          onClick={() => nav(`/psych/room/${newCode()}`, { state: { host: { deck: decks[0] } } })}
        >
          Start Game
        </button>
        <Link to="/psych/decks" className="btn ghost">
          Choose deck
        </Link>
      </div>

      {joining && (
        <div className="sheet" onClick={() => setJoining(false)}>
          <form
            className="sheet-card pop"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (code.length === 4) nav(`/psych/room/${code}`);
            }}
          >
            <h2>Enter game code</h2>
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
              Join
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
