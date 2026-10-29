'use client';

import { useId, useRef, useState, useSyncExternalStore } from 'react';
import type { SkillCategory, SkillView } from '@/types/content';
import { CategoryFilter } from './CategoryFilter';
import { MotionControl } from './MotionControl';
import { SkillCloud } from './SkillCloud';
import { SkillDetails } from './SkillDetails';
import './skills.css';

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerSnapshot = () => false;

interface SkillsExplorerProps {
  skills: readonly SkillView[];
  categories: readonly SkillCategory[];
}

export function SkillsExplorer({ skills, categories }: SkillsExplorerProps) {
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerSnapshot,
  );
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const detailsId = useId();
  const headingId = useId();

  const visibleSkills =
    selectedCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.categoryId === selectedCategory);
  const selectedSkill =
    skills.find((skill) => skill.id === selectedSkillId) ?? null;

  function selectCategory(category: string) {
    setSelectedCategory(category);
    setSelectedSkillId(null);
    triggerRef.current = null;
    const count =
      category === 'all'
        ? skills.length
        : skills.filter((skill) => skill.categoryId === category).length;
    setAnnouncement(`${count} ${count === 1 ? 'skill' : 'skills'} shown.`);
  }

  function selectSkill(skill: SkillView, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelectedSkillId(skill.id);
    setAnnouncement(
      `${skill.name} selected. Details are available after the skill list.`,
    );
  }

  function closeDetails() {
    setSelectedSkillId(null);
    setAnnouncement('Skill details closed.');
    triggerRef.current?.focus();
  }

  return (
    <div className="skills-explorer" data-hydrated={hydrated}>
      <div className="skill-controls">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          disabled={!hydrated}
          onSelect={selectCategory}
        />
        <MotionControl
          paused={paused}
          disabled={!hydrated}
          onToggle={() => setPaused((previous) => !previous)}
        />
      </div>
      <SkillCloud
        skills={visibleSkills}
        selectedSkillId={selectedSkillId}
        detailsId={detailsId}
        disabled={!hydrated}
        moving={hydrated && !paused}
        onSelect={selectSkill}
      />
      <SkillDetails
        skill={selectedSkill}
        id={detailsId}
        headingId={headingId}
        onClose={closeDetails}
      />
      <p className="sr-only" role="status" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
