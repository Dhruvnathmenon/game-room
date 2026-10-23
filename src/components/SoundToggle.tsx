import { useSoundSettings } from '../lib/sound';

export function SoundToggle({ className = 'icon-btn' }: { className?: string }) {
  const { soundEnabled, toggleSound } = useSoundSettings();

  return (
    <button
      type="button"
      className={className}
      onClick={toggleSound}
      role="switch"
      aria-checked={soundEnabled}
      aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
      title={soundEnabled ? 'Sound on' : 'Sound muted'}
      style={{ fontSize: 20 }}
    >
      {soundEnabled ? '🔊' : '🔇'}
    </button>
  );
}
