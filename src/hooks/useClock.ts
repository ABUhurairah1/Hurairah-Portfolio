import { useEffect, useState } from 'react';
import { site } from '@/data/site';

function format(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone,
    }).format(date);
  } catch {
    // Unknown zone — fall back to local time rather than rendering nothing.
    return date.toLocaleTimeString('en-GB');
  }
}

/**
 * Live clock for the header and mobile menu. The template ran a bare
 * `setInterval` that was never cleared and ignored the site's timezone;
 * this ticks aligned to the second boundary and cleans up on unmount.
 */
export function useClock(timeZone: string = site.timezone): string {
  const [time, setTime] = useState(() => format(new Date(), timeZone));

  useEffect(() => {
    let timeout: number;

    const tick = () => {
      const now = new Date();
      setTime(format(now, timeZone));
      timeout = window.setTimeout(tick, 1000 - now.getMilliseconds());
    };

    tick();
    return () => window.clearTimeout(timeout);
  }, [timeZone]);

  return time;
}
