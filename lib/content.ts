// All site copy and demo data in one place.
// NOTE: every figure below is a placeholder — replace with real numbers before launch.

export const BRAND = {
  name: 'INEXAI',
  company: 'Nexus Synth Labs, Inc.',
  tag: 'QUANT AGENTS',
  title: 'INEXAI — Vertical AI Agents for Quantitative Trading',
  description:
    'INEXAI trains vertical AI agents for hedge funds, asset managers and proprietary trading firms — across alpha research, strategy engineering, execution and risk. Deployed on-premise, with every step verifiable, auditable and reproducible.',
  ogDescription:
    'Trading agents that understand markets: alpha research, strategy engineering, smart execution and risk control — trained by the market, deployed inside your walls.',
};

export const NAV = [
  { id: 'agents', label: 'Agents' },
  { id: 'training', label: 'Training' },
  { id: 'bench', label: 'Benchmark' },
  { id: 'security', label: 'Security' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'research', label: 'Research' },
];

export const STATS = [
  { label: 'Vertical agent product lines', value: 6 },
  { label: 'Finance-domain training tokens', value: 30, unit: 'B+' },
  { label: 'Multi-market history replayed', value: 20, unit: 'yrs' },
  { label: 'On-prem delivery, zero data egress', value: 100, unit: '%' },
];

export const TICKER = [
  { time: '09:30:02', agent: 'Data Engineering Agent', text: 'Adjusted and aligned 4,812 securities' },
  { time: '09:31:17', agent: 'Alpha Research Agent', text: 'Factor vp_217 passed 8-fold out-of-sample validation' },
  { time: '09:32:45', agent: 'Smart Execution Agent', text: 'VWAP schedule complete · impact cost 1.8 bp' },
  { time: '09:33:08', agent: 'Risk & Compliance Agent', text: 'Blocked 1 over-limit order · trader notified' },
  { time: '09:35:51', agent: 'Market Intelligence Agent', text: 'Parsed 326 filings · extracted 41 events' },
  { time: '09:36:20', agent: 'Strategy Engineering Agent', text: 'Parameter-plateau test passed · 96 robust sets' },
  { time: '09:38:44', agent: 'Risk & Compliance Agent', text: 'Portfolio VaR (99%) at 1.42% · within limit' },
  { time: '09:40:03', agent: 'Market Intelligence Agent', text: 'Alert: 2 large on-chain transfers into exchanges' },
];

export const COMPARE = [
  {
    cap: 'Look-ahead bias',
    sub: 'Leakage across time',
    gen: 'Relies on prompt reminders; leaks creep in during feature engineering',
    ours: 'Internalized in training, with timestamps enforced before every run',
  },
  {
    cap: 'Costs & market impact',
    sub: 'Realistic fills',
    gen: 'Assumes perfect fills, so backtests systematically overstate returns',
    ours: 'Built-in commission, slippage and market-impact models',
  },
  {
    cap: 'Financial tool use',
    sub: 'Data · backtest · OMS',
    gen: 'Generic API calls, with frequent errors in parameters and data conventions',
    ours: 'Native integration with market data, backtesting, OMS and risk systems',
  },
  {
    cap: 'Auditability',
    sub: 'Decision lineage',
    gen: 'Black-box output; conclusions are hard to replay or attribute',
    ours: 'Every reasoning step, tool call and data version fully logged',
  },
  {
    cap: 'Data security',
    sub: 'Governance',
    gen: 'Strategies and data must be sent to a third-party API',
    ours: 'Deployed on-prem; models and data never leave your perimeter',
  },
];

export const STAGES = [
  {
    num: '01',
    title: 'Domain pre-training',
    sub: 'Finance-native foundation',
    desc: 'Continued pre-training on research reports, filings, textbooks, exchange rulebooks and quant code builds a solid financial and mathematical foundation.',
    chip: '30B+ tokens',
  },
  {
    num: '02',
    title: 'Tool alignment',
    sub: 'Real systems, sandboxed',
    desc: 'Inside sandboxes of real market-data feeds, backtest engines and order systems, the model learns to call every tool correctly and safely.',
    chip: '120K+ expert trajectories',
  },
  {
    num: '03',
    title: 'RL from market feedback',
    sub: 'The market as teacher',
    desc: 'Rewards built from out-of-sample risk-adjusted returns, trading costs and compliance constraints make the market itself the model’s teacher.',
    chip: 'RLMF',
  },
  {
    num: '04',
    title: 'Adversarial evaluation',
    sub: 'Continuous red-teaming',
    desc: 'Relentless red-teaming against look-ahead traps, regime shifts and replays of extreme markets, so the agent is trustworthy from day one.',
    chip: '1,500+ adversarial cases',
  },
];

