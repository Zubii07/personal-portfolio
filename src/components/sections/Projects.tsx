import { useProjectFilter } from '../../hooks/useProjectFilter';
import { FeaturedProjectCard } from '../projects/FeaturedProjectCard';
import { ProjectFilters } from '../projects/ProjectFilters';
import { Button } from '../shared/Button';
import { Reveal } from '../shared/Reveal';
import { Section } from '../shared/Section';

export const Projects = () => {
  const { filter, visible, changeFilter, cardRef } = useProjectFilter();

  return (
    <Section id="projects" title="Featured projects">
      <ProjectFilters value={filter} onChange={changeFilter} compact />
      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal key={project.slug} elementRef={cardRef(project.slug)} index={index % 2}>
            <FeaturedProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      <div className="mt-6 flex justify-center">
        <Button to="/projects" variant="secondary" size="compact" icon="arrow" className="w-full sm:w-auto">
          View all projects
        </Button>
      </div>
    </Section>
  );
};
