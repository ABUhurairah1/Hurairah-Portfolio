import { Link } from 'react-router-dom';
import { getCategories, getRecentProjects, getTags } from '@/data/projects';
import { Media } from '@/components/ui/Media';
import { Icon } from '@/components/ui/Icon';
import { formatDate } from '@/utils/format';

interface ProjectSidebarProps {
  search: string;
  onSearchChange: (value: string) => void;
  activeCategory: string | null;
  activeTag: string | null;
}

/**
 * The blog sidebar, repurposed.
 *
 * The template's search was a dead `<form>` with no handler; here it filters
 * the list live as you type. Category counts were hard-coded numbers that did
 * not match the six visible posts — they are now derived from the data, so
 * they cannot go stale.
 */
export function ProjectSidebar({
  search,
  onSearchChange,
  activeCategory,
  activeTag,
}: ProjectSidebarProps) {
  const categories = getCategories();
  const tags = getTags();
  const recent = getRecentProjects(3);

  return (
    <aside className="blog-sidebar m-lg-0" aria-label="Project filters">
      <div className="sidebar-item effectFade fadeUp no-div">
        <h2 className="sidebar-title h5">Search</h2>
        <form className="form-search" role="search" onSubmit={(event) => event.preventDefault()}>
          <fieldset className="text">
            <label className="visually-hidden" htmlFor="project-search">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              name="search"
              placeholder="Search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </fieldset>
          <button type="submit" className="link text-white" aria-label="Search projects">
            <Icon name="search" />
          </button>
        </form>
      </div>

      <div className="sidebar-item effectFade fadeUp no-div">
        <h2 className="sidebar-title h5">Recent projects</h2>
        <div className="list-relatest-post">
          {recent.map((project) => (
            <div className="relatest-post-item" key={project.slug}>
              <div className="image">
                <Media src={project.cover} alt="" width={80} height={80} />
              </div>
              <div className="content">
                <h3 className="title text-body-1 h6">
                  <Link to={`/projects/${project.slug}`} className="link">
                    {project.title}
                  </Link>
                </h3>
                <p className="time text-body-3 text-white-64">
                  <time dateTime={project.date}>{formatDate(project.date)}</time>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-item effectFade fadeUp no-div">
        <h2 className="sidebar-title h5">Category</h2>
        <div className="sidebar-categories">
          {categories.map((category) => {
            const isActive = activeCategory === category.name;
            return (
              <div className="item" key={category.name}>
                <Link
                  to={
                    isActive
                      ? '/projects'
                      : `/projects?category=${encodeURIComponent(category.name)}`
                  }
                  className={`text-body-1 link${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {category.name}
                </Link>
                <span className="text-body-3 text-white-64">({category.count})</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sidebar-item effectFade fadeUp no-div">
        <h2 className="sidebar-title h5">Popular tag</h2>
        <ul className="list-tags">
          {tags.map((tag) => {
            const isActive = activeTag === tag;
            return (
              <li key={tag}>
                <Link
                  className={`text-body-2${isActive ? ' active' : ''}`}
                  to={isActive ? '/projects' : `/projects?tag=${encodeURIComponent(tag)}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {tag}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
