import { Link } from 'react-router-dom';
import { footerNav } from '@/data/nav';
import { site, socials } from '@/data/site';
import { useAnchorNav } from '@/hooks/useAnchorNav';
import { Icon } from '@/components/ui/Icon';
import { scrollToTop } from '@/utils/scroll';
import { useRevealContainer } from '@/hooks/useGsapReveal';

export function Footer() {
  const goToAnchor = useAnchorNav();
  // The reveal hook is scoped per page container, and the footer renders
  // outside <main>. Without a scope of its own its .effectFade elements were
  // never animated in, so the stylesheet's opacity: 0 stuck permanently.
  const revealRef = useRevealContainer<HTMLElement>();

  return (
    <footer className="tf-footer" ref={revealRef}>
      <div className="container">
        <div className="br-line" />
      </div>

      <div className="footer-inner">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <p className="title text-has-dot text-caption fw-medium">
                <span className="br-dot" />
                {site.location.toUpperCase()}
              </p>
              <p className="text-caption fw-medium mb-md-0">
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link">
                  {site.phone}
                </a>
              </p>
            </div>

            <div className="col-6 col-sm-2 col-md-1">
              <h2
                className="footer-heading text-caption fw-medium text-white-64"
                id="footer-sitemap"
              >
                SITEMAP
              </h2>
            </div>
            <div className="col-6 col-sm-4 col-md-3">
              <ul className="footer-menu-list mb-sm-0" aria-labelledby="footer-sitemap">
                <li>
                  <Link to="/projects" className="link letter-space--2 h5">
                    Projects
                  </Link>
                </li>
                {footerNav.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="link letter-space--2 h5"
                      onClick={(event) => {
                        event.preventDefault();
                        goToAnchor(item.href);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-6 col-sm-2 col-md-1">
              <h2
                className="footer-heading text-caption fw-medium text-white-64"
                id="footer-socials"
              >
                SOCIALS
              </h2>
            </div>
            <div className="col-6 col-sm-4 col-md-3">
              <ul className="footer-menu-list mb-0" aria-labelledby="footer-socials">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      className="link letter-space--2 h5"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          {/* The template's wordmark was a PNG that literally read "DAVIES".
              Setting it in the site font instead keeps it in sync with
              `site.wordmark` and costs one less image request. */}
          <div className="img-agency">
            <p className="agency-wordmark effectFade fadeZoom" aria-hidden="true">
              {site.wordmark}
            </p>
          </div>
          <div className="bottom">
            <p className="text-nocopy text-caption fw-medium letter-space--1">{site.copyright}</p>
            <button
              type="button"
              className="action-go-top tf-link-icon link text-caption fw-medium letter-space--1"
              onClick={scrollToTop}
            >
              BACK TO TOP
              <Icon name="arrow-long-right" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
