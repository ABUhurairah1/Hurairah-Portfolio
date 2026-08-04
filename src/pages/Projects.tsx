import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site } from '@/data/site';
import { sortedProjects } from '@/data/projects';
import { useGsapReveal } from '@/hooks/useGsapReveal';
import { PageTitle } from '@/components/projects/PageTitle/PageTitle';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectSidebar } from '@/components/projects/ProjectSidebar';
import { Pagination } from '@/components/projects/Pagination';

type Layout = 'list' | 'grid-2' | 'grid-3';

const PER_PAGE = 6;

/** The one class that separated `blog-two-columns.html` from
 *  `blog-three-columns.html` in the original — now a prop. */
const GRID_CLASS: Record<Layout, string> = {
  list: 'tf-grid-layout',
  'grid-2': 'tf-grid-layout sm-col-2',
  'grid-3': 'tf-grid-layout sm-col-2 xl-col-3',
};

function isLayout(value: string | null): value is Layout {
  return value === 'list' || value === 'grid-2' || value === 'grid-3';
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGsapReveal(containerRef);

  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');

  const layoutParam = params.get('layout');
  const layout: Layout = isLayout(layoutParam) ? layoutParam : 'list';
  const category = params.get('category');
  const tag = params.get('tag');
  const page = Math.max(1, Number(params.get('page') ?? '1') || 1);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sortedProjects.filter((project) => {
      if (category && project.category !== category) return false;
      if (tag && !project.tags.includes(tag)) return false;
      if (!query) return true;

      return [project.title, project.excerpt, project.category, ...project.tags]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [search, category, tag]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const setPage = (next: number) => {
    const updated = new URLSearchParams(params);
    if (next <= 1) updated.delete('page');
    else updated.set('page', String(next));
    setParams(updated);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFilter = category ?? tag;

  return (
    <div ref={containerRef}>
      <Seo
        title={`Projects — ${site.name}`}
        description={`Selected work by ${site.name}: full-stack web and mobile applications, production AI systems and payment integrations.`}
        path="/projects"
      />

      <PageTitle title="Projects" crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]} />

      <section className="section-blog flat-spacing">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-7">
              {activeFilter && (
                <p className="filter-notice text-body-1 text-white-64">
                  Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'} in{' '}
                  <strong className="text-white">{activeFilter}</strong>.
                </p>
              )}

              <div className={GRID_CLASS[layout]}>
                {visible.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    horizontal={layout === 'list'}
                  />
                ))}
              </div>

              {visible.length === 0 && (
                <p className="text-body-1 text-white-64" role="status">
                  No projects match that search yet.
                </p>
              )}

              <Pagination page={currentPage} pageCount={pageCount} onChange={setPage} />
            </div>

            <div className="col-lg-4">
              <ProjectSidebar
                search={search}
                onSearchChange={(value) => {
                  setSearch(value);
                  if (params.has('page')) {
                    const updated = new URLSearchParams(params);
                    updated.delete('page');
                    setParams(updated, { replace: true });
                  }
                }}
                activeCategory={category}
                activeTag={tag}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
