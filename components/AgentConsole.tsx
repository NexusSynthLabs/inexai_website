'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SCENARIOS, type ScenarioResult } from '@/lib/content';
import { prefersReducedMotion } from '@/lib/dom';
import { gauss, mulberry32 } from '@/lib/math';

type Line =
  | { kind: 'prompt'; text: string; typing: boolean }
  | { kind: 'plan' | 'warn'; text: string }
  | { kind: 'tool'; text: string; res: string | null }
  | { kind: 'result'; result: ScenarioResult };

/** Pretty-prints `fn.name(args)` with string literals highlighted. */
function Call({ s }: { s: string }) {
  const m = /^([\w.]+)\((.*)\)$/.exec(s);
  if (!m) return <>{s}</>;
  return (
    <>
      <span className="fn">{m[1]}</span>(
      {m[2].split(/(".*?")/g).map((part, i) =>
        i % 2 ? (
          <span key={i} className="arg">
            {part}
          </span>
        ) : (
          part
        ),
      )}
      )
    </>
  );
}

function Curve({ seed, drift, vol }: { seed: number; drift: number; vol: number }) {
  const d = useMemo(() => {
    const rand = mulberry32(seed);
    const n = 96;
    const pts: number[] = [];
    let v = 0;
    for (let i = 0; i < n; i++) {
      v += drift + vol * gauss(rand);
      pts.push(v);
    }
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    return pts
      .map((p, i) => `${i ? 'L' : 'M'}${((i / (n - 1)) * 300).toFixed(1)} ${(51 - ((p - min) / (max - min || 1)) * 46).toFixed(1)}`)
      .join('');
  }, [seed, drift, vol]);
  return (
    <svg viewBox="0 0 300 54" preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d}L300 54L0 54Z`} className="cr-area" />
      <path d={d} className="cr-line" pathLength={1} />
    </svg>
  );
}

function Result({ r }: { r: ScenarioResult }) {
  return (
    <div className="cresult">
      <div className="cresult__head">
        <span>✦ {r.title}</span>
        <span>{r.badge}</span>
      </div>
      <div className="cresult__metrics">
        {r.metrics.map(([k, v]) => (
          <div key={k}>
            <small>{k}</small>
            <b>{v}</b>
          </div>
        ))}
      </div>
      {r.curve && <Curve {...r.curve} />}
      {r.action && (
        <div className="cresult__action">
          <span>
            <i />
            {r.action[0]}
          </span>
          <span>{r.action[1]}</span>
        </div>
      )}
    </div>
  );
}

function ConsoleLine({ line }: { line: Line }) {
  switch (line.kind) {
    case 'prompt':
      return (
        <div className="cl cl--prompt">
          <span className="cl__icon">›</span>
          <span className="cl__text">
            {line.text}
            {line.typing && <span className="caret" />}
          </span>
          <span className="cl__res" />
        </div>
      );
    case 'plan':
    case 'warn':
      return (
        <div className={`cl cl--${line.kind}`}>
          <span className="cl__icon">{line.kind === 'plan' ? '◆' : '▲'}</span>
          <span className="cl__text">
            <b>{line.kind === 'plan' ? 'Plan' : 'Note'}</b>
            {line.text}
          </span>
          <span className="cl__res" />
        </div>
      );
    case 'tool':
      return (
        <div className="cl cl--tool">
          <span className="cl__icon">↳</span>
          <span className="cl__text">
            <Call s={line.text} />
          </span>
          <span className={`cl__res${line.res ? ' ok' : ''}`}>{line.res ?? <span className="spin" />}</span>
        </div>
      );
    case 'result':
      return <Result r={line.result} />;
  }
}

function Clock() {
  const [time, setTime] = useState('09:30:00');
  useEffect(() => {
    const tick = () => setTime(new Date().toTimeString().slice(0, 8));
    tick();
    const h = setInterval(tick, 1000);
    return () => clearInterval(h);
  }, []);
  return <span>{time}</span>;
}

/** Hero demo terminal: types a task, "calls tools", then shows a result card. Data is illustrative. */
export default function AgentConsole() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const runRef = useRef(0);
  const inViewRef = useRef(false);
  const startedRef = useRef(false);
  const playRef = useRef<(idx: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const [view, setView] = useState<{ run: number; lines: Line[] }>({ run: 0, lines: [] });

  useEffect(() => {
    const reduce = prefersReducedMotion();

    playRef.current = async (idx: number) => {
      const id = ++runRef.current;
      // Rejects if a newer run has started, which unwinds the old run.
      const wait = (ms: number) =>
        new Promise<void>((resolve, reject) => {
          setTimeout(() => (id === runRef.current ? resolve() : reject(new Error('cancelled'))), ms);
        });
      const update = (fn: (lines: Line[]) => Line[]) =>
        setView((v) => (v.run === id ? { run: id, lines: fn(v.lines) } : v));
      const sc = SCENARIOS[idx];

      setActive(idx);
      setView({ run: id, lines: [] });
      try {
        if (reduce) {
          update(() => [{ kind: 'prompt', text: sc.prompt, typing: false }]);
        } else {
          const chars = Array.from(sc.prompt);
          for (let i = 1; i <= chars.length; i++) {
            const text = chars.slice(0, i).join('');
            update(() => [{ kind: 'prompt', text, typing: true }]);
            await wait(/[,.:;—]/.test(chars[i - 1]) ? 130 : 14 + Math.random() * 22);
          }
          await wait(420);
          update(() => [{ kind: 'prompt', text: sc.prompt, typing: false }]);
        }
        for (const st of sc.steps) {
          await wait(reduce ? 0 : 240);
          if (st.t === 'tool') {
            update((l) => [...l, { kind: 'tool', text: st.text, res: reduce ? st.res : null }]);
            if (!reduce) {
              await wait(st.ms * 0.6);
              update((l) => l.map((x, i) => (i === l.length - 1 && x.kind === 'tool' ? { ...x, res: st.res } : x)));
            }
          } else {
            update((l) => [...l, { kind: st.t, text: st.text }]);
          }
        }
        await wait(reduce ? 0 : 380);
        update((l) => [...l, { kind: 'result', result: sc.result }]);
        await wait(reduce ? 15000 : 7000);
        while (!inViewRef.current || document.hidden) await wait(700);
        playRef.current((idx + 1) % SCENARIOS.length);
      } catch {
        /* interrupted by a newer scenario */
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inViewRef.current = e.isIntersecting;
        if (e.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          playRef.current(0);
        }
      },
      { threshold: 0.2 },
    );
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      io.disconnect();
      runRef.current++; // cancel any run in flight
      startedRef.current = false;
    };
  }, []);

  // Keep the newest line in view.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [view]);

  return (
    <div ref={rootRef} className="console reveal" style={{ '--d': '.3s' }}>
      <div className="console__bar">
        <span className="console__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div className="console__tabs" role="group" aria-label="Demo scenarios">
          {SCENARIOS.map((s, i) => (
            <button
              key={s.tab}
              className="console__tab"
              type="button"
              aria-pressed={active === i}
              onClick={() => {
                // A click counts as "started" so the first auto-play can't override the user's choice.
                startedRef.current = true;
                playRef.current(i);
              }}
            >
              {s.tab}
            </button>
          ))}
        </div>
        <span className="console__live">
          <i aria-hidden="true" />
          LIVE
        </span>
      </div>
      <p className="sr-only">
        Animated demo: a quant agent receives a task, plans its steps, calls data and backtesting tools, runs compliance
        checks and reports the result.
      </p>
      <div ref={bodyRef} className="console__body" aria-hidden="true">
        <div className="console__lines">
          {view.lines.map((line, i) => (
            <ConsoleLine key={`${view.run}-${i}`} line={line} />
          ))}
        </div>
      </div>
      <div className="console__foot" aria-hidden="true">
        <span>
          <i className="dot" />
          meridian-quant · on-prem instance
        </span>
        <Clock />
      </div>
    </div>
  );
}
