import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

/** Server/prerender snapshot: assume motion is allowed so markup matches. */
function getServerSnapshot() {
  return false;
}

/** True when the visitor has asked the OS to reduce motion. Every animation in
 *  the app is gated on this; the original template honoured it nowhere. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
