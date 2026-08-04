import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site, socials } from '@/data/site';
import { getAdjacentProjects, getProjectBySlug } from '@/data/projects';
import { useGsapReveal } from '@/hooks/useGsapReveal';
import { PageTitle } from '@/components/projects/PageTitle/PageTitle';
import { ProjectSidebar } from '@/components/projects/ProjectSidebar';
import { Media } from '@/components/ui/Media';
import { Icon } from '@/components/ui/Icon';
import { formatDate } from '@/utils/format';
import { NotFound } from './NotFound';
import '@/components/projects/ProjectDetail/ProjectDetail.css';

/** Toggle to bring the template's comment thread back. Case studies do not
 *  usually carry one, so it is off by default. */
const SHOW_COMMENTS = false;

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const containerRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState('');
  useGsapReveal(containerRef);

  if (!project) return <NotFound />;

  const { previous, next } = getAdjacentProjects(project.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.excerpt,
    dateCreated: project.date,
    url: `${site.url}/projects/${project.slug}`,
    genre: project.category,
    keywords: project.tags.join(', '),
    creator: { '@type': 'Person', name: site.name },
  };

  return (
    <div ref={containerRef}>
      <Seo
        title={`${project.title} — ${site.name}`}
        description={project.excerpt}
        path={`/projects/${project.slug}`}
        type="article"
        jsonLd={jsonLd}
      />

      <PageTitle
        title={project.title}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
      />

      <section className="section-blog flat-spacing">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-7">
              <article className="blog-single-wrap">
                <div className="image effectFade fadeZoom">
                  <Media
                    src={project.cover}
                    alt={`${project.title} cover`}
                    width={777}
                    height={548}
                    priority
                  />
                </div>

                <div className="meta-list">
                  {project.client && (
                    <div className="meta-item">
                      <Icon name="user" />
                      <span className="text-body-3 text-white-64">{project.client}</span>
                    </div>
                  )}
                  <div className="meta-item">
                    <Icon name="clock" />
                    <time className="text-body-3 text-white-64" dateTime={project.date}>
                      {formatDate(project.date)}
                    </time>
                  </div>
                  {project.role && (
                    <div className="meta-item">
                      <Icon name="app" />
                      <span className="text-body-3 text-white-64">{project.role}</span>
                    </div>
                  )}
                </div>

                {project.body.slice(0, 2).map((paragraph) => (
                  <p className="text-body-2" key={paragraph.slice(0, 40)}>
                    {paragraph}
                  </p>
                ))}

                {project.quote && (
                  <figure className="blockquote-wrap">
                    <blockquote className="fw-medium text h5">“ {project.quote.text} ”</blockquote>
                    <figcaption className="visually-hidden">{project.quote.author}</figcaption>
                    <Media src="item/quote.png" alt="" width={200} height={155} />
                  </figure>
                )}

                {project.body.slice(2).map((paragraph) => (
                  <p className="text-body-2" key={paragraph.slice(0, 40)}>
                    {paragraph}
                  </p>
                ))}

                {project.gallery && project.gallery.length > 1 && (
                  <div className="project-gallery tf-grid-layout sm-col-2">
                    {project.gallery.slice(1).map((image, index) => (
                      <div className="image effectFade fadeZoom" key={image}>
                        <Media
                          src={image}
                          alt={`${project.title} — image ${index + 2}`}
                          width={426}
                          height={307}
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="entry-footer">
                  <div className="tags-links">
                    <h2 className="text-body-1 h6">Tags:</h2>
                    <ul className="list-tags flex-wrap">
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <Link
                            className="text-body-3"
                            to={`/projects?tag=${encodeURIComponent(tag)}`}
                          >
                            {tag}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul className="social-links justify-content-center">
                    {socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${site.name} on ${social.label}`}
                        >
                          <i className={`icon ${social.icon}`} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <nav className="project-nav" aria-label="Project navigation">
                  {previous ? (
                    <Link to={`/projects/${previous.slug}`} className="project-nav__link prev">
                      <Icon name="arrow-long-left" />
                      <span>
                        <small className="text-body-3 text-white-64">Previous</small>
                        <span className="text-body-1">{previous.title}</span>
                      </span>
                    </Link>
                  ) : (
                    <span />
                  )}
                  {next && (
                    <Link to={`/projects/${next.slug}`} className="project-nav__link next">
                      <span>
                        <small className="text-body-3 text-white-64">Next</small>
                        <span className="text-body-1">{next.title}</span>
                      </span>
                      <Icon name="arrow-long-right" />
                    </Link>
                  )}
                </nav>

                {SHOW_COMMENTS && (
                  <div className="comment-wrap">
                    <h2 className="heading h4">Comments</h2>
                    <p className="text-body-1 text-white-64">No comments yet.</p>
                  </div>
                )}
              </article>
            </div>

            <div className="col-lg-4">
              <ProjectSidebar
                search={search}
                onSearchChange={setSearch}
                activeCategory={null}
                activeTag={null}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
