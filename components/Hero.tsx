import AgentConsole from '@/components/AgentConsole';
import HeroSurface from '@/components/HeroSurface';
import { Icon } from '@/components/Icon';
import Stats from '@/components/Stats';

// Hero elements reveal with a CSS animation on load (no scroll trigger needed).
export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroSurface />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <a className="pill reveal" href="#contact">
            <span className="pill__dot" />
            Institutional early access is now open
            <Icon name="i-arrow" />
          </a>
          <h1 className="hero__title reveal" style={{ '--d': '.06s' }}>
            <span className="ln">Trading agents that</span>{' '}
            <span className="ln">
              <span className="gold-text">understand markets.</span>
            </span>
          </h1>
          <p className="hero__en reveal" style={{ '--d': '.12s' }}>
            Vertical AI agents, trained for quantitative finance.
          </p>
          <p className="hero__lead reveal" style={{ '--d': '.18s' }}>
            We train purpose-built agents for hedge funds, asset managers and proprietary trading firms — across alpha
            research, strategy engineering, execution and risk. They run inside your infrastructure, and every inference
            and tool call is verifiable, auditable and reproducible.
          </p>
          <div className="hero__actions reveal" style={{ '--d': '.24s' }}>
            <a className="btn btn--primary" href="#contact">
              Book a demo
              <Icon name="i-arrow" />
            </a>
            <a className="btn btn--ghost" href="#training">
              How we train
            </a>
          </div>
        </div>

        <AgentConsole />
      </div>

      <div className="container">
        <Stats />
      </div>
    </section>
  );
}
