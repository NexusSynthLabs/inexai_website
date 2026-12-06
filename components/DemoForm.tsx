'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '@/components/Icon';
import { FORM_OPTIONS } from '@/lib/content';
import { useReveal } from '@/lib/useReveal';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const REQUIRED = [
  { id: 'f-name', name: 'name', label: 'Full name', autoComplete: 'name', error: 'Please enter your name' },
  { id: 'f-org', name: 'org', label: 'Organization', autoComplete: 'organization', error: 'Please enter your organization' },
  { id: 'f-email', name: 'email', label: 'Work email', autoComplete: 'email', type: 'email', error: 'Please enter a valid email address' },
];

/** Demo request form. Validates in the browser; nothing is sent yet (see TODO in onSubmit). */
export default function DemoForm() {
  const [ref, shown] = useReveal<HTMLFormElement>();
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const next: Record<string, boolean> = {};
    let firstBad: HTMLInputElement | null = null;
    for (const input of Array.from(form.querySelectorAll<HTMLInputElement>('[required]'))) {
      const v = input.value.trim();
      const ok = v !== '' && (input.type !== 'email' || EMAIL_RE.test(v));
      next[input.name] = !ok;
      if (!ok && !firstBad) firstBad = input;
    }
    setInvalid(next);
    if (firstBad) {
      firstBad.focus();
      return;
    }
    // TODO: send new FormData(form) to your backend, CRM or form service here — e.g. a Route Handler
    // (app/api/demo-request/route.ts) or a Server Action. For now this only shows the success state.
    setDone(true);
  };

  const clear = (name: string) => setInvalid((s) => (s[name] ? { ...s, [name]: false } : s));

  const reset = () => {
    ref.current?.reset();
    setInvalid({});
    setDone(false);
    nameRef.current?.focus();
  };

  return (
    <form
      ref={ref}
      className={`form reveal${shown ? ' is-in' : ''}`}
      style={{ '--d': '.08s' }}
      noValidate
      onSubmit={onSubmit}
    >
      <div className="form__grid">
        {REQUIRED.map((f) => (
          <div className={`field${invalid[f.name] ? ' is-invalid' : ''}`} key={f.id}>
            <label htmlFor={f.id}>
              {f.label} <em>*</em>
            </label>
            <input
              ref={f.name === 'name' ? nameRef : undefined}
              id={f.id}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              required
              aria-describedby={`e-${f.name}`}
              aria-invalid={invalid[f.name] || undefined}
              onInput={() => clear(f.name)}
            />
            <p className="field__err" id={`e-${f.name}`}>
              {f.error}
            </p>
          </div>
        ))}
        <div className="field">
          <label htmlFor="f-phone">Phone</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="f-type">Institution type</label>
          <select id="f-type" name="type" defaultValue="">
            <option value="">Select…</option>
            {FORM_OPTIONS.institution.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-aum">Assets under management</label>
          <select id="f-aum" name="aum" defaultValue="">
            <option value="">Select…</option>
            {FORM_OPTIONS.aum.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <fieldset className="field field--full">
          <legend>Areas of interest (select any)</legend>
          <div className="chips">
            {FORM_OPTIONS.focus.map((o) => (
              <label className="chip-check" key={o.value}>
                <input type="checkbox" name="focus" value={o.value} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field field--full">
          <label htmlFor="f-msg">What would you like to achieve?</label>
          <textarea
            id="f-msg"
            name="message"
            rows={4}
            placeholder="e.g. An agent for first-pass factor screening and backtest validation in our multi-factor equity framework"
          />
        </div>
      </div>
      <div className="form__foot">
        <p className="form__note">
          By submitting, you agree that we may process your information in accordance with our{' '}
          <a href="#">Privacy Policy</a>.
        </p>
        <button className="btn btn--primary" type="submit">
          Request a demo
          <Icon name="i-arrow" />
        </button>
      </div>
      <div className="form__success" hidden={!done}>
        <span className="form__check">
          <Icon name="i-check" />
        </span>
        <h3 ref={successRef} tabIndex={-1}>
          Thanks — we’ve received your request
        </h3>
        <p>Our solutions team will contact you within one business day.</p>
        <button className="btn btn--ghost btn--sm" type="button" onClick={reset}>
          Submit another request
        </button>
      </div>
    </form>
  );
}
