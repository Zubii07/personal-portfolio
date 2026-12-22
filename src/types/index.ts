export type ProjectFilter = 'All' | 'AI/ML' | 'Automation' | 'Software Development';
export type ProjectCategory = Exclude<ProjectFilter, 'All'>;
export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface GalleryItem {
  image: ProjectImage;
  /** `wide` spans both columns, `tall` spans two rows, `scroll` shows a long page in a scrolling frame. */
  layout?: 'wide' | 'tall' | 'scroll';
}

export interface CaseStudy {
  overview: string;
  problem: string;
  solution: string;
  objectives: string[];
  technologies: { group: string; items: string[] }[];
  features: TitledText[];
  planned?: TitledText[];
  architecture: { nodes: (TitledText & { highlight?: boolean })[]; description: string };
  /** Shown large at the top of the page: one landscape image, or four phone screens. */
  hero: ProjectImage[];
  gallery: GalleryItem[];
  results?: { metrics: { value: string; label: string }[]; notes: string[] };
}

export interface Project {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  categoryLabel: string;
  filters: ProjectCategory[];
  description: string;
  stack: string[];
  /** One landscape screenshot, or three phone screenshots. */
  preview: ProjectImage[];
  phonePreview?: boolean;
  /** Replaces `preview` on the homepage card, where a chart has to read at a smaller size. */
  cardPreview?: ProjectImage[];
  githubUrl: string;
  liveUrl?: string;
  caseStudy: CaseStudy;
}

export interface Experience {
  id: string;
  title: string;
  /** Leave out for self-employed work. */
  company?: string;
  period: string;
  /** Leave out for current roles. */
  duration?: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  icon: 'brain' | 'loop' | 'code';
  skills: string[];
}

/** Used by the archived testimonials data, which the current design does not show. */
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}
