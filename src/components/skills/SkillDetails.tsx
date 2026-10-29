import Image from 'next/image';
import Link from 'next/link';
import type { SkillView } from '@/types/content';

interface SkillDetailsProps {
  skill: SkillView | null;
  id: string;
  headingId: string;
  onClose: () => void;
}

export function SkillDetails({
  skill,
  id,
  headingId,
  onClose,
}: SkillDetailsProps) {
  return (
    <aside
      id={id}
      className="skill-details"
      aria-labelledby={headingId}
      data-empty={!skill}
    >
      {skill ? (
        <>
          <button
            type="button"
            className="skill-details-close"
            aria-label="Close skill details"
            onClick={onClose}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m4 4 8 8m0-8-8 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <div className="skill-details-heading">
            <span className="skill-monogram" aria-hidden="true">
              {skill.shortName}
            </span>
            <div>
              <p className="skill-details-eyebrow">In my toolkit</p>
              <h3 id={headingId}>{skill.name}</h3>
            </div>
          </div>
          <p className="skill-description">{skill.description}</p>
          {skill.projects.length > 0 ? (
            <div className="skill-projects">
              <p className="skill-projects-label">Explore it in practice</p>
              <ul className="skill-project-list">
                {skill.projects.map((project) => (
                  <li key={project.href}>
                    <Link className="skill-project-link" href={project.href}>
                      <Image
                        src={project.thumbnail.src}
                        alt=""
                        width={project.thumbnail.width}
                        height={project.thumbnail.height}
                        sizes="(min-width: 1024px) 80px, 150px"
                        className="skill-project-thumbnail"
                      />
                      <span>{project.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="skill-projects-label">
              Project examples coming soon.
            </p>
          )}
        </>
      ) : (
        <div className="skill-details-placeholder">
          <div className="skill-orbit" aria-hidden="true">
            <span className="skill-orbit-core">↗</span>
            <span className="skill-orbit-satellite" />
          </div>
          <span className="skill-details-eyebrow">Curiosity welcome</span>
          <h3 id={headingId}>A little depth behind every skill.</h3>
          <p>Pick a skill to see how I use it, and the projects behind it.</p>
          <span className="skill-placeholder-hint" aria-hidden="true">
            ← Go ahead, explore
          </span>
        </div>
      )}
    </aside>
  );
}
