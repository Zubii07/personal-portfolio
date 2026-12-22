import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectFilters } from '../components/projects/ProjectFilters';
import { Reveal } from '../components/shared/Reveal';
import { usePageTitle } from '../hooks/usePageTitle';
import { useProjectFilter } from '../hooks/useProjectFilter';

export const ProjectsPage = () => {
  usePageTitle('Projects');
  const { filter, visible, changeFilter, cardRef } = useProjectFilter();

  return (
    <div className="wrap pb-[72px] pt-12 md:pb-32 md:pt-[88px]">
      <h1 className="font-display text-[52px] font-bold leading-none tracking-[-.045em] md:text-[clamp(52px,6.4vw,92px)]">
        Projects
      </h1>
      <p className="mb-8 mt-5 max-w-[620px] text-lg text-muted md:mb-12 md:text-xl">
        Machine learning, agentic AI and software work. Each project has a case study covering the problem, the solution
        and how it works.
      </p>
      <ProjectFilters value={filter} onChange={changeFilter} />
      <div className="flex flex-col gap-4 md:gap-6">
        {visible.map((project) => (
          <Reveal key={project.slug} elementRef={cardRef(project.slug)}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
};
