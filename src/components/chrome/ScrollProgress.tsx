import { useRef } from 'react';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/** Ultra-thin indigo-to-cyan scroll progress hairline pinned to the top edge. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(() => {
    if (reduceMotion || !barRef.current) return;
    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
  }, [reduceMotion]);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 5000,
        transformOrigin: 'left center',
        transform: 'scaleX(0)',
        background: 'linear-gradient(90deg, var(--primary) 0%, var(--primary-bright) 100%)',
        pointerEvents: 'none',
      }}
    />
  );
}
