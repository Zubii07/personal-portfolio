import type { Project } from '../../types';
import { TagList } from '../shared/Tag';
import { cardText } from '../shared/typography';
import { ProjectLinks } from './ProjectDetails';

/** A 16:10 frame, the same size on every card. Screenshots scale down to fit and are never cropped or stretched. */
const ScreenshotFrame = ({ project }: { project: Project }) => (
  <div className="relative aspect-[16/10] border-b border-line bg-shot">
    <div className="absolute inset-3 flex items-center justify-center gap-[4%] lg:inset-[22px]">
      {(project.cardPreview ?? project.preview).map(({ src, alt, width, height }) => (
        <img
          key={src}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={`h-auto max-h-full w-auto min-w-0 object-contain object-center ring-1 ring-line-strong ${
            project.phonePreview ? 'max-w-[28%] rounded-[9px]' : 'max-w-full rounded-md'
          }`}
        />
      ))}
    </div>
  </div>
);

export const FeaturedProjectCard = ({ project }: { project: Project }) => (
  <article className="tile tile-lift flex h-full flex-col overflow-hidden">
    <ScreenshotFrame project={project} />
    <div className="flex flex-1 flex-col gap-2.5 px-5 pb-4 pt-[18px]">
      <span className="font-mono text-[12.5px] leading-normal text-accent-ink">{project.categoryLabel}</span>
      <h3 className="font-display text-lg font-semibold leading-tight tracking-[-.015em] sm:text-[19px]">{project.name}</h3>
      <p className={cardText}>{project.description}</p>
      <TagList items={project.stack} size="compact" />
      <div className="mt-auto pt-2">
        <ProjectLinks project={project} compact />
      </div>
    </div>
  </article>
);
