'use client';

import { useEffect } from 'react';

/** Page-wide behaviour that doesn't belong to a single component. */
export default function GlobalEffects() {
  useEffect(() => {
    // Placeholder links (href="#") shouldn't jump back to the top.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href="#"]')) e.preventDefault();
    };
    // Cursor-following spotlight on .spot cards (one delegated listener).
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);
  return null;
}
