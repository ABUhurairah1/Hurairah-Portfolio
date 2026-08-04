import { useCallback, useEffect, useState } from 'react';
import { ACCENTS, ACCENT_STORAGE_KEY, DEFAULT_ACCENT } from '@/data/theme';

function isValidAccent(value: string | null): value is string {
  return value != null && ACCENTS.some((a) => a.id === value);
}

function readStored(): string {
  try {
    const stored = localStorage.getItem(ACCENT_STORAGE_KEY);
    return isValidAccent(stored) ? stored : DEFAULT_ACCENT;
  } catch {
    return DEFAULT_ACCENT;
  }
}

/**
 * Reads/writes the accent theme. The attribute lands on `<html>` (the template
 * put it on `<body>`, which meant nothing outside `#root` could theme) and is
 * mirrored to localStorage; index.html applies it before first paint so there
 * is no flash of the default colour.
 */
export function useAccentColor() {
  const [accent, setAccentState] = useState<string>(() =>
    typeof window === 'undefined' ? DEFAULT_ACCENT : readStored()
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-color-primary', accent);
  }, [accent]);

  const setAccent = useCallback((id: string) => {
    if (!isValidAccent(id)) return;
    setAccentState(id);
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, id);
    } catch {
      // Private browsing / storage disabled — the accent still applies for
      // this session, it just will not persist.
    }
  }, []);

  return { accent, setAccent, accents: ACCENTS };
}
