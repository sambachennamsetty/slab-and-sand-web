import Lenis from 'lenis';
import { pinProgress } from './scroll-math';

type Frame = (time: number) => void;
const subscribers = new Set<Frame>();
let lenis: Lenis | null = null;
let started = false;

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One requestAnimationFrame loop for the whole page. Lenis advances first, then every section. */
export function startScroll() {
  if (started) return;
  started = true;
  if (!prefersReducedMotion()) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // In-page links glide through Lenis instead of jumping.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!;
    const target = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { duration: 1.4, offset: -72 });
    else target.scrollIntoView();
    history.replaceState(null, '', id);
  });
}

export function onFrame(fn: Frame) {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

/** Run render(p) for one pinned section, only while on screen and only when progress moved. */
export function drive(section: HTMLElement, render: (p: number) => void) {
  let last = -1;
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < 0 || rect.top > vh) return;
    if (Math.abs(p - last) < 0.00005) return;
    last = p;
    render(p);
  });
}
