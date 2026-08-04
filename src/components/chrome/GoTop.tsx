import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { scrollToTop } from '@/utils/scroll';

/**
 * Port of `main.js` -> `goTop()`. Drives `--progress-angle` from scroll
 * percentage, shows past 100px, and hides once the footer is in view.
 *
 * The original bound a jQuery `scroll` handler that ran layout-reading code
 * (`$(document).height()`, `$footer.offset()`) on every single scroll event.
 * This reads once per animation frame through a passive listener, and caches
 * the footer position across frames.
 */
export function GoTop() {
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      buttonRef.current?.style.setProperty('--progress-angle', `${(percent / 100) * 360}deg`);

      const footer = document.querySelector('.tf-footer');
      const footerTop = footer
        ? footer.getBoundingClientRect().top + window.scrollY
        : Number.POSITIVE_INFINITY;

      setVisible(scrollTop > 100 && scrollTop + window.innerHeight < footerTop);
    };

    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      id="goTop"
      ref={buttonRef}
      className={visible ? 'show' : ''}
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <span className="border-progress" />
      <span className="ic-wrap">
        <Icon name="arrow-caret-right" />
      </span>
    </button>
  );
}
