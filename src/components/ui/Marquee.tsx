import type { CSSProperties, ReactNode } from 'react';
import './Marquee.css';

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full cycle. Lower is faster. */
  duration?: number;
  direction?: 'left' | 'right' | 'up';
  /** How many times the content repeats. Needs >= 2 for a seamless loop. */
  repeat?: number;
  className?: string;
}

/**
 * Replaces `infinityslide.js` (7.5 KB of jQuery that cloned nodes and animated
 * `margin` on a timer) with a CSS keyframe translation, which the compositor
 * runs off the main thread.
 *
 * Content is duplicated `repeat` times and the track translates by exactly
 * `100% / repeat`, so the loop point is seamless. The whole thing is
 * `aria-hidden` for repeats past the first, since it is decorative repetition.
 */
export function Marquee({
  children,
  duration = 20,
  direction = 'left',
  repeat = 3,
  className,
}: MarqueeProps) {
  const style = {
    '--marquee-duration': `${duration}s`,
    '--marquee-shift': `${100 / repeat}%`,
  } as CSSProperties;

  return (
    <div className={['marquee', `marquee--${direction}`, className].filter(Boolean).join(' ')}>
      <div className="marquee__track" style={style}>
        {Array.from({ length: repeat }, (_, index) => (
          <div className="marquee__group" key={index} aria-hidden={index > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
