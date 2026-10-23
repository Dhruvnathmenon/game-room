import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDecks } from '../lib/decks';
import { newCode } from '../games/psych/useRoom';
import type { DeckInfo } from '../games/psych/types';
import { SoundToggle } from '../components/SoundToggle';
import { sound } from '../lib/sound';

export function DeckPicker() {
  const nav = useNavigate();
  const loc = useLocation();
  const decks = useDecks();
  const [open, setOpen] = useState<DeckInfo | null>(
    () => decks.find((d) => d.id === (loc.state as { open?: string } | null)?.open) ?? null
  );

  return (
    <main className="screen psych-bg">
      <header className="topbar">
        <Link to="/psych" className="icon-btn" aria-label="Back" onClick={() => sound.tap()}>
          ‹
        </Link>
        <h1 className="title">Choose Deck</h1>
        <SoundToggle />
      </header>
      <div className="deck-grid">
        {decks.map((d) => (
          <button
            key={d.id}
            className="deck-tile"
            style={{ background: d.color }}
            onClick={() => {
              sound.select();
              setOpen(d);
            }}
          >
            <span className="deck-emoji">{d.emoji}</span>
            <strong>{d.name}</strong>
          </button>
        ))}
      </div>
      {open && (
        <div
          className="sheet"
          onClick={() => {
            sound.tap();
            setOpen(null);
          }}
        >
          <div
            className="sheet-card deck-sheet pop"
            style={{ background: open.color }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="deck-emoji big">{open.emoji}</span>
            <h2>{open.name}</h2>
            <p>{open.blurb}</p>
            <button
              className="btn primary"
              onClick={() => {
                sound.submit();
                nav(`/psych/room/${newCode()}`, { state: { host: { deck: open } } });
              }}
            >
              Play
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                sound.tap();
                setOpen(null);
              }}
            >
              Back
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
