import { Icon } from '@/components/Icon';
import Reveal from '@/components/Reveal';

const ITEMS = [
  {
    icon: 'i-server',
    title: 'On-prem deployment',
    body: 'Runs in your data center, private cloud or dedicated VPC, on mainstream GPUs as well as alternative accelerators.',
  },
  {
    icon: 'i-lock',
    title: 'Zero data egress',
    body: 'Training and inference happen entirely inside your environment: no external calls, nothing sent back to us.',
  },
  {
    icon: 'i-log',
    title: 'End-to-end audit trail',
    body: 'Every inference, tool call and order intent is logged in full for internal control and regulatory review.',
  },
  {
    icon: 'i-user',
    title: 'Human in the loop',
    body: 'Tiered authorization for critical actions: anything above threshold executes only after a trader signs off.',
  },
];

/** On-prem architecture: everything sits inside the client's perimeter; no path out to the internet. */
function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 580 430" role="img" aria-labelledby="arch-title arch-desc">
      <title id="arch-title">On-premise deployment architecture</title>
      <desc id="arch-desc">
        Market data, the agent runtime, trading systems, model weights, the risk engine and audit logs all sit inside
        your infrastructure perimeter, with no path for data to leave for the public internet.
      </desc>
      <defs>
        <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d8b97c" stopOpacity=".32" />
          <stop offset="1" stopColor="#d8b97c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect className="boundary" x="16" y="34" width="440" height="380" rx="26" />
      <text className="t-sub" x="42" y="68">ON-PREM · PRIVATE CLOUD</text>
      <text className="t-label" x="42" y="90">Your infrastructure perimeter</text>

      <path className="flow" d="M123 178 C123 205 186 200 186 226" />
      <path className="flow" d="M286 226 C286 200 349 205 349 178" />
      <path className="flow" d="M196 290 C196 314 104 310 104 336" />
      <path className="flow" d="M236 290 V336" />
      <path className="flow" d="M276 290 C276 314 368 310 368 336" />

      <rect className="node" x="46" y="124" width="154" height="54" rx="12" />
      <text x="66" y="148">Market data</text>
      <text className="t-sub" x="66" y="166">PRICES · ALT DATA</text>

      <rect className="node" x="272" y="124" width="154" height="54" rx="12" />
      <text x="292" y="148">Trading / OMS</text>
      <text className="t-sub" x="292" y="166">ORDER ROUTING</text>

      <ellipse cx="236" cy="258" rx="140" ry="70" fill="url(#core-glow)" />
      <rect className="ring" x="146" y="226" width="180" height="64" rx="16" />
      <rect className="node node--core" x="146" y="226" width="180" height="64" rx="16" />
      <text className="t-core" x="236" y="255" textAnchor="middle">Agent runtime</text>
      <text className="t-sub" x="236" y="275" textAnchor="middle">MERIDIAN RUNTIME</text>

      <rect className="node" x="44" y="336" width="120" height="50" rx="12" />
      <text x="104" y="358" textAnchor="middle">Weights</text>
      <text className="t-sub" x="104" y="375" textAnchor="middle">OWNED BY YOU</text>

      <rect className="node" x="176" y="336" width="120" height="50" rx="12" />
      <text x="236" y="358" textAnchor="middle">Risk engine</text>
      <text className="t-sub" x="236" y="375" textAnchor="middle">PRE-TRADE</text>

      <rect className="node" x="308" y="336" width="120" height="50" rx="12" />
      <text x="368" y="358" textAnchor="middle">Audit log</text>
      <text className="t-sub" x="368" y="375" textAnchor="middle">APPEND-ONLY</text>

      <path className="blocked" d="M456 258 H494" />
      <path className="x" d="M469 252 l12 12 M481 252 l-12 12" />
      <rect className="node node--out" x="494" y="236" width="80" height="44" rx="12" />
      <text className="t-out" x="534" y="263" textAnchor="middle">Internet</text>
      <text className="t-sub" x="534" y="300" textAnchor="middle">NO EGRESS</text>
    </svg>
  );
}

export default function Security() {
  return (
    <section className="section section--alt" id="security">
      <div className="container security">
        <div className="security__copy">
          <Reveal as="header" className="section-head">
            <p className="eyebrow">
              <span className="num">05</span>SECURITY &amp; DEPLOYMENT
            </p>
            <h2 className="display">
              <span className="ln">Security by architecture,</span> <span className="ln">not by policy</span>
            </h2>
            <p className="lead">
              Financial data is your most valuable asset. Everything we offer can be delivered inside your own data center
              or private cloud — models, data and logs never leave your perimeter.
            </p>
          </Reveal>
          <div className="sec-list">
            {ITEMS.map((it, i) => (
              <Reveal className="sec-item" delay={i % 2 ? 0.06 : undefined} key={it.title}>
                <span className="sec-item__icon">
                  <Icon name={it.icon} />
                </span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal as="figure" className="arch" delay={0.1}>
          <ArchitectureDiagram />
        </Reveal>
      </div>
    </section>
  );
}