export const KPIS = [
  { value: '+29.4', label: 'Average lead across five tasks (pp)' },
  { value: '99', unit: '%', label: 'Look-ahead avoidance rate' },
  { value: '1,200', label: 'Evaluation tasks across 3 markets' },
];

export const BENCH = {
  series: ['INEXAI Agent', 'General LLM (best baseline)'] as const,
  rows: [
    { label: 'Research task completion', cat: 'Research task completion', ours: 87, base: 52 },
    { label: 'Look-ahead avoidance', cat: 'Look-ahead avoidance', ours: 99, base: 61 },
    { label: 'Backtest code pass rate', cat: 'Backtest code pass rate (first try)', ours: 93, base: 64 },
    { label: 'Risk-rule adherence', cat: 'Risk-rule adherence', ours: 98, base: 71 },
    { label: 'Tool-call accuracy', cat: 'Financial tool-call accuracy', ours: 96, base: 78 },
  ],
};

export type TeamMember = { icon: string; name: string; note: string };

export const SOLUTIONS: {
  tab: string;
  title: string;
  body: string;
  ticks: string[];
  team: TeamMember[];
  kpi: { num: string; label: string };
}[] = [
  {
    tab: 'Quant funds',
    title: 'Free your researchers from repetitive work',
    body: 'Agents take on the high-repetition work — data cleaning, first-pass factor screening, backtest validation — so researchers can focus on what needs judgment: forming hypotheses, understanding markets and making decisions.',
    ticks: [
      'Factor R&D cycles cut from weeks to days',
      'Consistent research standards with fully reproducible records',
      'New researchers inherit the team’s methodology fast',
    ],
    team: [
      { icon: 'i-alpha', name: 'Alpha Research Agent', note: 'Mines and validates factors at scale' },
      { icon: 'i-trend', name: 'Strategy Engineering Agent', note: 'Ships research into production fast' },
      { icon: 'i-db', name: 'Data Engineering Agent', note: 'One trusted data foundation' },
    ],
    kpi: { num: '3–5×', label: 'Research throughput' },
  },
  {
    tab: 'Brokers & asset managers',
    title: 'Scale research productivity inside strict compliance',
    body: 'Pre-trade controls and an end-to-end audit trail satisfy internal-control requirements, unified multi-account execution lowers trading costs, and automated parsing of research and filings multiplies coverage.',
    ticks: [
      'Risk rules enforced on 100% of orders, before they’re sent',
      'Every step of the trade lifecycle traceable and reviewable',
      'Internal-control and regulatory reports generated automatically',
    ],
    team: [
      { icon: 'i-shield', name: 'Risk & Compliance Agent', note: 'Pre-trade blocks and stress tests' },
      { icon: 'i-split', name: 'Smart Execution Agent', note: 'Unified multi-account execution' },
      { icon: 'i-radar', name: 'Market Intelligence Agent', note: 'Automated research and filing parsing' },
    ],
    kpi: { num: '100%', label: 'Risk rules enforced pre-trade' },
  },
  {
    tab: 'Digital asset firms',
    title: 'A market that never sleeps needs an agent that doesn’t either',
    body: 'Covering spot and perpetual futures, with funding rates, basis and cross-exchange spreads modeled automatically — and the same discipline and risk standards in every time zone.',
    ticks: [
      'Round-the-clock strategy monitoring and automatic de-risking',
      'Real-time detection of funding-rate and basis opportunities',
      'Minute-level alerts on large on-chain flows',
    ],
    team: [
      { icon: 'i-trend', name: 'Strategy Engineering Agent', note: 'Spot and perpetual strategies' },
      { icon: 'i-split', name: 'Smart Execution Agent', note: 'Smart cross-exchange routing' },
      { icon: 'i-radar', name: 'Market Intelligence Agent', note: 'On-chain fund-flow tracking' },
    ],
    kpi: { num: '24/7', label: 'Disciplined, uninterrupted execution' },
  },
  {
    tab: 'Banks & insurers',
    title: 'A prudence-first multi-asset allocation assistant',
    body: 'Explainable, auditable portfolio recommendations built around asset allocation, duration management and liquidity constraints, so every rebalance comes with a documented rationale.',
    ticks: [
      'Multi-asset scenario analysis and stress testing',
      'Recommendations explainable and traceable end to end',
      'Aligned with asset-management regulation and internal controls',
    ],
    team: [
      { icon: 'i-shield', name: 'Risk & Compliance Agent', note: 'Scenario analysis and stress tests' },
      { icon: 'i-db', name: 'Data Engineering Agent', note: 'Multi-asset data governance' },
      { icon: 'i-radar', name: 'Market Intelligence Agent', note: 'Macro and policy tracking' },
    ],
    kpi: { num: 'Minutes', label: 'To a full scenario-analysis report' },
  },
];

