import { TICKER } from '@/lib/content';

/** Agent activity marquee (demo). The list is rendered twice for a seamless CSS loop. */
export default function Ticker() {
  const items = (copy: number) =>
    TICKER.map((t) => (
      <div className="tick" key={`${copy}-${t.time}`} aria-hidden={copy === 1 || undefined}>
        <time>{t.time}</time>
        <b>{t.agent}</b>
        {t.text}
      </div>
    ));

  return (
    <div className="ticker" aria-label="Agent activity (demo)">
      <div className="ticker__label">
        <i aria-hidden="true" />
        AGENT LIVE
      </div>
      <div className="ticker__viewport">
        <div className="ticker__track">
          {items(0)}
          {items(1)}
        </div>
      </div>
    </div>
  );
}
