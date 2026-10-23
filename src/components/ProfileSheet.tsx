import { useState, type ReactNode } from 'react';
import { AVATARS, COLORS, saveProfile, useProfile } from '../lib/profile';
import { Avatar } from './Avatar';
import { HUB_NAME } from '../config';
import { useSoundSettings, sound } from '../lib/sound';

export function ProfileEditor({ onDone, onCancel }: { onDone: () => void; onCancel?: () => void }) {
  const current = useProfile();
  const { soundEnabled, hapticsEnabled, setSoundEnabled, setHapticsEnabled } = useSoundSettings();
  const [name, setName] = useState(current?.name ?? '');
  const [avatar, setAvatar] = useState(current?.avatar ?? AVATARS[0]);
  const [color, setColor] = useState(current?.color ?? COLORS[3]);
  const ok = name.trim().length >= 2;

  return (
    <div className="sheet">
      <div className="sheet-card pop">
        <h2>{current ? 'Your profile' : `Welcome to ${HUB_NAME}`}</h2>
        <div className="center" style={{ margin: '8px 0 16px' }}>
          <Avatar p={{ name, avatar, color }} size={84} />
        </div>
        <input
          className="input"
          placeholder="Your name"
          value={name}
          maxLength={14}
          autoFocus
          onChange={(e) => setName(e.target.value)}
        />
        <div className="swatches">
          {AVATARS.map((a) => (
            <button
              key={a}
              className={`sw ${a === avatar ? 'on' : ''}`}
              onClick={() => {
                sound.tap();
                setAvatar(a);
              }}
              aria-label={`Avatar ${a}`}
            >
              {a}
            </button>
          ))}
        </div>
        <div className="swatches">
          {COLORS.map((c) => (
            <button
              key={c}
              className={`sw dot ${c === color ? 'on' : ''}`}
              style={{ background: c }}
              onClick={() => {
                sound.tap();
                setColor(c);
              }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, margin: '4px 0' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: 'var(--accent)' }}
            />
            Sound
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={hapticsEnabled}
              onChange={(e) => setHapticsEnabled(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: 'var(--accent)' }}
            />
            Haptics
          </label>
        </div>

        <button
          className="btn primary"
          disabled={!ok}
          onClick={() => {
            sound.submit();
            saveProfile({ name: name.trim(), avatar, color });
            onDone();
          }}
        >
          {current ? 'Save' : 'Let us play'}
        </button>
        {onCancel && (
          <button
            className="btn ghost"
            onClick={() => {
              sound.tap();
              onCancel();
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}

export function ProfileGate({ children }: { children: ReactNode }) {
  const p = useProfile();
  if (!p) return <ProfileEditor onDone={() => undefined} />;
  return <>{children}</>;
}
