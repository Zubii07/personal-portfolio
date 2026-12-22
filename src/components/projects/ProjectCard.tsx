import type { Project } from '../../types';
import { TagList } from '../shared/Tag';
import { ProjectLinks } from './ProjectDetails';
import { ProjectPreview } from './ProjectPreview';

/** Full-width card for the projects page: the preview sits beside the text on wide screens. */
export const ProjectCard = ({ project }: { project: Project }) => (
  <article className="surface grid h-full overflow-hidden hover:-translate-y-1 lg:grid-cols-12">
    <ProjectPreview project={project} className="aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-full lg:py-12" />
    <div className="flex flex-1 flex-col gap-4 p-[22px] md:p-10 lg:col-span-5">
      <span className="font-mono text-[13px] text-accent-ink">{project.categoryLabel}</span>
      <h2 className="font-display text-[26px] font-semibold leading-[1.12] tracking-[-.02em] md:text-[38px]">{project.name}</h2>
      <p className="text-muted">{project.description}</p>
      <TagList items={project.stack} />
      <div className="mt-auto pt-2">
        <ProjectLinks project={project} />
      </div>
    </div>
  </article>
);
