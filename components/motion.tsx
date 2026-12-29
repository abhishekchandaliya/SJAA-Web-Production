import React, { useEffect, useRef, useState } from 'react';
import tones from '../data/image-tones.json';
import dims from '../data/image-sizes.json';
import { srcSetOf } from './picture';

export { srcSetOf };

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True once the element has come into view (stays true). */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { setInView(true); io.disconnect(); }
    }, { threshold, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return { ref, inView };
}

/** Heading that rises into place once. Keeps the classes it is given. */
export const Rise: React.FC<{ as?: 'h1' | 'h2' | 'h3' | 'span'; className?: string; delay?: number; children: React.ReactNode }> = ({ as = 'h2', className = '', delay = 0, children }) => {
  const { ref, inView } = useInView<HTMLHeadingElement>(0.1);
  const Tag = as as any;
  return (
    <Tag ref={ref} className={`${className} rise ${inView ? 'is-in' : ''}`} style={{ '--d': `${delay}ms` } as React.CSSProperties}>
      <span>{children}</span>
    </Tag>
  );
};

/** Fills its (relative) parent and uncovers its content once. */
export const Uncover: React.FC<{ delay?: number; children: React.ReactNode }> = ({ delay = 0, children }) => {
  const { ref, inView } = useInView<HTMLSpanElement>(0.15);
  return (
    <span ref={ref} className={`uncover absolute inset-0 block ${inView ? 'is-in' : ''}`} style={{ '--d': `${delay}ms` } as React.CSSProperties}>
      <span className="uncover-inner block">{children}</span>
    </span>
  );
};

/** Number that counts up once, e.g. "350+". */
export const CountUp: React.FC<{ value: string; className?: string }> = ({ value, className }) => {
  const { ref, inView } = useInView<HTMLParagraphElement>(0.5);
  const target = parseInt(value, 10);
  const suffix = value.replace(/^\d+/, '');
  const [n, setN] = useState(() => (reducedMotion() ? target : 0));
  useEffect(() => {
    if (!inView || reducedMotion()) { if (inView) setN(target); return; }
    const total = target < 10 ? 700 : 1600;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / total);
      setN(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    // The final number is guaranteed even if the browser pauses animation
    const done = window.setTimeout(() => setN(target), total + 400);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); };
  }, [inView, target]);
  return (
    <p ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{n}{suffix}</span>
    </p>
  );
};

// Pictures start loading about three screens before they are reached, so they are ready when the reader gets there
let watcher: IntersectionObserver | null = null;
const watch = (el: HTMLImageElement) => {
  if (!('IntersectionObserver' in window)) return () => {};
  watcher ||= new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    (e.target as HTMLImageElement).loading = 'eager';
    watcher!.unobserve(e.target);
  }), { rootMargin: '2600px 1200px' });
  watcher.observe(el);
  return () => watcher?.unobserve(el);
};

/** Picture that sends every screen the lightest file that still looks sharp, and shows the picture's own colour while it loads. */
export const Pic: React.FC<React.ImgHTMLAttributes<HTMLImageElement> & { src: string }> = ({ src, sizes = '100vw', loading = 'lazy', style, ...rest }) => {
  const el = useRef<HTMLImageElement>(null);
  const srcSet = srcSetOf(src);
  const key = src.replace('/images/', '');
  const tone = (tones as Record<string, string>)[key];
  const [w, h] = (dims as unknown as Record<string, number[]>)[key] || []; // the browser keeps the right space free
  useEffect(() => (loading === 'lazy' && el.current ? watch(el.current) : undefined), [loading, src]);
  // loading comes before src, otherwise some browsers fetch at once
  return <img ref={el} loading={loading} decoding="async" sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={src} width={w} height={h} style={{ backgroundColor: tone, ...style }} {...rest} />;
};
