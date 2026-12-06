import DataQualityGrid from '@/components/DataQualityGrid';
import { Icon } from '@/components/Icon';
import IntelFeed from '@/components/IntelFeed';
import Reveal from '@/components/Reveal';
import { barPath, clamp, gauss, mulberry32 } from '@/lib/math';

/* ---------- Mini charts (decorative, deterministic, rendered on the server) ---------- */

function IcDecayBars() {
  const vals = [0.052, 0.047, 0.042, 0.036, 0.031, 0.027, 0.023, 0.019, 0.016, 0.013];
  const W = 260;
  const base = 100;
  const top = 18;
  const bw = 15;
  const x0 = 8;
  const max = 0.056;
  const gap = (W - x0 * 2 - vals.length * bw) / (vals.length - 1);
  const y = (v: number) => base - (v / max) * (base - top);
  return (
    <svg className="ic-bars" viewBox="0 0 260 122" aria-hidden="true">
      <line className="axis" x1={0} x2={W} y1={base + 0.5} y2={base + 0.5} />
      {vals.map((v, i) => {
        const x = x0 + i * (bw + gap);
        return (
          <g key={i}>
            <path className="bar-r" d={barPath(x, y(v), bw, base, 4)} style={{ transitionDelay: `${i * 70}ms` }} />
            <text className="tick-t" x={x + bw / 2} y={base + 16} textAnchor="middle">
              {i + 1}
            </text>
          </g>
        );
      })}
      <text className="val-t" x={x0 + bw / 2} y={y(vals[0]) - 7} textAnchor="middle">
        {vals[0].toFixed(3)}
      </text>
    </svg>
  );
}

