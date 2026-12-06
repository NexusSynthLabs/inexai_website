'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/Icon';
import { SOLUTIONS } from '@/lib/content';
import { prefersReducedMotion } from '@/lib/dom';
import { useReveal } from '@/lib/useReveal';

/** Accessible tabs (arrow keys, Home/End) for the four institution types. */
export default function SolutionTabs() {
  const [selected, setSelected] = useState(0);
  const [listRef, listShown] = useReveal<HTMLDivElement>();
  const [panelsRef, panelsShown] = useReveal<HTMLDivElement>();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    setSelected(i);
    const tab = tabRefs.current[i];
    const list = listRef.current;
    if (focus) tab?.focus();
    // On narrow screens the tab strip scrolls; bring the chosen tab into view.
    if (tab && list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - 24, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: SOLUTIONS.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select((keys[e.key] + SOLUTIONS.length) % SOLUTIONS.length, true);
  };

  return (
    <>
      <div
        ref={listRef}
        className={`tabs reveal${listShown ? ' is-in' : ''}`}
        role="tablist"
        aria-label="Institution type"
      >
        {SOLUTIONS.map((s, i) => (
          <button
            key={s.tab}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            className="tab"
            type="button"
            role="tab"
            id={`tab-${i + 1}`}
            aria-controls={`panel-${i + 1}`}
            aria-selected={selected === i}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div ref={panelsRef} className={`panels reveal${panelsShown ? ' is-in' : ''}`}>
        {SOLUTIONS.map((s, i) => (
          <div
            key={s.tab}
            className="panel"
            role="tabpanel"
            id={`panel-${i + 1}`}
            aria-labelledby={`tab-${i + 1}`}
            hidden={selected !== i}
          >
            <div className="panel__copy">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <ul className="ticks">
                {s.ticks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="panel__side">
              <p className="panel__label">Recommended agent team</p>
              <ul className="team">
                {s.team.map((m) => (
                  <li key={m.name}>
                    <span className="team__icon">
                      <Icon name={m.icon} />
                    </span>
                    <span>
                      <b>{m.name}</b>
                      <small>{m.note}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="panel__kpi">
                <span className="panel__kpi-num">{s.kpi.num}</span>
                <span>{s.kpi.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
