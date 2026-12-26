import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { AboutMe } from '@/components/home/AboutMe/AboutMe';
import { ProcessSimple } from '@/components/home/Process/ProcessSimple';
import '@/components/projects/ProjectPages.css';

export default function AboutPage() {
  const jsonLd = [
    {
      '@type': 'AboutPage',
      name: `About — ${site.name}`,
      url: `${site.url}/about`,
      description: site.description,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${site.url}/about` },
      ],
    },
  ];

  return (
    <div>
      <Seo
        title={`About — ${site.name}`}
        description={site.description}
        path="/about"
        jsonLd={jsonLd}
      />

      <section className="pj-hero">
        <div className="pj-hero-grid" aria-hidden="true" />
        <div className="container pj-hero-inner">
          <nav className="pj-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="pj-crumbs-sep" aria-hidden="true">/</span>
            <span className="pj-crumbs-current" aria-current="page">
              About
            </span>
          </nav>

          <div className="pj-hero-row">
            <div>
              <h1 className="pj-title">About Me</h1>
              <p className="pj-lead">
                Full-Stack Web &amp; AI Developer based in Sheikhupura, Pakistan — working remotely
                with founders and teams worldwide.
              </p>
            </div>
            <div className="pj-hero-actions">
              <Button href="/projects" variant="primary" magnetic>
                Explore Work →
              </Button>
              <Button href="/contact" variant="secondary">
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </section>

      <AboutMe />
      <ProcessSimple />
    </div>
  );
}
