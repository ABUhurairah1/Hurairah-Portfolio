import { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site } from '@/data/site';
import { getCategories, sortedProjects } from '@/data/projects';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Media } from '@/components/ui/Media';
import { Button } from '@/components/ui/Button';
import '@/components/projects/ProjectPages.css';

export default function Projects() {
  const pageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');

  const category = params.get('category');
  const tag = params.get('tag');
  const categories = useMemo(() => getCategories(), []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortedProjects.filter((project) => {
      if (category && project.category !== category) return false;
      if (tag && !project.tags.includes(tag)) return false;
      if (!q) return true;
      return [project.title, project.excerpt, project.category, ...project.tags]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [category, tag, search]);

  useGSAP(
    () => {
      if (reduceMotion || !pageRef.current) return;
      gsap.from('.pj-anim-card', {
        opacity: 0,
        y: 24,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { scope: pageRef, dependencies: [category, tag, reduceMotion] }
  );

  const selectCategory = (next: string | null) => {
    const updated = new URLSearchParams(params);
    updated.delete('tag');
    if (next) updated.set('category', next);
    else updated.delete('category');
    setParams(updated);
  };

  const archiveJsonLd = [
    {
      '@type': 'CollectionPage',
      name: `Projects — ${site.name}`,
      url: `${site.url}/projects`,
      description: `Selected work by ${site.name}: web and mobile applications, AI assistants, voice agents, and payment platforms.`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.url}/projects` },
      ],
    },
  ];

  return (
    <div ref={pageRef}>
      <Seo
        title={`Projects — ${site.name}`}
        description={`Selected work by ${site.name}: web and mobile applications, AI assistants, voice agents, and payment platforms.`}
        path="/projects"
        jsonLd={archiveJsonLd}
      />

      <section className="pj-hero">
        <div className="pj-hero-grid" aria-hidden="true" />
        <div className="container pj-hero-inner">
          <nav className="pj-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="pj-crumbs-sep" aria-hidden="true">/</span>
            <span className="pj-crumbs-current" aria-current="page">
              Projects
            </span>
          </nav>

          <div className="pj-hero-row">
            <div>
              <h1 className="pj-title">Selected Archive</h1>
              <p className="pj-lead">
                Every platform, AI assistant, and payment product I&apos;ve built end to end.
                Filter by category or search below.
              </p>
            </div>
            <Button href="/#contactScroll" variant="primary" magnetic>
              Start a Project →
            </Button>
          </div>
        </div>
      </section>

      <section className="pj-body-sec" style={{ paddingTop: 28 }}>
        <div className="container">
          <div className="pj-toolbar">
            <div className="pj-filters" role="tablist" aria-label="Filter projects by category">
              <button
                type="button"
                role="tab"
                aria-selected={!category && !tag}
                className={`pj-filter-pill ${!category && !tag ? 'is-active' : ''}`}
                onClick={() => selectCategory(null)}
              >
                All <span className="pj-filter-count">{sortedProjects.length}</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  role="tab"
                  aria-selected={category === c.name}
                  className={`pj-filter-pill ${category === c.name ? 'is-active' : ''}`}
                  onClick={() => selectCategory(c.name)}
                >
                  {c.name} <span className="pj-filter-count">{c.count}</span>
                </button>
              ))}
              {tag && (
                <button
                  type="button"
                  className="pj-filter-pill is-active"
                  onClick={() => selectCategory(null)}
                >
                  Tag: {tag} ×
                </button>
              )}
            </div>

            <div className="pj-search-box">
              <svg
                className="pj-search-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="project-search"
                type="search"
                className="pj-search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                aria-label="Search projects"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: '56px 0', textAlign: 'center' }}>
              <p style={{ color: 'var(--white-64)', marginBottom: 18 }}>
                No projects match &ldquo;{search}&rdquo;.
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSearch('');
                  selectCategory(null);
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="pj-archive-grid">
              {filtered.map((project) => (
                <article className="pj-card pj-anim-card" key={project.slug}>
                  <Link to={`/projects/${project.slug}`} className="pj-card-media">
                    <Media
                      src={project.cover}
                      alt={`${project.title} preview`}
                      width={640}
                      height={400}
                    />
                  </Link>
                  <div className="pj-card-body">
                    <div className="pj-card-meta">
                      <span>{project.category}</span>
                      <span style={{ color: 'var(--white-50)' }}>{project.year}</span>
                    </div>
                    <h2 className="pj-card-title">{project.title}</h2>
                    <p className="pj-card-desc">{project.excerpt}</p>
                    <div className="pj-card-actions">
                      <Button href={`/projects/${project.slug}`} variant="primary" size="sm">
                        Read Case Study
                      </Button>
                      {project.liveUrl && (
                        <Button href={project.liveUrl} variant="secondary" size="sm">
                          Visit Live ↗
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
