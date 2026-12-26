import { Link } from 'react-router-dom';
import { navItems } from '@/data/nav';
import { site } from '@/data/site';
import { useClock } from '@/hooks/useClock';
import { useAnchorNav } from '@/hooks/useAnchorNav';
import { Icon } from '@/components/ui/Icon';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface HeaderProps {
  onOpenMenu: () => void;
  menuOpen: boolean;
  menuId: string;
}

export function Header({ onOpenMenu, menuOpen, menuId }: HeaderProps) {
  const time = useClock();
  const goToAnchor = useAnchorNav();

  return (
    <header className="tf-header">
      <div className="header-inner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-6 col-md-2 col-lg-1">
              <Link to="/" className="logo-site" aria-label={`${site.name} — home`}>
                <BrandLogo size="sm" />
              </Link>
            </div>

            <div className="col-md-7 col-lg-6 d-none d-md-block">
              <nav className="box-navigation" aria-label="Primary">
                <ul className="nav-menu-main">
                  {navItems.map((item, index) => {
                    const order = String(index + 1).padStart(2, '0');
                    const isAnchor = item.href.startsWith('#');

                    return (
                      <li
                        className={`menu-item${item.children ? ' has-child' : ''}`}
                        key={item.label}
                      >
                        {isAnchor ? (
                          <a
                            href={item.href}
                            className="item-link link text-caption"
                            onClick={(event) => {
                              event.preventDefault();
                              goToAnchor(item.href);
                            }}
                          >
                            <span>{order} /</span>
                            {item.label}
                          </a>
                        ) : (
                          <Link to={item.href} className="item-link link text-caption">
                            <span>{order} /</span>
                            {item.label}
                          </Link>
                        )}

                        {item.children && (
                          <ul className="sub-menu">
                            {item.children.map((child) => (
                              <li className="sub-menu-item" key={child.label}>
                                <Link to={child.href} className="item-link link text-caption">
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="col-lg-3 d-none d-lg-block">
              <div className="header-contact">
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
            </div>

            <div className="col-6 col-md-3 col-lg-2 d-flex justify-content-end align-items-center">
              <button
                type="button"
                className="btn-mobile-menu open-mb-menu text-caption text-white link"
                onClick={onOpenMenu}
                aria-expanded={menuOpen}
                aria-controls={menuId}
              >
                <Icon name="menu" />
                MENU
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
