import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site, socials } from '@/data/site';
import { getAdjacentProjects, getProjectBySlug } from '@/data/projects';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Media } from '@/components/ui/Media';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { formatDate } from '@/utils/format';
import { NotFound } from './NotFound';
import '@/components/projects/ProjectPages.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const pageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion || !pageRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.pj-anim-hero', { opacity: 0, y: 20, duration: 0.65, stagger: 0.07 })
        .from('.pj-spec-cell', { opacity: 0, y: 12, duration: 0.5, stagger: 0.06 }, '-=0.35')
        .from('.pj-cover-frame', { opacity: 0, y: 24, scale: 0.985, duration: 0.7 }, '-=0.3');

      gsap.from('.pj-gallery-item', {
        opacity: 0,
        y: 22,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pj-gallery',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: pageRef, dependencies: [slug, reduceMotion] }
  );

  if (!project) return <NotFound />;

  const { previous, next } = getAdjacentProjects(project.slug);
  const isDev = project.slug === 'gioconda-ai';

  const jsonLd = [
    {
      '@type': 'CreativeWork',
      name: project.title,
      description: project.excerpt,
      dateCreated: project.date,
      url: `${site.url}/projects/${project.slug}`,
      genre: project.category,
      keywords: project.tags.join(', '),
      creator: { '@type': 'Person', name: site.name, url: site.url },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.url}/projects` },
        {
          '@type': 'ListItem',
          position: 3,
          name: project.title,
          item: `${site.url}/projects/${project.slug}`,
        },
      ],
    },
  ];

  return (
    <div ref={pageRef}>
      <Seo
        title={`${project.title} — ${site.name}`}
        description={project.excerpt}
        path={`/projects/${project.slug}`}
        type="article"
        jsonLd={jsonLd}
      />

      <section className="pj-hero">
        <div className="pj-hero-grid" aria-hidden="true" />
        <div className="container pj-hero-inner">
          <nav className="pj-crumbs pj-anim-hero" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="pj-crumbs-sep" aria-hidden="true">/</span>
            <Link to="/projects">Projects</Link>
            <span className="pj-crumbs-sep" aria-hidden="true">/</span>
            <span className="pj-crumbs-current" aria-current="page">
              {project.title}
            </span>
          </nav>

          <div className="pj-hero-row">
            <div>
              <h1 className="pj-title pj-anim-hero">{project.title}</h1>
              <p className="pj-lead pj-anim-hero">{project.excerpt}</p>
            </div>

            <div className="pj-hero-actions pj-anim-hero">
              {project.liveUrl && (
                <Button href={project.liveUrl} variant="primary" magnetic>
                  Visit Live Site ↗
                </Button>
              )}
              <Button href="/#contactScroll" variant="secondary">
                Build Similar Project
              </Button>
            </div>
          </div>

          <div className="pj-spec-grid">
            <div className="pj-spec-cell">
              <span className="pj-spec-label">Client / Product</span>
              <span className="pj-spec-val">{project.client ?? project.title}</span>
            </div>
            <div className="pj-spec-cell">
              <span className="pj-spec-label">My Role</span>
              <span className="pj-spec-val">{project.role ?? 'Full-Stack Development'}</span>
            </div>
            <div className="pj-spec-cell">
              <span className="pj-spec-label">Status</span>
              <span className="pj-spec-val">{isDev ? 'In Development' : 'Live in Production'}</span>
            </div>
            <div className="pj-spec-cell">
              <span className="pj-spec-label">Timeline</span>
              <span className="pj-spec-val">
                <time dateTime={project.date}>{formatDate(project.date)}</time>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="pj-body-sec">
        <div className="container">
          <div className="pj-cover-frame">
            <Media
              src={project.cover}
              alt={`${project.title} showcase`}
              width={1200}
              height={760}
              priority
            />
          </div>

          <div className="pj-story-grid">
            <aside className="pj-story-aside">
              <div className="pj-aside-box">
                <h2 className="pj-aside-heading">Category &amp; Focus</h2>
                <div className="pj-tags">
                  <Link
                    to={`/projects?category=${encodeURIComponent(project.category)}`}
                    className="pj-tag"
                  >
                    {project.category}
                  </Link>
                  {project.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/projects?tag=${encodeURIComponent(tag)}`}
                      className="pj-tag"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pj-aside-box">
                <h2 className="pj-aside-heading">Need something like this?</h2>
                <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--white-64)', margin: '0 0 18px' }}>
                  Tell me what your business needs in plain English — I&apos;ll reply within 24
                  hours with a clear plan.
                </p>
                <Button href="/#contactScroll" variant="outline-crimson" size="sm">
                  Start a Conversation →
                </Button>
              </div>

              <div className="pj-aside-box">
                <h2 className="pj-aside-heading">Connect</h2>
                <div className="pj-socials">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pj-social-btn"
                      aria-label={`${site.name} on ${social.label}`}
                    >
                      <SocialIcon label={social.label} size={17} />
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            <article className="pj-prose">
              {project.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}

              {project.gallery && project.gallery.length > 1 && (
                <div className="pj-gallery">
                  {project.gallery.slice(1).map((image, index) => (
                    <div className="pj-gallery-item" key={image}>
                      <Media
                        src={image}
                        alt={`${project.title} — detail ${index + 2}`}
                        width={600}
                        height={420}
                      />
                    </div>
                  ))}
                </div>
              )}
            </article>
          </div>

          <nav className="pj-nav" aria-label="Adjacent projects">
            {previous ? (
              <Link to={`/projects/${previous.slug}`} className="pj-nav-card">
                <span className="pj-nav-dir">← Previous Project</span>
                <span className="pj-nav-title">{previous.title}</span>
              </Link>
            ) : (
              <Link to="/projects" className="pj-nav-card">
                <span className="pj-nav-dir">← Archive</span>
                <span className="pj-nav-title">All Projects</span>
              </Link>
            )}

            {next ? (
              <Link to={`/projects/${next.slug}`} className="pj-nav-card pj-nav-card--next">
                <span className="pj-nav-dir">Next Project →</span>
                <span className="pj-nav-title">{next.title}</span>
              </Link>
            ) : (
              <Link to="/projects" className="pj-nav-card pj-nav-card--next">
                <span className="pj-nav-dir">Archive →</span>
                <span className="pj-nav-title">All Projects</span>
              </Link>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
}
