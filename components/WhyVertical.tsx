import { Icon } from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { COMPARE } from '@/lib/content';

export default function WhyVertical() {
  return (
    <section className="section" id="why">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">
            <span className="num">01</span>WHY VERTICAL
          </p>
          <h2 className="display">
            <span className="ln">A general model can write code.</span>{' '}
            <span className="ln">
              It can’t see <span className="gold-text">survivorship bias</span>.
            </span>
          </h2>
          <p className="lead">
            In quant research, the costliest mistakes are never syntax errors. They are a look-ahead leak that slips in
            unnoticed, a stretch of halted-trading data nobody checked, a parameter set fitted to noise. We train that
            hard-won domain knowledge into the model itself, so the agent thinks like a senior researcher from the very
            first step.
          </p>
        </Reveal>

        <Reveal
          className="compare"
          role="table"
          aria-label="Capability comparison: general-purpose LLMs versus Meridian quant agents"
        >
          <div className="compare__row compare__head" role="row">
            <div role="columnheader">Capability</div>
            <div role="columnheader">General-purpose LLM</div>
            <div role="columnheader" className="is-ours">
              <Icon name="logo" className="brand-mini" />
              Meridian Agent
            </div>
          </div>
          {COMPARE.map((r) => (
            <div className="compare__row" role="row" key={r.cap}>
              <div role="rowheader" className="compare__cap">
                <strong>{r.cap}</strong>
                <span>{r.sub}</span>
              </div>
              <div role="cell" className="compare__gen" data-label="General-purpose LLM">
                <Icon name="i-x" />
                <span>{r.gen}</span>
              </div>
              <div role="cell" className="compare__ours is-ours" data-label="Meridian Agent">
                <Icon name="i-check" />
                <span>{r.ours}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
