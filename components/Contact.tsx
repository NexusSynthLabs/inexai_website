import DemoForm from '@/components/DemoForm';
import Reveal from '@/components/Reveal';
import { CONTACTS } from '@/lib/content';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <Reveal className="contact__copy">
          <p className="eyebrow">
            <span className="num">08</span>CONTACT
          </p>
          <h2 className="display">
            Give your team its first <span className="gold-text nowrap">AI quant researcher</span>
          </h2>
          <p className="lead">
            Leave your details and our solutions team will be in touch within one business day to arrange a demo built
            around your real workflows.
          </p>
          {/* Placeholder contact details: replace before launch (lib/content.ts) */}
          <ul className="contact__list">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <span>{c.label}</span>
                {c.href ? <a href={c.href}>{c.value}</a> : <span>{c.value}</span>}
              </li>
            ))}
          </ul>
        </Reveal>

        <DemoForm />
      </div>
    </section>
  );
}
