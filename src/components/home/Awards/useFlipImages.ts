import { useRef } from 'react';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Port of `gsapAnimation.js` -> `gsapA2()`: six award covers gather to the
 * centre, then fan out into an overlapping arc.
 *
 * The original hard-coded six offset values in a chain of `if (i === n)`
 * returns and re-ran `animate()` on every resize event without debouncing,
 * killing tweens by selector each time. Here the offsets are computed from the
 * index, and `gsap.matchMedia` handles the mobile/desktop split so the resize
 * listener disappears entirely.
 */
export function useFlipImages() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const cards = gsap.utils.toArray<HTMLElement>('.flip-image', container);
      if (cards.length === 0) return;

      if (reduceMotion) {
        gsap.set(cards, { clearProps: 'all', opacity: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      const build = (isMobile: boolean) => () => {
        const cardSize = isMobile ? 150 : 325;
        const centerX = container.clientWidth / 2 - cardSize / 2;
        const centerY = container.clientHeight / 2 - cardSize / 2;

        // Symmetric fan, outermost card first: the first half spreads up/left
        // by the magnitudes below, the second half mirrors them down/right.
        // These are the original's six hand-written offsets, expressed once.
        const half = Math.ceil(cards.length / 2);
        const stepX = isMobile ? [180, 110, 40] : [400, 240, 80];
        const stepY = isMobile ? [120, 70, 25] : [300, 180, 60];

        const offsetFor = (index: number, steps: number[]) => {
          const rank = index < half ? index : cards.length - 1 - index;
          const magnitude = steps[Math.min(rank, steps.length - 1)];
          return index < half ? -magnitude : magnitude;
        };

        cards.forEach((card, index) => {
          card.style.position = 'absolute';
          card.style.zIndex = String(index + 1);
        });

        const timeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(cards, {
            x: centerX,
            y: centerY,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
          })
          .to(cards, {
            x: (i: number) => centerX + offsetFor(i, stepX),
            y: (i: number) => centerY + offsetFor(i, stepY),
            rotation: -10,
            rotateX: 4,
            rotateY: 10,
            duration: 1,
            ease: 'power2.out',
            delay: 0.3,
          });

        return () => {
          gsap.set(cards, { clearProps: 'all' });
        };
      };

      mm.add('(max-width: 766px)', build(true));
      mm.add('(min-width: 767px)', build(false));

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [reduceMotion] }
  );

  return containerRef;
}
