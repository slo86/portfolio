import { getProjects, getSkills } from '@/lib/content';
import { ProjectGrid } from '@/components/projects/ProjectGrid';

export function Projects() {
  return <section id="work" aria-labelledby="work-title" className="section-block"><div className="section-heading"><div><p className="eyebrow section-index">01 / SELECTED WORK</p><h2 id="work-title">Ideas, made tangible<span className="text-accent">.</span></h2></div><p className="section-aside">A few concepts.<br />Many possibilities.</p></div><ProjectGrid projects={getProjects()} skills={getSkills()} /></section>;
}
