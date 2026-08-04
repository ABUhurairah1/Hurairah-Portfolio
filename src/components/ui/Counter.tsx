import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface CounterProps {
  /** Final value. The template stored this in `data-number` — not odometer's
   *  standard `data-to`, which is why the odometer library never drove it. */
  value: number;
  duration?: number;
  className?: string;
}

/**
 * Replaces `.odometer` plus the jQuery scroll handler in `main.js`.
 * Counts up once when the element first enters the viewport, using an
 * IntersectionObserver instead of a scroll listener that ran on every frame.
 */
export function Counter({ value, duration = 1600, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const reduceMotion = usePrefersReducedMotion();

  // With reduced motion the final value is shown immediately, derived rather
  // than pushed through state so no extra render is needed.
  const shown = reduceMotion ? value : display;

  useEffect(() => {
    if (reduceMotion) return;

    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        // easeOutExpo — matches the deceleration of the original odometer.
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setDisplay(Math.round(eased * value));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  );
}
