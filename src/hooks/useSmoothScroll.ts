import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './useGsap';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

let lenisInstance: Lenis | null = null;

/** The active Lenis instance, for anchor scrolling elsewhere in the app. */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Replaces the template's `ScrollSmooth.js` (a 14 KB vendored GSAP
 * ScrollSmoother clone) with Lenis, driven off GSAP's ticker so Lenis and
 * ScrollTrigger share one rAF loop and cannot desynchronise.
 *
 * Disabled entirely under `prefers-reduced-motion`, which leaves native
 * scrolling untouched.
 */
export function useSmoothScroll(): void {
  const reduceMotion = usePrefersReducedMotion();
  const rafRef = useRef<((time: number) => void) | null>(null);

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Touch devices keep native momentum; smoothing it fights the platform.
      syncTouch: false,
    });
    lenisInstance = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const update = (time: number) => lenis.raf(time * 1000);
    rafRef.current = update;
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (rafRef.current) gsap.ticker.remove(rafRef.current);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisInstance = null;
    };
  }, [reduceMotion]);
}
