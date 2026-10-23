import { useEffect, useState } from 'react';

/** Seconds remaining until `endsAt` (host clock), corrected by the host/client clock offset. Updates ~10x/sec. */
export function useCountdown(endsAt: number | undefined, offset: number) {
  const calc = () => (endsAt ? Math.max(0, (endsAt - (Date.now() + offset)) / 1000) : 0);
  const [left, setLeft] = useState(calc);
  useEffect(() => {
    if (!endsAt) return;
    setLeft(calc());
    const id = setInterval(() => setLeft(calc()), 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endsAt, offset]);
  return left;
}
