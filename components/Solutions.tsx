import Reveal from '@/components/Reveal';
import SolutionTabs from '@/components/SolutionTabs';
import { STEPS } from '@/lib/content';

export default function Solutions() {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">
            <span className="num">06</span>SOLUTIONS
          </p>
          <h2 className="display">
            <span className="ln">A different agent team</span> <span className="ln">for every kind of institution</span>
          </h2>
        </Reveal>

        <SolutionTabs />

        <div className="process">
          <Reveal className="process__head">
            <p className="eyebrow eyebrow--plain">ENGAGEMENT</p>
            <h3 className="process__title">From first conversation to live operation</h3>
          </Reveal>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" className="step" delay={i ? i * 0.08 : undefined} key={s.title}>
                <span className="step__time">{s.time}</span>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
