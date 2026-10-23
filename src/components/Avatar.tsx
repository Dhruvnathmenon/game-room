import type { Profile } from '../games/psych/types';

export function Avatar({
  p,
  size = 44,
  dim = false
}: {
  p: Pick<Profile, 'avatar' | 'color' | 'name'>;
  size?: number;
  dim?: boolean;
}) {
  return (
    <span
      className="avatar"
      title={p.name}
      style={{ width: size, height: size, fontSize: size * 0.55, background: p.color, opacity: dim ? 0.4 : 1 }}
    >
      {p.avatar}
    </span>
  );
}
