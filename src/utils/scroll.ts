import { getLenis } from '@/hooks/useSmoothScroll';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smoothly scrolls to a selector or offset, through Lenis when it is running
 *  and via the native API otherwise. */
export function scrollTo(target: string | number, offset = 0): void {
  const lenis = getLenis();
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

  if (lenis) {
    lenis.scrollTo(target, { offset, immediate: prefersReducedMotion() });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target + offset, behavior });
    return;
  }

  const el = document.querySelector(target);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior });
}

export function scrollToTop(): void {
  scrollTo(0);
}
