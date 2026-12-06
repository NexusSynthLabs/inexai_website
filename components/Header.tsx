'use client';

import { useEffect, useRef, useState } from 'react';
import { BrandLockup } from '@/components/Icon';
import { BRAND, NAV } from '@/lib/content';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Solid background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock page scroll, close on Escape or when the viewport grows past the breakpoint.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    let t: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => window.innerWidth > 1080 && setOpen(false), 150);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const sections = document.querySelectorAll('main > section[id]');
    if (!sections.length) return;
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href="/#top" aria-label={`${BRAND.name} — home`}>
            <BrandLockup name={BRAND.name} tag={BRAND.tag} />
          </a>
          <nav className="nav" aria-label="Primary">
            {NAV.map((n) => (
              <a key={n.id} href={`/#${n.id}`} className={active === n.id ? 'is-active' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="header-cta">
            <a className="btn btn--primary btn--sm" href="/#contact">
              Book a demo
            </a>
            <button
              ref={toggleRef}
              className="menu-toggle"
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <nav
        className="mobile-menu"
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        onClick={(e) => (e.target as Element).closest('a') && setOpen(false)}
      >
        {NAV.map((n) => (
          <a key={n.id} href={`/#${n.id}`}>
            {n.label}
          </a>
        ))}
        <a className="btn btn--primary" href="/#contact">
          Book a demo
        </a>
      </nav>
    </>
  );
}
