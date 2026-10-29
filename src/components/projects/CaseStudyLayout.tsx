import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Project, SkillView } from '@/types/content';
import { Container } from '@/components/layout/Container';
import { ArrowRight, ArrowUpRight } from '@/components/layout/Icons';

export function CaseStudyLayout({ project, skills, nextProject, children }: { project: Project; skills: readonly SkillView[]; nextProject?: Project; children: ReactNode }) {
  return <Container><article className="case-study"><Link href="/#work" className="case-back">← All projects</Link><header className="case-header"><p className="eyebrow section-index">{project.category}{project.sample ? ' / CONCEPT PROJECT' : ''}</p><h1>{project.title}</h1><p className="case-summary">{project.summary}</p><dl className="case-facts"><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Project</dt><dd>{project.period}</dd></div><div><dt>Toolkit</dt><dd>{skills.filter((skill) => project.skillIds.includes(skill.id)).map((skill) => skill.name).join(' · ')}</dd></div></dl>{project.links.length ? <div className="case-links">{project.links.map((link) => <a key={link.href} href={link.href} className="text-link">{link.label}<ArrowUpRight width="16" height="16" /></a>)}</div> : null}</header><div className={`case-cover project-${project.presentation.surface}`}><Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} preload sizes="(max-width: 1064px) calc(100vw - 48px), 1000px" /></div><div className="case-prose prose prose-neutral">{children}</div>{nextProject ? <Link className="next-project" href={`/projects/${nextProject.slug}`}><div><span className="eyebrow section-index">KEEP EXPLORING</span><h2>{nextProject.title}</h2><p>{nextProject.category}</p></div><span className="next-project-arrow"><ArrowRight width="25" height="25" /></span></Link> : null}</article></Container>;
}
