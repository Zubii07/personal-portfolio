import type { Project } from '../../types';
import { Button } from '../shared/Button';

export const ProjectLinks = ({ project, compact = false }: { project: Project; compact?: boolean }) => (
  <div className={`flex flex-wrap items-center ${compact ? 'gap-1.5' : 'gap-2'}`}>
    <Button
      to={`/projects/${project.slug}`}
      variant="secondary"
      icon="arrow"
      size={compact ? 'small' : 'default'}
      className={compact ? '' : 'w-full sm:w-auto'}
      ariaLabel={`View case study: ${project.name}`}
    >
      View case study
    </Button>
    <Button href={project.githubUrl} variant="ghost" size={compact ? 'small' : 'default'} leadIcon="github" ariaLabel={`GitHub: ${project.name}`}>
      GitHub
    </Button>
    {project.liveUrl && (
      <Button
        href={project.liveUrl}
        variant="ghost"
        size={compact ? 'small' : 'default'}
        leadIcon="external"
        ariaLabel={`Live demo: ${project.name}`}
      >
        Live demo
      </Button>
    )}
  </div>
);