function WalkForwardSpark() {
  const W = 300;
  const H = 96;
  const padT = 18;
  const padB = 8;
  const n = 96;
  const rand = mulberry32(20261202);
  const pts: number[] = [];
  let v = 0;
  for (let i = 0; i < n; i++) {
    v += 0.013 + 0.05 * gauss(rand);
    pts.push(v);
  }
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const X = (i: number) => (i / (n - 1)) * W;
  const Y = (p: number) => padT + (1 - (p - min) / (max - min || 1)) * (H - padT - padB);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(p).toFixed(1)}`).join('');
  const xs = X(Math.round((n - 1) * 0.68));
  return (
    <svg className="spark" viewBox="0 0 300 96" aria-hidden="true">
      <line className="base" x1={0} x2={W} y1={H - 0.5} y2={H - 0.5} />
      <line className="split" x1={xs} x2={xs} y1={2} y2={H} />
      <path className="area" d={`${d}L${W} ${H}L0 ${H}Z`} />
      <path className="line" d={d} pathLength={1} />
      <circle className="end" cx={X(n - 1)} cy={Y(pts[n - 1])} r={4} />
      <text className="lbl" x={0} y={9}>
        IN-SAMPLE
      </text>
      <text className="lbl" x={xs + 6} y={9}>
        OOS
      </text>
    </svg>
  );
}

function VolumeProfile() {
  const n = 24;
  const W = 300;
  const base = 92;
  const top = 10;
  const bw = 8;
  const gap = (W - n * bw) / (n - 1);
  const rand = mulberry32(7);
  const bars = Array.from({ length: n }, (_, i) => {
    const c = (i - (n - 1) / 2) / ((n - 1) / 2);
    const vol = clamp(0.28 + 0.72 * c * c + (rand() - 0.5) * 0.14, 0.12, 1);
    const h = vol * (base - top);
    const ch = h * (0.36 + rand() * 0.08);
    return { x: i * (bw + gap), h, ch };
  });
  return (
    <svg className="vwap" viewBox="0 0 300 96" aria-hidden="true">
      {bars.map((b, i) => (
        <g key={i}>
          <path className="vol" d={barPath(b.x, base - b.h, bw, base, 3)} />
          <path
            className="child"
            d={barPath(b.x + 1.5, base - b.ch, bw - 3, base, 2)}
            style={{ transitionDelay: `${i * 40}ms` }}
          />
        </g>
      ))}
      <line className="axis" x1={0} x2={W} y1={base + 0.5} y2={base + 0.5} />
    </svg>
  );
}

function ExposureGauge() {
  return (
    <svg className="gauge" viewBox="0 0 120 68" aria-hidden="true">
      <path className="gauge__track" d="M14 60 A46 46 0 0 1 106 60" pathLength={1} />
      <path className="gauge__val" d="M14 60 A46 46 0 0 1 106 60" pathLength={1} />
      <path className="gauge__limit" d="M92.36 36.49 L102.07 29.43" />
      <text className="gauge__num" x="60" y="54" textAnchor="middle">
        62%
      </text>
    </svg>
  );
}

function CardTop({ icon, code }: { icon: string; code: string }) {
  return (
    <div className="card__top">
      <span className="card__icon">
        <Icon name={icon} />
      </span>
      <span className="card__code">{code}</span>
    </div>
  );
}

// Syntax-highlighted sample: plain strings keep their exact whitespace inside <pre>.
const CODE: (string | [cls: string, text: string])[] = [
  ['k', 'from'], ' meridian ', ['k', 'import'], ' Agent, rlmf\n\nagent = Agent.', ['f', 'train'],
  '(\n    base=', ['s', '"meridian-quant"'], ',\n    data=lake.', ['f', 'load'], '(', ['s', '"your_tick_db"'],
  '),\n    tools=[backtest, oms, risk_engine],\n    reward=', ['f', 'rlmf'], '(sharpe_oos=', ['n', '1.0'],
  ', mdd=', ['n', '0.5'], ',\n                lookahead=', ['f', 'float'], '(', ['s', '"-inf"'], ')),\n)\nagent.',
  ['f', 'deploy'], '(target=', ['s', '"on-prem"'], ')  ', ['c', '# no egress'],
];

export default function AgentSuite() {
  return (
    <section className="section" id="agents">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">
            <span className="num">02</span>AGENT SUITE
          </p>
          <h2 className="display">
            <span className="ln">Six specialist agents</span> <span className="ln">across the full quant lifecycle</span>
          </h2>
          <p className="lead">
            Each agent is trained inside the real workflow of the role it fills, and evaluated against that role’s
            standards. Deploy one on its own, or let them collaborate under a single orchestration layer, closing the
            loop from first idea to live trading.
          </p>
        </Reveal>

        <div className="bento">
          <Reveal as="article" className="card card--wide spot">
            <div className="card__split">
              <div className="card__main">
                <CardTop icon="i-alpha" code="AGT-01" />
                <h3>
                  Alpha Research<small>Factor discovery &amp; validation</small>
                </h3>
                <p>
                  Constructs, screens and explains alpha factors from price, fundamental and alternative data. Built-in
                  checks for look-ahead bias, survivorship bias and overfitting mean only signals that hold up out of
                  sample get delivered.
                </p>
                <ul className="ticks">
                  <li>Price-volume, fundamental and alt-data factor mining</li>
                  <li>Decorrelation screening against your existing factor library</li>
                  <li>Full IC, turnover, capacity and decay analytics</li>
                </ul>
              </div>
              <div className="card__viz viz-ic">
                <div className="viz-head">
                  <span>IC decay · vp_217</span>
                  <span className="mono">Holding 1–10 days</span>
                </div>
                <IcDecayBars />
                <code className="formula-chip">vp_217 = −rank(corr(vwap,vol,10)) / std(ret,20)</code>
              </div>
            </div>
          </Reveal>

          <Reveal as="article" className="card spot" delay={0.06}>
            <CardTop icon="i-trend" code="AGT-02" />
            <h3>
              Strategy Engineering<small>From idea to production code</small>
            </h3>
            <p>
              Turns research ideas into production-ready strategy code, with automated walk-forward backtests,
              parameter-robustness checks and regime analysis.
            </p>
            <div className="card__viz">
              <div className="viz-head">
                <span>Walk-forward equity</span>
                <span className="mono">Sharpe 1.82</span>
              </div>
              <WalkForwardSpark />
            </div>
          </Reveal>

          <Reveal as="article" className="card spot">
            <CardTop icon="i-split" code="AGT-03" />
            <h3>
              Smart Execution<small>Adaptive slicing &amp; routing</small>
            </h3>
            <p>
              Slices orders adaptively to live liquidity and order-book conditions while continuously modeling market
              impact, with unified routing across accounts and venues.
            </p>
            <div className="card__viz">
              <div className="viz-head">
                <span>Volume profile &amp; child orders</span>
                <span className="mono">vs VWAP −0.8 bp</span>
              </div>
              <VolumeProfile />
            </div>
          </Reveal>

          <Reveal as="article" className="card spot" delay={0.06}>
            <CardTop icon="i-shield" code="AGT-04" />
            <h3>
              Risk &amp; Compliance<small>Pre-trade controls, 24/7</small>
            </h3>
            <p>
              Monitors exposure, concentration and liquidity risk around the clock, blocks breaches before an order is
              sent, and proposes actionable remediation.
            </p>
            <div className="card__viz viz-gauge">
              <ExposureGauge />
              <div className="gauge__meta">
                <span>Exposure utilization</span>
                <span className="mono">Limit 80%</span>
              </div>
            </div>
          </Reveal>

          <Reveal as="article" className="card spot" delay={0.12}>
            <CardTop icon="i-db" code="AGT-05" />
            <h3>
              Data Engineering<small>Point-in-time pipelines</small>
            </h3>
            <p>
              Cleans, aligns and monitors multi-source data, automatically handling corporate actions, halts, delistings,
              time zones and point-in-time correctness.
            </p>
            <div className="card__viz">
              <div className="viz-head">
                <span>Data quality sweep</span>
                <span className="mono">4,812 / 4,812</span>
              </div>
              <DataQualityGrid />
            </div>
          </Reveal>

          <Reveal as="article" className="card spot">
            <CardTop icon="i-radar" code="AGT-06" />
            <h3>
              Market Intelligence<small>Filings, news &amp; on-chain</small>
            </h3>
            <p>
              Parses research, filings, news and on-chain data in real time, extracting events and turning them into
              structured signals.
            </p>
            <IntelFeed />
          </Reveal>

          <Reveal as="article" className="card card--wide card--custom spot" delay={0.06}>
            <div className="card__split">
              <div className="card__main">
                <CardTop icon="i-sliders" code="AGT-∞" />
                <h3>
                  Agents trained for your team<small>Custom training</small>
                </h3>
                <p>
                  Custom-trained on your data, toolchain and investment logic. You own the model weights and the
                  training data, and the agent keeps improving inside your environment.
                </p>
                <a className="link-arrow" href="#contact">
                  Discuss your use case
                  <Icon name="i-arrow" />
                </a>
              </div>
              <pre className="code" aria-label="Custom training code sample">
                <code>
                  {CODE.map((t, i) =>
                    typeof t === 'string' ? (
                      t
                    ) : (
                      <span key={i} className={t[0]}>
                        {t[1]}
                      </span>
                    ),
                  )}
                </code>
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
