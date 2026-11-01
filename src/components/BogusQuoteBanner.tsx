import { useState, useEffect } from 'react';
import { getAllQuotes, addCustomQuote, type BogusQuote } from '../data/quotes';
import { sound } from '../lib/sound';

export function BogusQuoteBanner() {
  const [quotes, setQuotes] = useState<BogusQuote[]>(() => getAllQuotes());
  const [index, setIndex] = useState(() => Math.floor(Math.random() * quotes.length));
  const [isFading, setIsFading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newText, setNewText] = useState('');
  const [newAuthor, setNewAuthor] = useState('');

  // Auto-rotate quotes every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % quotes.length);
        setIsFading(false);
      }, 350);
    }, 7000);

    return () => clearInterval(timer);
  }, [quotes.length]);

  const nextQuote = () => {
    sound.tap();
    setIsFading(true);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
      setIsFading(false);
    }, 200);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    sound.submit();
    const created = addCustomQuote(newText, newAuthor);
    const updated = [created, ...quotes];
    setQuotes(updated);
    setIndex(0);
    setNewText('');
    setNewAuthor('');
    setShowAddModal(false);
  };

  const current = quotes[index] || quotes[0];

  return (
    <>
      <div className="bogus-quote-card pop" onClick={nextQuote} title="Tap to ponder another quote">
        <div className="made-by-dhruv">
          <span>made by dhruv</span>
          <button
            type="button"
            className="add-quote-pill"
            onClick={(e) => {
              e.stopPropagation();
              sound.tap();
              setShowAddModal(true);
            }}
            title="Drop your own philosophical nonsense"
          >
            + Add wisdom
          </button>
        </div>

        <div className={`quote-body ${isFading ? 'fading' : ''}`}>
          <p className="quote-text">&ldquo;{current.quote}&rdquo;</p>
          <cite className="quote-author">&mdash; {current.author}</cite>
        </div>
      </div>

      {showAddModal && (
        <div
          className="sheet"
          onClick={() => {
            sound.tap();
            setShowAddModal(false);
          }}
        >
          <form
            className="sheet-card pop"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddSubmit}
          >
            <h2>Drop Deep Nonsense</h2>
            <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>
              Write something that sounds incredibly profound on first read, but is absolute gibberish.
            </p>

            <textarea
              className="input"
              rows={3}
              placeholder="e.g. A falling leaf never apologizes to gravity..."
              value={newText}
              maxLength={240}
              autoFocus
              required
              onChange={(e) => setNewText(e.target.value)}
              style={{ resize: 'none', fontFamily: 'inherit', marginTop: 8 }}
            />

            <input
              className="input"
              placeholder="Attributed to (default: Dhruv or A great man)"
              value={newAuthor}
              maxLength={40}
              onChange={(e) => setNewAuthor(e.target.value)}
            />

            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button type="submit" className="btn primary" disabled={!newText.trim()}>
                Immortalize Quote ✨
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  sound.tap();
                  setShowAddModal(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
