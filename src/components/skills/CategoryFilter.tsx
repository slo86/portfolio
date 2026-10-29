import type { SkillCategory } from '@/types/content';

interface CategoryFilterProps {
  categories: readonly SkillCategory[];
  selectedCategory: string;
  disabled: boolean;
  onSelect: (category: string) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  disabled,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div
      className="skill-categories"
      role="group"
      aria-label="Filter skills by category"
    >
      <button
        type="button"
        className="skill-category"
        aria-pressed={selectedCategory === 'all'}
        disabled={disabled}
        onClick={() => onSelect('all')}
      >
        <span className="skill-category-dot" aria-hidden="true" />
        All skills
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className="skill-category"
          aria-pressed={selectedCategory === category.id}
          disabled={disabled}
          onClick={() => onSelect(category.id)}
        >
          <span className="skill-category-dot" aria-hidden="true" />
          {category.name}
        </button>
      ))}
    </div>
  );
}