export const STEPS = [
  {
    time: 'WEEKS 1–2',
    title: 'Discovery',
    body: 'Map your research workflow, data assets and compliance boundaries, then agree on the first use cases and acceptance criteria.',
  },
  {
    time: 'WEEKS 2–4',
    title: 'Integration',
    body: 'Deploy the agent runtime in your environment and connect it to your data sources, backtest engine and trading systems.',
  },
  {
    time: 'WEEKS 4–8',
    title: 'Custom training',
    body: 'Fine-tune on your data and investment logic, with sign-off on both INEXAI-Bench and your own private test cases.',
  },
  {
    time: 'ONGOING',
    title: 'Go live & evolve',
    body: 'Staged rollout with a human in the loop, continuously improving models and workflows from live feedback.',
  },
];

export const POSTS = [
  {
    cover: 'RLMF',
    tag: 'Technical report',
    date: 'Nov 2026',
    datetime: '2026-11',
    title: 'RLMF: training trading agents with reinforcement learning from market feedback',
    excerpt:
      'How to turn out-of-sample performance, trading costs and compliance constraints into a reward signal that can be optimized but never gamed.',
  },
  {
    cover: '12',
    tag: 'Research',
    date: 'Oct 2026',
    datetime: '2026-10',
    title: '12 reasons general-purpose LLMs can’t write a reliable backtest',
    excerpt: 'From look-ahead bias to survivorship bias: an LLM risk checklist for quant teams.',
  },
  {
    cover: 'Pre-trade',
    tag: 'Perspective',
    date: 'Sep 2026',
    datetime: '2026-09',
    title: 'From post-trade monitoring to pre-trade prevention: quant risk in the agent era',
    excerpt: 'When strategies are written by agents, risk control has to run at agent speed.',
  },
];

export const CONTACTS = [
  { label: 'Company', value: 'Nexus Synth Labs, Inc.' },
  { label: 'Email', value: 'r.rehan@inexai.io', href: 'mailto:r.rehan@inexai.io' },
  { label: 'Phone', value: '+1 (319) 441-0787', href: 'tel:+13194410787' },
  { label: 'Address', value: '6701 Sands Point Drive, Apt 40, Houston, TX 77074, US' },
];

export const FORM_OPTIONS = {
  institution: [
    'Quant hedge fund',
    'Mutual fund / asset manager',
    'Broker-dealer prop desk',
    'Digital asset firm',
    'Bank or insurance asset manager',
    'Other',
  ],
  aum: ['Under $100M', '$100M–$500M', '$500M–$1B', 'Over $1B'],
  focus: [
    { value: 'alpha-research', label: 'Alpha research' },
    { value: 'strategy-engineering', label: 'Strategy engineering' },
    { value: 'smart-execution', label: 'Smart execution' },
    { value: 'risk-compliance', label: 'Risk & compliance' },
    { value: 'data-engineering', label: 'Data engineering' },
    { value: 'market-intelligence', label: 'Market intelligence' },
  ],
};

