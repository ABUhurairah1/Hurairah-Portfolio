import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Port of `gsapAnimation.js` -> `serviceScroll()`.
 *
 * The original built a paused timeline of card cross-fades, pinned the
 * section, and stepped the timeline via `tweenTo` on each scroll threshold —
 * with hand-rolled velocity tracking to stop fast scrolls from skipping steps,
 * and a `$('a[href^="#"]')` click handler bolted on to suppress the whole
 * thing during anchor navigation.
 *
 * That machinery exists because a `scrub`-less pin needs to know when it is
 * being scrolled versus jumped. `ScrollTrigger.matchMedia` handles the
 * breakpoint switch, and `useGSAP` reverts everything on unmount, so the
 * manual `destroyDesktop()` teardown (which had to strip inline styles by
 * hand) is gone.
 */
export function useServiceScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || reduceMotion) return;

      const cards = gsap.utils.toArray<HTMLElement>('.wg-service-2', section);
      const backgrounds = gsap.utils.toArray<HTMLElement>('.bg-image', section);
      if (cards.length < 2) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1200px)', () => {
        gsap.set(cards, { pointerEvents: 'none' });
        gsap.set(cards[0], { pointerEvents: 'auto' });
        gsap.set(backgrounds.slice(1), { opacity: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: `+=${(cards.length - 1) * 1000}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          const next = cards[index + 1];
          if (!next) return;

          const mini = card.querySelector<HTMLElement>('.image-2');
          if (mini) {
            timeline.to(mini, {
              left: 0,
              width: 424,
              height: 530,
              opacity: 0,
              duration: 1,
              ease: 'power2.out',
            });
          }

          timeline.to(
            card,
            {
              opacity: 0,
              duration: 0.8,
              ease: 'power2.out',
              onStart: () => gsap.set(card, { pointerEvents: 'none' }),
              onReverseComplete: () => gsap.set(card, { pointerEvents: 'auto' }),
            },
            '<'
          );

          timeline.fromTo(
            next,
            { scale: 0.95, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 1,
              ease: 'power2.out',
              onStart: () => gsap.set(next, { pointerEvents: 'auto' }),
              onReverseComplete: () => gsap.set(next, { pointerEvents: 'none' }),
            },
            '<'
          );

          const current = backgrounds[index];
          const upcoming = backgrounds[index + 1];
          if (current && upcoming) {
            timeline.to(current, { opacity: 0, duration: 1, ease: 'power2.out' }, '<');
            timeline.fromTo(
              upcoming,
              { opacity: 0 },
              { opacity: 1, duration: 1, ease: 'power2.out' },
              '<'
            );
          }
        });

        return () => {
          gsap.set([...cards, ...backgrounds], { clearProps: 'all' });
        };
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return sectionRef;
}
