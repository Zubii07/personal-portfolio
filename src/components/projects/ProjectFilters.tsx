import { filterProjects, projectFilters } from '../../data/projects';
import type { ProjectFilter } from '../../types';

interface ProjectFiltersProps {
  value: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
  compact?: boolean;
}

export const ProjectFilters = ({ value, onChange, compact = false }: ProjectFiltersProps) => {
  const count = filterProjects(value).length;

  return (
    <div role="group" aria-label="Filter projects by category" className={`flex flex-wrap gap-2 ${compact ? 'mb-5' : 'mb-6 md:mb-8'}`}>
      {projectFilters.map((filter) => {
        const active = filter === value;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(filter)}
            className={`min-h-[44px] rounded-control border font-medium transition-colors ${compact ? 'px-4 text-sm' : 'px-[18px] text-[15px]'} ${
              active ? 'border-ink bg-ink text-page' : 'border-line-strong text-muted hover:border-accent hover:text-ink'
            }`}
          >
            {filter}
          </button>
        );
      })}
      <span role="status" className="sr-only">
        {`Showing ${count} ${count === 1 ? 'project' : 'projects'}`}
      </span>
    </div>
  );
};
