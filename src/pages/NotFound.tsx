import { Seo } from '@/components/Seo';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';

export function NotFound() {
  return (
    <>
      <Seo
        title={`Page not found — ${site.name}`}
        description="The page you were looking for does not exist."
        path="/404"
        noindex
      />

      <section className="section-404 flat-spacing" style={{ paddingTop: 168 }}>
        <div className="container text-center">
          <h1 className="title text-display-1 fw-semibold">404</h1>
          <p className="desc text-body-1 text-white-64">
            That page does not exist — it may have moved, or the link may be out of date.
          </p>
          <div className="d-flex justify-content-center" style={{ gap: 'var(--space-16)' }}>
            <Button href="/" variant="primary">
              Back to Home
            </Button>
            <Button href="/projects" variant="secondary">
              View Projects
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
