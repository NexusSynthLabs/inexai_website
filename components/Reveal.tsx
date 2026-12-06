'use client';

import { createElement, type CSSProperties, type HTMLAttributes, type JSX } from 'react';
import { useReveal } from '@/lib/useReveal';

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Element to render (default: div). */
  as?: keyof JSX.IntrinsicElements;
  /** Transition delay in seconds (sets the --d custom property). */
  delay?: number;
  href?: string;
};

/** Fades/slides its element in the first time it scrolls into view (adds .is-in to .reveal). */
export default function Reveal({ as = 'div', className, delay, style, children, ...rest }: RevealProps) {
  const [ref, shown] = useReveal<HTMLElement>();
  const merged: CSSProperties | undefined = delay ? { ...style, '--d': `${delay}s` } : style;
  const cls = [className, 'reveal', shown ? 'is-in' : ''].filter(Boolean).join(' ');
  return createElement(as, { ...rest, ref, style: merged, className: cls }, children);
}
