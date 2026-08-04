import { useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { mobileNavItems } from '@/data/nav';
import { site, socials } from '@/data/site';
import { useClock } from '@/hooks/useClock';
import { useAnchorNav } from '@/hooks/useAnchorNav';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { Icon } from '@/components/ui/Icon';
import { Marquee } from '@/components/ui/Marquee';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  id: string;
}

/**
 * One component in place of two: the home page had a bespoke `.offcanvas-menu`
 * driven by `main.js`, while the four blog pages had a Bootstrap `#mobileMenu`
 * offcanvas. They rendered near-identical markup through completely different
 * mechanisms.
 *
 * Adds what neither had: a focus trap, Escape to close, a scroll lock, and
 * `aria-expanded`/`aria-controls` wired to the trigger in Header.
 */
export function MobileMenu({ open, onClose, id }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const time = useClock();
  const goToAnchor = useAnchorNav();

  useLockBodyScroll(open);
  useFocusTrap(panelRef, open, onClose);

  const handleNav = useCallback(
    (href: string) => {
      onClose();
      if (href.startsWith('#')) goToAnchor(href);
    },
    [onClose, goToAnchor]
  );

  return (
    <div
      id={id}
      className={`offcanvas-menu${open ? ' show' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!open}
    >
      <div className="offcanvas-content" ref={panelRef}>
        <div className="container h-100">
          <div className="offcanvas-content_wrapin">
            <div className="canvas_head">
              <Link
                to="/"
                className="logo-site"
                onClick={onClose}
                aria-label={`${site.name} — home`}
              >
                <span className="logo-monogram" aria-hidden="true">
                  AH
                </span>
              </Link>
              <button
                type="button"
                className="btn-mobile-menu close-mb-menu text-caption link"
                onClick={onClose}
              >
                <Icon name="close" />
                CLOSE
              </button>
            </div>

            <nav className="canvas_center" aria-label="Mobile">
              <ul className="nav-ul-mb">
                {mobileNavItems.map((item) => {
                  const label = `View ${item.label}`;
                  const ticker = (
                    <Marquee duration={14} repeat={4} className="infiniteSlide_text_main">
                      <p className="text-body-2 letter-space--1">
                        <span className="text-primary">//</span> {label}
                      </p>
                    </Marquee>
                  );

                  return (
                    <li key={item.label}>
                      <div className="item">
                        {item.href.startsWith('#') ? (
                          <a
                            href={item.href}
                            className="mb-menu-link text-display-1"
                            onClick={(event) => {
                              event.preventDefault();
                              handleNav(item.href);
                            }}
                          >
                            <span className="text">{item.label}</span>
                            {ticker}
                          </a>
                        ) : (
                          <Link
                            to={item.href}
                            className="mb-menu-link text-display-1"
                            onClick={onClose}
                          >
                            <span className="text">{item.label}</span>
                            {ticker}
                          </Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="canvas_foot">
              <div className="left">
                <a href={`mailto:${site.email}`} className="link text-caption">
                  {site.email.toUpperCase()}
                </a>
                <p className="text-caption">
                  {site.timezoneLabel}{' '}
                  <time className="clock" dateTime={time}>
                    {time}
                  </time>
                </p>
              </div>
              <div className="right">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    className="tf-link-icon text-caption link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="arrow-top-right" />
                    {social.label.toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
