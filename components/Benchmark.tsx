import BenchChart from '@/components/BenchChart';
import Reveal from '@/components/Reveal';
import { KPIS } from '@/lib/content';

export default function Benchmark() {
  return (
    <section className="section" id="bench">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">
            <span className="num">04</span>EVALUATION
          </p>
          <h2 className="display">
            <span className="ln">On real quant tasks,</span> <span className="ln">well ahead of general LLMs</span>
          </h2>
          <p className="lead">
            We built MERIDIAN-Bench, an evaluation suite for quant agents spanning equities, futures and digital assets. It
            tests research, coding, execution and risk one task at a time, and every task is graded automatically in an
            isolated backtest sandbox.
          </p>
        </Reveal>

        {/* Placeholder results: replace with real benchmark data before launch (lib/content.ts) */}
        <div className="bench">
          <div className="bench__kpis">
            {KPIS.map((k, i) => (
              <Reveal className="kpi" delay={i ? i * 0.06 : undefined} key={k.label}>
                <p className="kpi__value">
                  {k.value}
                  {k.unit && <span className="u">{k.unit}</span>}
                </p>
                <p className="kpi__label">{k.label}</p>
              </Reveal>
            ))}
          </div>
          <BenchChart />
        </div>
      </div>
    </section>
  );
}
