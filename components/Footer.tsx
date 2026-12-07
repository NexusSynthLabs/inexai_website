import CurrentYear from '@/components/CurrentYear';
import { BrandLockup } from '@/components/Icon';
import { BRAND, FOOTER_COLS } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="/#top" aria-label={`${BRAND.name} — back to top`}>
              <BrandLockup name={BRAND.name} tag={BRAND.tag} />
            </a>
            <p>
              Vertical AI agents, trained for quantitative trading.
              <br />
              Every quant team deserves its own AI researcher.
            </p>
          </div>
          {FOOTER_COLS.map((col) => (
            <nav className="footer-col" aria-label={col.title} key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((l) => (
                <a href={l.href} key={l.label}>
                  {l.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <p className="disclaimer">
          Risk disclosure: The content of this website is provided solely to describe the company’s technology and
          products. It does not constitute investment advice, an offer or solicitation, or a promise of returns. All
          backtest, benchmark and demo figures shown are based on historical or simulated environments and are not
          indicative of future performance. Investing involves risk, including the possible loss of principal.
        </p>
        <div className="footer-bottom">
          <span>
            © <CurrentYear /> {BRAND.company} All rights reserved.
          </span>
          <span className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            {/* <span>ICP filing no. XXXXXXXX</span> — required before hosting on a server in mainland China */}
          </span>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">
        {BRAND.name.toUpperCase()}
      </div>
    </footer>
  );
}
