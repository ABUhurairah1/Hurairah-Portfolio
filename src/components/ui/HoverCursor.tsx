import { useEffect, useRef, type ReactNode } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface HoverCursorProps {
  children: ReactNode;
  className?: string;
}

/**
 * Port of `gsapAnimation.js` -> `mouseHover()`: the `.tf-mouse` element eases
 * toward the pointer while it is over the card, and returns to centre on
 * leave.
 *
 * The rAF loop is cancelled on unmount (the original left one running per card
 * for the life of the page) and the whole effect is inert on touch devices and
 * under reduced motion.
 */
export function HoverCursor({ children, className }: HoverCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const hasFinePointer = useMediaQuery('(pointer: fine)');
  const enabled = !reduceMotion && hasFinePointer;

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    const cursor = container?.querySelector<HTMLElement>('.tf-mouse');
    if (!container || !cursor) return;

    const current = {
      x: container.clientWidth / 2,
      y: container.clientHeight / 2,
    };
    let target = { ...current };
    let frame = 0;

    const apply = () => {
      cursor.style.left = `${current.x}px`;
      cursor.style.top = `${current.y}px`;
    };
    apply();

    const animate = () => {
      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      apply();

      if (Math.abs(target.x - current.x) > 0.5 || Math.abs(target.y - current.y) > 0.5) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    const onEnter = () => cursor.classList.add('hover');
    const onMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      target = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (frame === 0) frame = requestAnimationFrame(animate);
    };
    const onLeave = () => {
      cursor.classList.remove('hover');
      target = { x: container.clientWidth / 2, y: container.clientHeight / 2 };
      if (frame === 0) frame = requestAnimationFrame(animate);
    };

    container.addEventListener('mouseenter', onEnter);
    container.addEventListener('mousemove', onMove);
    container.addEventListener('mouseleave', onLeave);

    return () => {
      container.removeEventListener('mouseenter', onEnter);
      container.removeEventListener('mousemove', onMove);
      container.removeEventListener('mouseleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return (
    <div ref={containerRef} className={['main-mouse-hover', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
