import { Link } from 'react-router-dom';
import './PageTitle.css';

interface Crumb {
  label: string;
  to?: string;
}

interface PageTitleProps {
  title: string;
  crumbs: Crumb[];
}

export function PageTitle({ title, crumbs }: PageTitleProps) {
  return (
    <div className="section-page-title">
      <div className="container text-center">
        <h1 className="page-title fw-semibold effectFade fadeZoom">{title}</h1>
        <nav className="breadcrumbs effectFade fadeUp" aria-label="Breadcrumb">
          {crumbs.map((crumb, index) => (
            <span key={crumb.label} style={{ display: 'contents' }}>
              {index > 0 && <div aria-hidden="true">/</div>}
              {crumb.to ? (
                <Link to={crumb.to} className="link">
                  {crumb.label}
                </Link>
              ) : (
                <div aria-current="page">{crumb.label}</div>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}
