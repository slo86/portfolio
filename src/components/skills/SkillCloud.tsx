import type { SkillView } from '@/types/content';

interface SkillCloudProps {
  skills: readonly SkillView[];
  selectedSkillId: string | null;
  detailsId: string;
  disabled: boolean;
  moving: boolean;
  onSelect: (skill: SkillView, trigger: HTMLButtonElement) => void;
}

export function SkillCloud({
  skills,
  selectedSkillId,
  detailsId,
  disabled,
  moving,
  onSelect,
}: SkillCloudProps) {
  return (
    <div className="skill-cloud" data-moving={moving}>
      <ul className="skill-cloud-grid" aria-label="Skills">
        {skills.map((skill, index) => (
          <li
            key={skill.id}
            className={`skill-bubble-cell skill-position-${index % 8}`}
          >
            <button
              type="button"
              className="skill-bubble"
              data-category={skill.categoryId}
              aria-pressed={skill.id === selectedSkillId}
              aria-controls={detailsId}
              disabled={disabled}
              onClick={(event) => onSelect(skill, event.currentTarget)}
            >
              {skill.name}
            </button>
          </li>
        ))}
      </ul>
      {skills.length === 0 ? (
        <p className="skill-empty-category">No skills in this category yet.</p>
      ) : null}
    </div>
  );
}
