import { useCountdown } from '../games/psych/useCountdown';

export function TimerBar({ endsAt, total, offset }: { endsAt?: number; total: number; offset: number }) {
  const left = useCountdown(endsAt, offset);
  const pct = total > 0 ? Math.min(100, (left / total) * 100) : 0;
  const urgent = left <= 5;
  return (
    <div className={`timer ${urgent ? 'urgent' : ''}`} role="timer" aria-label={`${Math.ceil(left)} seconds left`}>
      <div className="timer-fill" style={{ width: `${pct}%` }} />
      <span className="timer-num">{Math.ceil(left)}</span>
    </div>
  );
}
