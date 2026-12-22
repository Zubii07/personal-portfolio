import type { Project } from '../../types';

interface ProjectPreviewProps {
  project: Project;
  className?: string;
}

export const ProjectPreview = ({ project, className = 'aspect-[16/10]' }: ProjectPreviewProps) => (
  <div className={`relative flex bg-shot items-center justify-center gap-[4%] overflow-hidden ${className}`}>
    {project.preview.map(({ src, alt, width, height }) => (
      <img
        key={src}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        // Never scale a screenshot past its own resolution.
        style={{ maxWidth: width }}
        className={`relative h-auto border border-line-strong shadow-media ${
          project.phonePreview ? 'w-[20%] rounded-[10px] md:rounded-[18px]' : 'w-[74%] rounded-control'
        }`}
      />
    ))}
  </div>
);
