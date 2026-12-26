import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './CustomCursor.css';

type CursorMode = 'default' | 'interactive' | 'view' | 'text';

const VIEW_SELECTOR =
  '.wk-row, .wk-stage-media, .pj-card-media, .pj-nav-card, .pj-gallery-item';
const INTERACTIVE_SELECTOR =
  'a[href], button, summary, [role="button"], [role="tab"], [role="option"], label[for]';
const TEXT_SELECTOR = 'input:not([type="checkbox"]):not([type="radio"]), textarea';

/**
 * GSAP-driven studio reticle cursor for desktop fine pointers:
 * - Instant inner core dot + spring-lagged outer architectural ring
 * - Morphs into a Signal Crimson "VIEW" badge over project showcases
 * - Expands with crimson halo over interactive buttons/links
 * - Emits a subtle crimson ripple on click
 * - Never blocks clicks (`pointer-events: none`) & hides on touch / reduced motion
 */
export function CustomCursor() {
  const reduceMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const ripple = rippleRef.current;
    if (!dot || !ring || !ripple) return;

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.3, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.3, ease: 'power3.out' });

    let shown = false;

    const onMove = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        setVisible(true);
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = e.target as Element | null;
      if (!target) {
        setMode('default');
        return;
      }
      if (target.closest(TEXT_SELECTOR)) {
        setMode('text');
      } else if (target.closest(VIEW_SELECTOR)) {
        setMode('view');
      } else if (target.closest(INTERACTIVE_SELECTOR)) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onDown = (e: PointerEvent) => {
      setPressed(true);
      gsap.to(ring, { scale: 0.84, duration: 0.14, ease: 'power2.out' });
      gsap.fromTo(
        ripple,
        { x: e.clientX, y: e.clientY, scale: 0.6, opacity: 0.85 },
        { scale: 3.4, opacity: 0, duration: 0.52, ease: 'power3.out' }
      );
    };

    const onUp = () => {
      setPressed(false);
      gsap.to(ring, { scale: 1, duration: 0.24, ease: 'power3.out' });
    };

    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  const rootClass = [
    'cx-cursor-root',
    visible ? 'is-visible' : '',
    mode !== 'default' ? `is-${mode}` : '',
    pressed ? 'is-pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClass} aria-hidden="true">
      <div ref={rippleRef} className="cx-ripple" />
      <div ref={ringRef} className="cx-ring">
        <span className="cx-label">VIEW</span>
      </div>
      <div ref={dotRef} className="cx-dot" />
    </div>
  );
}
