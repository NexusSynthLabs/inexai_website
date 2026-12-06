'use client';

import { useEffect, useRef, useState } from 'react';
import { STAGES } from '@/lib/content';
import { prefersReducedMotion, watchVisibility } from '@/lib/dom';
import { useReveal } from '@/lib/useReveal';

/** Four training stages; the highlight cycles while visible and follows the pointer on hover. */
export default function Pipeline() {
  const [ref, shown] = useReveal<HTMLOListElement>();
  const [current, setCurrent] = useState(0);
  const hoverRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let visible = false;
    const unwatch = watchVisibility(el, (v) => {
      visible = v;
    });
    const tick = setInterval(() => {
      if (visible && !hoverRef.current && !document.hidden) setCurrent((c) => (c + 1) % STAGES.length);
    }, 2800);
    return () => {
      clearInterval(tick);
      unwatch();
    };
  }, [ref]);

  return (
    <ol
      ref={ref}
      className={`pipeline reveal${shown ? ' is-in' : ''}`}
      style={{ '--p': current / (STAGES.length - 1) }}
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerLeave={() => {
        hoverRef.current = false;
      }}
    >
      {STAGES.map((s, i) => (
        <li key={s.num} className={`stage${i === current ? ' is-active' : ''}`} onPointerEnter={() => setCurrent(i)}>
          <span className="stage__num">{s.num}</span>
          <h3>{s.title}</h3>
          <p className="stage__en">{s.sub}</p>
          <p className="stage__desc">{s.desc}</p>
          <span className="chip">{s.chip}</span>
        </li>
      ))}
    </ol>
  );
}
