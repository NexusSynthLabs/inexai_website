'use client';

import { useEffect, useRef, useState } from 'react';
import { FEED_INITIAL, FEED_POOL, type FeedItem } from '@/lib/content';
import { prefersReducedMotion, watchVisibility } from '@/lib/dom';

type Row = FeedItem & { id: number; enter?: boolean };

/** Market-intelligence card: a new (illustrative) event slides in every few seconds. */
export default function IntelFeed() {
  const ref = useRef<HTMLUListElement>(null);
  const [rows, setRows] = useState<Row[]>(() => FEED_INITIAL.map((f, i) => ({ ...f, id: -1 - i })));

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let visible = false;
    let k = 0;
    let id = 0;
    const unwatch = watchVisibility(el, (v) => {
      visible = v;
    });
    const tick = setInterval(() => {
      if (!visible || document.hidden) return;
      const item = FEED_POOL[k++ % FEED_POOL.length];
      setRows((list) => [{ ...item, id: ++id, enter: true }, ...list].slice(0, 3));
    }, 3200);
    return () => {
      clearInterval(tick);
      unwatch();
    };
  }, []);

  return (
    <ul ref={ref} className="feed" aria-hidden="true">
      {rows.map((r) => (
        <li key={r.id} className={r.enter ? 'enter' : undefined}>
          <span className="feed__tag">{r.tag}</span>
          <span className="feed__text">{r.text}</span>
          <span className="feed__score">{r.score}</span>
        </li>
      ))}
    </ul>
  );
}
