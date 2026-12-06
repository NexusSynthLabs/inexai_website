import { useEffect, useRef, useState } from 'react';

// One shared observer for every scroll-reveal element on the page.
let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, () => void>();

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const cb = callbacks.get(e.target);
          callbacks.delete(e.target);
          observer?.unobserve(e.target);
          cb?.();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
  }
  return observer;
}

/** One-shot "has this scrolled into view yet?" — returns a ref to attach and the flag. */
export function useReveal<T extends Element = HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    callbacks.set(el, () => setShown(true));
    io.observe(el);
    return () => {
      callbacks.delete(el);
      io.unobserve(el);
    };
  }, []);
  return [ref, shown] as const;
}
