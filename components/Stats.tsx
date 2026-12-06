'use client';

import { useEffect, useRef, useState } from 'react';
import { STATS } from '@/lib/content';
import { prefersReducedMotion } from '@/lib/dom';
import { clamp } from '@/lib/math';

/** Hero stat row; numbers count up the first time it scrolls into view. */
export default function Stats() {
  const ref = useRef<HTMLDListElement>(null);
  // Server render shows the final numbers, so no-JS visitors see real values.
  const [values, setValues] = useState(() => STATS.map((s) => s.value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (prefersReducedMotion()) return;
        const t0 = performance.now();
        const dur = 1800;
        const step = (now: number) => {
          const p = clamp((now - t0) / dur, 0, 1);
          const k = 1 - Math.pow(1 - p, 4);
          setValues(STATS.map((s) => Math.round(s.value * k)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        setValues(STATS.map(() => 0));
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // Placeholder figures: replace with real numbers before launch (lib/content.ts)
    <dl ref={ref} className="stats reveal" style={{ '--d': '.36s' }}>
      {STATS.map((s, i) => (
        <div className="stat" key={s.label}>
          <dt>{s.label}</dt>
          <dd>
            <span className="stat__num">{values[i].toLocaleString('en-US')}</span>
            {s.unit && <span className="stat__unit">{s.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
