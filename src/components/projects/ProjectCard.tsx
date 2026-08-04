import { Link } from 'react-router-dom';
import type { Project } from '@/types';
import { Media } from '@/components/ui/Media';
import { Icon } from '@/components/ui/Icon';

interface ProjectCardProps {
  project: Project;
  /** The list layout renders the horizontal variant. */
  horizontal?: boolean;
}

export function ProjectCard({ project, horizontal = false }: ProjectCardProps) {
  const to = `/projects/${project.slug}`;

  return (
    <article
      className={`article-blog${horizontal ? ' style-horizontal' : ''} hover-img effectFade fadeUp no-div`}
    >
      <Link to={to} className="blog-image img-style" tabIndex={-1} aria-hidden="true">
        <Media src={project.cover} alt="" width={426} height={307} />
      </Link>
      <div className="blog-content">
        <div className="infor">
          <p className="infor_sub text-white-64">{project.category}</p>
          <h2 className="h6">
            <Link to={to} className="link infor_name">
              {project.title}
            </Link>
          </h2>
        </div>
        <Link to={to} className="btn-action" aria-label={`Read the ${project.title} case study`}>
          <Icon name="arrow-top-right" />
        </Link>
      </div>
    </article>
  );
}
