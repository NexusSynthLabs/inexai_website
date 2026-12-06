'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { BENCH } from '@/lib/content';
import { clamp } from '@/lib/math';
import { useReveal } from '@/lib/useReveal';

type Tip = { value: number; series: string; cat: string; color: string; x: number; y: number };

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** MERIDIAN-Bench grouped bars with a hover/focus tooltip and a table view. */
export default function BenchChart() {
  const [ref, shown] = useReveal<HTMLElement>();
  const tipRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  const show = (bar: HTMLElement, value: number, series: string, cat: string) => {
    const card = ref.current;
    const fill = bar.querySelector<HTMLElement>('.bar__fill');
    if (!card || !fill) return;
    const fr = fill.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    setTip({ value, series, cat, color: getComputedStyle(fill).backgroundColor, x: fr.right - cr.left, y: fr.top - cr.top });
  };
  const hide = () => setTip(null);

  // Position after render, once the tooltip's width is known; keep it inside the card.
  useLayoutEffect(() => {
    const el = tipRef.current;
    const card = ref.current;
    if (!el || !card || !tip) return;
    const tw = el.offsetWidth;
    el.style.left = `${clamp(tip.x - tw / 2, 8, card.getBoundingClientRect().width - tw - 8)}px`;
    el.style.top = `${tip.y}px`;
  }, [tip, ref]);

  const bar = (series: 0 | 1, value: number, cat: string) => {
    const name = BENCH.series[series];
    const spoken = series === 0 ? name : 'General LLM best baseline';
    return (
      <div
        className={`bar bar--${series + 1}`}
        style={{ '--v': value }}
        tabIndex={0}
        aria-label={`${spoken}, ${lowerFirst(cat)}: ${value}%`}
        onPointerEnter={(e) => show(e.currentTarget, value, name, cat)}
        onPointerLeave={hide}
        onFocus={(e) => show(e.currentTarget, value, name, cat)}
        onBlur={hide}
      >
        <span className="bar__fill" />
        {series === 0 && <span className="bar__val">{value}%</span>}
      </div>
    );
  };

  return (
    <figure ref={ref} className={`chart-card reveal${shown ? ' is-in' : ''}`}>
      <figcaption className="chart-card__head">
        <div>
          <h3>MERIDIAN-Bench results by task</h3>
          <p>Score in %, higher is better</p>
        </div>
        <div className="legend">
          <span>
            <i className="swatch swatch--1" aria-hidden="true" />
            {BENCH.series[0]}
          </span>
          <span>
            <i className="swatch swatch--2" aria-hidden="true" />
            {BENCH.series[1]}
          </span>
        </div>
      </figcaption>

      <div className="bench-plot">
        <div className="bench-grid" aria-hidden="true">
          {[0, 25, 50, 75, 100].map((p) => (
            <i key={p} style={{ left: `${p}%` }} />
          ))}
        </div>
        {BENCH.rows.map((r, i) => (
          <div className="bench-row" style={{ '--i': i }} key={r.cat}>
            <div className="bench-row__label">{r.label}</div>
            <div className="bench-row__bars">
              {bar(0, r.ours, r.cat)}
              {bar(1, r.base, r.cat)}
            </div>
          </div>
        ))}
        <div className="bench-axis" aria-hidden="true">
          {[0, 25, 50, 75, 100].map((p) => (
            <span key={p} style={{ left: `${p}%` }}>
              {p}
            </span>
          ))}
        </div>
      </div>

      <details className="table-view">
        <summary>View data table</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col">{BENCH.series[0]}</th>
              <th scope="col">{BENCH.series[1]}</th>
              <th scope="col">Lead (pp)</th>
            </tr>
          </thead>
          <tbody>
            {BENCH.rows.map((r) => (
              <tr key={r.cat}>
                <th scope="row">{r.cat}</th>
                <td>{r.ours}%</td>
                <td>{r.base}%</td>
                <td>+{r.ours - r.base}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <div ref={tipRef} className="viz-tip" role="tooltip" hidden={!tip}>
        {tip && (
          <>
            <strong>{tip.value}%</strong>
            <span className="row">
              <i className="k" style={{ background: tip.color }} />
              <span>{tip.series}</span>
            </span>
            <span className="cat">{tip.cat}</span>
          </>
        )}
      </div>
    </figure>
  );
}
