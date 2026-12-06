import Pipeline from '@/components/Pipeline';
import Reveal from '@/components/Reveal';
import RlmfPaths from '@/components/RlmfPaths';

export default function Training() {
  return (
    <section className="section" id="training">
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">
            <span className="num">03</span>TRAINING STACK
          </p>
          <h2 className="display">
            <span className="ln">Not prompt engineering.</span> <span className="ln">Expertise built into the model.</span>
          </h2>
          <p className="lead">
            We build quant agents in four stages: first the model learns to read finance, then it learns to use the
            tools, then the market trains it — and finally we test it in the harshest ways we know.
          </p>
        </Reveal>

        <Pipeline />

        <Reveal className="rlmf">
          <div className="rlmf__copy">
            <p className="eyebrow eyebrow--plain">RL FROM MARKET FEEDBACK</p>
            <h3 className="rlmf__title">RLMF: the market is the teacher</h3>
            <p>
              RLHF learns from human preference scores, but in trading only the market decides who was right. We encode
              out-of-sample returns, drawdown, turnover and compliance constraints into the reward function — and any
              strategy that uses future information is penalized with negative infinity.
            </p>
            <div
              className="formula"
              role="math"
              aria-label="Reward function: R equals the out-of-sample Sharpe ratio, minus lambda times maximum drawdown, minus mu times turnover, minus infinity times the look-ahead indicator"
            >
              <i>R</i> =&nbsp;Sharpe<sub>OOS</sub> −&nbsp;<i>λ</i>·MDD −&nbsp;<i>μ</i>·Turnover −&nbsp;
              <span className="inf">∞</span>·<b className="ind">1</b>
              <sub>look-ahead</sub>
            </div>
            <dl className="rlmf__facts">
              <div>
                <dt>Reward signal</dt>
                <dd>Out-of-sample risk-adjusted return</dd>
              </div>
              <div>
                <dt>Hard constraints</dt>
                <dd>Look-ahead · compliance · risk limits</dd>
              </div>
            </dl>
          </div>
          <figure className="rlmf__viz">
            <div className="rlmf__canvas">
              <RlmfPaths />
            </div>
            <figcaption className="viz-legend">
              <span>
                <i className="key key--gray" aria-hidden="true" />
                Candidate strategy paths
              </span>
              <span>
                <i className="key key--gold" aria-hidden="true" />
                Strategy selected by RLMF
              </span>
              <span>
                <i className="key key--area" aria-hidden="true" />
                10th–90th percentile band
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
