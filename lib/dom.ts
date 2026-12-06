// Browser-only helpers: call these from effects and event handlers, never during render.

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  let t: ReturnType<typeof setTimeout> | undefined;
  const wrapped = (...args: A) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
  wrapped.cancel = () => clearTimeout(t);
  return wrapped;
}

/** Calls cb whenever the element enters or leaves the viewport. Returns a disposer. */
export function watchVisibility(el: Element, cb: (visible: boolean) => void, opts?: IntersectionObserverInit) {
  const io = new IntersectionObserver(([e]) => cb(e.isIntersecting), opts);
  io.observe(el);
  return () => io.disconnect();
}

export const MONO = '"SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';
