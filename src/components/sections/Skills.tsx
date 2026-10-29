import Link from 'next/link';
import { getCategories, getSkills } from '@/lib/content';
import { SkillsExplorer } from '@/components/skills/SkillsExplorer';

export function Skills() {
  const skills = getSkills();
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-block skills-section">
      <div className="section-heading"><div><p className="eyebrow section-index">02 / THE TOOLBOX</p><h2 id="skills-title">A curious mind. A useful toolkit.</h2></div></div>
      <p className="section-description">Pick a skill. Explore the thinking and the projects behind it.</p>
      <SkillsExplorer skills={skills} categories={getCategories()} />
      <noscript><style>{'.skills-explorer { display: none !important; }'}</style><div className="skills-fallback"><p>Explore the toolkit and related concept projects.</p>{skills.map((skill) => <details key={skill.id}><summary>{skill.name}</summary><p>{skill.description}</p><ul>{skill.projects.map((project) => <li key={project.href}><Link href={project.href}>{project.title}</Link></li>)}</ul></details>)}</div></noscript>
    </section>
  );
}
