import { useState, useEffect, useRef, useCallback } from 'react';
import type { Msg } from '../lib/transport';

// Anonymous aliases reset each session (not persisted)
const ADJECTIVES = ['Mystery','Shadow','Secret','Cosmic','Silent','Neon','Phantom','Velvet','Storm','Crimson','Silver','Golden','Turbo','Chaos','Fuzzy','Spicy','Electric','Frozen','Ancient','Disco'];
const NOUNS = ['Mango','Seal','Penguin','Fox','Cactus','Noodle','Panda','Koala','Rocket','Banjo','Taco','Llama','Ninja','Walrus','Cobra','Pickle','Donut','Wizard','Pirate','Goblin'];

function makeAlias() {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  return `${adj} ${noun}`;
}

// One alias per browser session
const MY_ALIAS = makeAlias();

export interface ChatMsg {
  alias: string;
  text: string;
  id: string;
}

interface AnonChatProps {
  /** Call this to send a chat message via the transport */
  onSend: (alias: string, text: string) => void;
  /** Latest incoming chat message (from the parent hook) */
  incoming?: ChatMsg;
  /** Reset chat messages on each new round (pass round number or phase) */
  roundKey: string | number;
}

export function AnonChat({ onSend, incoming, roundKey }: AnonChatProps) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [draft, setDraft] = useState('');
  const [unread, setUnread] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset messages when round/phase changes
  useEffect(() => {
    setMsgs([]);
    setUnread(0);
  }, [roundKey]);

  // Receive incoming messages
  useEffect(() => {
    if (!incoming) return;
    setMsgs((prev) => {
      if (prev.some((m) => m.id === incoming.id)) return prev;
      return [...prev, incoming];
    });
    if (!open) setUnread((u) => u + 1);
  }, [incoming, open]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [msgs, open]);

  // Clear unread when opened
  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  const send = useCallback(() => {
    const text = draft.trim();
    if (!text) return;
    const msg: ChatMsg = { alias: MY_ALIAS, text, id: `${Date.now()}-${Math.random()}` };
    setMsgs((prev) => [...prev, msg]);
    onSend(MY_ALIAS, text);
    setDraft('');
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [draft, onSend]);

  return (
    <>
      {/* Floating chat bubble button */}
      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle anonymous chat"
        style={{ '--unread': unread } as React.CSSProperties}
      >
        💬
        {unread > 0 && <span className="chat-badge">{unread}</span>}
      </button>

      {/* Slide-up drawer */}
      {open && (
        <div className="chat-drawer" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="chat-panel pop">
            <div className="chat-header">
              <strong>🎭 Anonymous Chat</strong>
              <span className="muted" style={{ fontSize: 12 }}>Resets each round · You are: <em>{MY_ALIAS}</em></span>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
            </div>

            <div className="chat-messages" ref={listRef}>
              {msgs.length === 0 && (
                <p className="muted center" style={{ fontSize: 13, margin: 'auto 0', padding: '20px 0' }}>
                  No messages yet. Say something, anonymously! 👀
                </p>
              )}
              {msgs.map((m) => (
                <div key={m.id} className={`chat-msg ${m.alias === MY_ALIAS ? 'mine' : ''}`}>
                  <span className="chat-alias">{m.alias === MY_ALIAS ? 'You' : m.alias}</span>
                  <span className="chat-text">{m.text}</span>
                </div>
              ))}
            </div>

            <form
              className="chat-input-row"
              onSubmit={(e) => { e.preventDefault(); send(); }}
            >
              <input
                ref={inputRef}
                className="input"
                placeholder="Type a thought… anonymously"
                value={draft}
                maxLength={200}
                autoComplete="off"
                onChange={(e) => setDraft(e.target.value)}
              />
              <button type="submit" className="btn primary" disabled={!draft.trim()}>
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/** Parse a raw transport chat message into a ChatMsg */
export function parseChatMsg(m: Msg): ChatMsg | null {
  if (m.t !== 'chat') return null;
  return { alias: String(m.alias ?? 'Unknown'), text: String(m.text ?? ''), id: String(m.msgId ?? m.from) };
}