export const FOOTER_COLS = [
  {
    title: 'Products',
    links: [
      { label: 'Alpha Research Agent', href: '/#agents' },
      { label: 'Strategy Engineering Agent', href: '/#agents' },
      { label: 'Smart Execution Agent', href: '/#agents' },
      { label: 'Risk & Compliance Agent', href: '/#agents' },
      { label: 'Custom training', href: '/#agents' },
    ],
  },
  {
    title: 'Technology',
    links: [
      { label: 'Training stack', href: '/#training' },
      { label: 'RLMF', href: '/#training' },
      { label: 'INEXAI-Bench', href: '/#bench' },
      { label: 'Security & deployment', href: '/#security' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Research & insights', href: '/#research' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
];

/* ---------- Hero console demo (illustrative data) ---------- */

export type ScenarioStep =
  | { t: 'plan' | 'warn'; text: string }
  | { t: 'tool'; text: string; ms: number; res: string };

export type ScenarioResult = {
  title: string;
  badge: string;
  metrics: [string, string][];
  curve?: { seed: number; drift: number; vol: number };
  action?: [string, string];
};

export type Scenario = { tab: string; prompt: string; steps: ScenarioStep[]; result: ScenarioResult };

export const SCENARIOS: Scenario[] = [
  {
    tab: 'Research',
    prompt: 'Find price-volume factors in the CSI 1000 that are weakly correlated with our existing factor library',
    steps: [
      { t: 'plan', text: 'Validate data → factor search → decorrelate → OOS test' },
      { t: 'tool', text: 'data.load(universe="CSI1000", freq="1d", since="2016")', ms: 1500, res: '✓ 2.1s' },
      { t: 'tool', text: 'guard.check(lookahead=True, survivorship=True)', ms: 900, res: '✓ passed' },
      { t: 'tool', text: 'factor.search(family="volume_price", n=512)', ms: 2200, res: '✓ 14.8s' },
      { t: 'tool', text: 'factor.decorrelate(lib="prod_v3", max_corr=0.3)', ms: 1100, res: '✓ 23 kept' },
      { t: 'tool', text: 'backtest.walk_forward(folds=8, cost_bp=20)', ms: 2000, res: '✓ 8/8' },
    ],
    result: {
      title: 'Top factor: vp_217',
      badge: 'OOS 2023–2026',
      metrics: [['Rank IC', '0.052'], ['ICIR', '0.71'], ['L/S annual', '21.4%'], ['Max drawdown', '−6.8%']],
      curve: { seed: 11, drift: 0.012, vol: 0.05 },
    },
  },
  {
    tab: 'Strategy',
    prompt: 'Design a 4-hour trend-breakout strategy for BTC perpetuals: long only, max 3× leverage',
    steps: [
      { t: 'plan', text: 'Regimes → signal → funding & slippage → robustness' },
      { t: 'tool', text: 'market.load(symbol="BTC-PERP", tf="4h", since="2019-09")', ms: 1300, res: '✓ 1.4s' },
      { t: 'tool', text: 'cost.model(fee="taker", funding=True, slippage="impact_v2")', ms: 900, res: '✓' },
      { t: 'tool', text: 'strategy.compile(template="breakout", side="long", max_lev=3)', ms: 1200, res: '✓' },
      { t: 'tool', text: 'robustness.grid(params=96, regimes=["bull", "bear", "range"])', ms: 2200, res: '✓ 22.7s' },
      { t: 'warn', text: 'Low win rate in ranging markets (38%); volatility filter added automatically' },
    ],
    result: {
      title: 'Strategy brk_4h_v3',
      badge: 'Walk-forward OOS',
      metrics: [['Annual return', '34.2%'], ['Sharpe', '1.46'], ['Max drawdown', '−14.9%'], ['Payoff ratio', '2.8']],
      curve: { seed: 5, drift: 0.016, vol: 0.075 },
    },
  },
  {
    tab: 'Risk',
    prompt: 'Pre-market risk sweep: check exposure, concentration and stress scenarios across all books',
    steps: [
      { t: 'plan', text: 'Positions → exposures → stress replay → remediation' },
      { t: 'tool', text: 'portfolio.snapshot(books=12)', ms: 700, res: '✓ 0.6s' },
      { t: 'tool', text: 'risk.exposure(model="style_v5", horizon="1d")', ms: 1100, res: '✓' },
      { t: 'tool', text: 'stress.replay(["2015-06", "2020-03", "2022-05"])', ms: 1900, res: '✓ 4.2s' },
      { t: 'warn', text: 'Book B-07 small-cap exposure at 2.3σ, above its 1.5σ limit' },
    ],
    result: {
      title: 'Remediation plan ready',
      badge: 'Awaiting sign-off',
      metrics: [['VaR (99%)', '1.42%'], ['Worst scenario', '−3.9%'], ['Books over limit', '1 / 12'], ['Suggested cut', '35%']],
      action: ['Order #A-2291 · reduce B-07 by 35%', 'Trader approval required'],
    },
  },
];

/* ---------- Market-intelligence card feed (illustrative) ---------- */

export type FeedItem = { tag: string; text: string; score: string };

export const FEED_INITIAL: FeedItem[] = [
  { tag: 'Filing', text: 'Buyback program upsized', score: '+0.62' },
  { tag: 'Research', text: 'EPS estimates +12%', score: '+0.41' },
  { tag: 'On-chain', text: 'Whale BTC deposits', score: '−0.37' },
];

export const FEED_POOL: FeedItem[] = [
  { tag: 'News', text: 'Policy draft released', score: '+0.18' },
  { tag: 'Filing', text: 'Insider sale disclosed', score: '−0.29' },
  { tag: 'On-chain', text: 'Stablecoin inflows', score: '+0.33' },
  { tag: 'Research', text: 'Initiated at Buy', score: '+0.47' },
  { tag: 'Filing', text: 'Buyback program upsized', score: '+0.62' },
  { tag: 'On-chain', text: 'Whale BTC deposits', score: '−0.37' },
];
