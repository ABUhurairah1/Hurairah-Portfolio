import { useRef, type RefObject } from 'react';
import { gsap, useGSAP, ScrollTrigger, SplitText } from './useGsap';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Port of `gsapAnimation.js` -> `scrollEffectFade()` and `changetext()`.
 *
 * Both keyed off class names in the original, and the markup keeps those class
 * names verbatim, so the reveals port without touching a single element:
 *
 *   .effectFade            base fade-in
 *   .fadeUp / .fadeDown    +/- 50px on Y
 *   .fadeLeft / .fadeRight -/+ 50px on X
 *   .fadeRotateX           3D rotate-in (hero wordmark)
 *   .fadeZoom              scale 0.8 -> 1
 *   .no-div                animate the element itself, skip the clip wrapper
 *   .view-visible          trigger later (top 101% instead of top 95%)
 *   [data-delay]           per-element delay in seconds
 *   .text-color-change     SplitText per-character colour fill, scrubbed
 *
 * Two things differ from the original, both deliberate:
 *  - everything is scoped to `containerRef` and reverted by `useGSAP` on
 *    unmount, so route changes no longer leak ScrollTriggers;
 *  - `prefers-reduced-motion` short-circuits the whole thing and leaves the
 *    content visible, which the jQuery version never did.
 */
export function useGsapReveal(containerRef: RefObject<HTMLElement | null>) {
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      if (reduceMotion) {
        // Drop anything a previous animated pass left inline; the visibility
        // itself is restored by the reduced-motion block in animation.css,
        // since `.effectFade { opacity: 0 }` comes from the stylesheet.
        gsap.set(root.querySelectorAll('.effectFade, .flip-image'), {
          clearProps: 'all',
        });
        return;
      }

      root.querySelectorAll<HTMLElement>('.effectFade').forEach((el) => {
        const fromVars: gsap.TweenVars = { autoAlpha: 0 };
        const toVars: gsap.TweenVars = {
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
        };
        toVars.delay = el.dataset.delay ? parseFloat(el.dataset.delay) : 0;

        const classes = el.classList;
        const needsWrapper = classes.contains('fadeUp') && !classes.contains('no-div');

        // The original inserted an overflow-hidden div so the upward slide is
        // clipped. Reuse an existing wrapper on re-run instead of nesting more.
        let wrapper: HTMLElement | null = null;
        if (needsWrapper) {
          const parent = el.parentElement;
          if (parent?.dataset.revealWrapper === 'true') {
            wrapper = parent;
          } else if (parent) {
            wrapper = document.createElement('div');
            wrapper.classList.add('overflow-hidden');
            wrapper.dataset.revealWrapper = 'true';
            parent.insertBefore(wrapper, el);
            wrapper.appendChild(el);
          }
        }

        if (classes.contains('fadeUp')) {
          fromVars.y = 50;
          toVars.y = 0;
        } else if (classes.contains('fadeDown')) {
          fromVars.y = -50;
          toVars.y = 0;
        } else if (classes.contains('fadeLeft')) {
          fromVars.x = -50;
          toVars.x = 0;
        } else if (classes.contains('fadeRight')) {
          fromVars.x = 50;
          toVars.x = 0;
        } else if (classes.contains('fadeRotateX')) {
          fromVars.rotationX = 45;
          fromVars.yPercent = 100;
          fromVars.transformOrigin = 'top center -50';
          toVars.rotationX = 0;
          toVars.yPercent = 0;
          toVars.transformOrigin = 'top center -50';
          if (wrapper) wrapper.style.perspective = '400px';
        } else if (classes.contains('fadeZoom')) {
          fromVars.scale = 0.8;
          toVars.scale = 1;
        }

        gsap.set(el, fromVars);
        gsap.to(el, {
          ...toVars,
          scrollTrigger: {
            trigger: el,
            start: classes.contains('view-visible') ? 'top 101%' : 'top 95%',
            toggleActions: 'play none none none',
          },
        });
      });

      // --- .text-color-change: characters fill from dim to white on scroll ---
      root.querySelectorAll<HTMLElement>('.text-color-change').forEach((el) => {
        // SplitText's own `aria: 'auto'` puts an aria-label on the container,
        // which is invalid on a <p> or <div> (both have implicit roles that
        // prohibit it). Instead the shredded copy is hidden from assistive
        // tech and the original sentence is kept alongside it, intact.
        const text = el.textContent ?? '';
        if (!el.dataset.a11yMirrored && text.trim()) {
          const mirror = document.createElement('p');
          mirror.className = 'visually-hidden';
          mirror.textContent = text;
          el.insertAdjacentElement('afterend', mirror);
          el.setAttribute('aria-hidden', 'true');
          el.dataset.a11yMirrored = 'true';
        }

        const words = new SplitText(el, {
          type: 'words',
          wordsClass: 'word-wrapper',
          aria: 'none',
        });
        const chars = new SplitText(words.words, {
          type: 'chars',
          charsClass: 'char-wrapper',
          aria: 'none',
        });

        gsap.set(chars.chars, { color: '#FFFFFF52' });
        gsap.to(chars.chars, {
          color: '#ffffff',
          stagger: { each: 0.03, from: 'start' },
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
            end: 'bottom 20%',
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: containerRef, dependencies: [reduceMotion] }
  );
}

/** Convenience: a ref plus the reveal wiring already attached. */
export function useRevealContainer<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useGsapReveal(ref);
  return ref;
}
