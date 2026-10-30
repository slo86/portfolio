import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from '@/components/layout/Icons';
import type { Project } from '@/types/content';

export function ProjectCard({
  project,
  skillNames,
  index,
}: {
  project: Project;
  skillNames: readonly string[];
  index: number;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project-card project-${project.presentation.surface} project-${project.presentation.size}`}
      data-reveal
      data-reveal-delay={String(Math.min(index, 4))}
    >
      <div className="project-art">
        <Image
          src={project.cover.src}
          alt=""
          fill
          sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1200px) 50vw, 900px"
        />
      </div>
      <div className="project-card-shade" aria-hidden="true" />
      <div className="project-card-top">
        <span className="project-category">
          {String(index).padStart(2, '0')} <span aria-hidden="true">/</span>{' '}
          {project.category}
        </span>
        {project.sample ? (
          <span className="project-sample">Concept project</span>
        ) : null}
      </div>
      <div className="project-card-bottom">
        <div className="project-card-copy">
          <span className="project-card-rule" aria-hidden="true" />
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="project-tags">
            {skillNames.slice(0, 5).map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
        <span className="project-arrow">
          <ArrowUpRight width="27" height="27" />
        </span>
      </div>
    </Link>
  );
}
