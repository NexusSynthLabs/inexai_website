'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, watchVisibility } from '@/lib/dom';

const CELLS = 70;

/** Data-quality "sweep": random cells flash as if being checked and fixed. */
export default function DataQualityGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<number[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let visible = false;
    const unwatch = watchVisibility(el, (v) => {
      visible = v;
    });
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const tick = setInterval(() => {
      if (!visible || document.hidden) return;
      const k = (Math.random() * CELLS) | 0;
      setLit((l) => [...l, k]);
      const t = setTimeout(() => {
        timers.delete(t);
        setLit((l) => {
          const i = l.indexOf(k);
          return i < 0 ? l : [...l.slice(0, i), ...l.slice(i + 1)];
        });
      }, 700);
      timers.add(t);
    }, 420);
    return () => {
      clearInterval(tick);
      timers.forEach(clearTimeout);
      unwatch();
    };
  }, []);

  return (
    <div ref={ref} className="dq-grid" aria-hidden="true">
      {Array.from({ length: CELLS }, (_, i) => {
        const cls = [i % 11 === 7 && 'dim', lit.includes(i) && 'fix'].filter(Boolean).join(' ');
        return <i key={i} className={cls || undefined} />;
      })}
    </div>
  );
}
