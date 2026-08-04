import { useLayoutEffect } from 'react';

/** Locks page scroll while `locked` is true, compensating for the scrollbar so
 *  the layout does not jump. Nested locks are reference-counted, so two open
 *  panels cannot unlock each other. */
let lockCount = 0;
let previousOverflow = '';
let previousPaddingRight = '';

export function useLockBodyScroll(locked: boolean): void {
  useLayoutEffect(() => {
    if (!locked) return;

    if (lockCount === 0) {
      const { body } = document;
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      previousOverflow = body.style.overflow;
      previousPaddingRight = body.style.paddingRight;
      body.style.overflow = 'hidden';
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    }
    lockCount += 1;

    return () => {
      lockCount -= 1;
      if (lockCount === 0) {
        document.body.style.overflow = previousOverflow;
        document.body.style.paddingRight = previousPaddingRight;
      }
    };
  }, [locked]);
}
