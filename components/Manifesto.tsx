'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/dom';
import { clamp } from '@/lib/math';

const SEGMENTS: { text: string; em?: boolean }[] = [
  { text: 'The market never rewards clever ideas — only ideas that ' },
  { text: 'survive testing', em: true },
  { text: '. Every agent we train answers to a single teacher: ' },
  { text: 'out-of-sample performance', em: true },
  { text: '.' },
];
const PLAIN = SEGMENTS.map((s) => s.text).join('');
const TOTAL = Array.from(PLAIN).length;

/** Principle statement that lights up character by character as you scroll. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setLit(TOTAL);
      return;
    }
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0, 1);
      setLit(Math.round(p * TOTAL * 1.1));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  let idx = 0;
  return (
    <section className="manifesto" aria-label="Our principle">
      <div className="container">
        <p className="eyebrow eyebrow--plain">OUR PRINCIPLE</p>
        <p className="sr-only">{PLAIN}</p>
        <p ref={ref} className="manifesto__text" aria-hidden="true">
          {SEGMENTS.map((seg, si) => {
            const chars = Array.from(seg.text).map((ch) => {
              const i = idx++;
              return (
                <span key={i} className={i < lit ? 'ch on' : 'ch'}>
                  {ch}
                </span>
              );
            });
            return seg.em ? <em key={si}>{chars}</em> : <Fragment key={si}>{chars}</Fragment>;
          })}
        </p>
        <p className="manifesto__sign">— Meridian, Research Principle</p>
      </div>
    </section>
  );
}
