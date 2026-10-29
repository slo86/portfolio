import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from '@/components/layout/Icons';
import type { Project } from '@/types/content';

export function ProjectCard({ project, skillNames }: { project: Project; skillNames: readonly string[] }) {
  return (
    <Link href={`/projects/${project.slug}`} className={`project-card project-${project.presentation.surface} project-${project.presentation.size}`}>
      <div className="project-card-copy">
        <div className="project-card-top"><span className="project-category">{project.category}</span><span className="project-arrow"><ArrowUpRight /></span></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-tags">{skillNames.slice(0, 3).map((name) => <span key={name}>{name}</span>)}</div>
        {project.sample ? <span className="project-sample">Concept project</span> : null}
      </div>
      <div className="project-art"><Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} sizes="(max-width: 767px) calc(100vw - 32px), 500px" /></div>
    </Link>
  );
}
