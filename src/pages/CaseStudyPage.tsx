import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  Architecture,
  CaseSection,
  Features,
  Gallery,
  HeroImages,
  Objectives,
  Prose,
  Results,
  Technologies,
} from '../components/projects/CaseStudyParts';
import { MobileContents, SideContents, type TocItem } from '../components/projects/TableOfContents';
import { Button } from '../components/shared/Button';
import { Icon } from '../components/shared/Icon';
import { findProject, projects, renamedProjects } from '../data/projects';
import { useActiveSection } from '../hooks/useActiveSection';
import { usePageTitle } from '../hooks/usePageTitle';
import type { Project } from '../types';
import { NotFoundPage } from './NotFoundPage';

/** Just below where a section lands when its link is chosen, so short sections are marked correctly. */
const READING_LINE = 150;

const buildToc = (hasResults: boolean): TocItem[] => [
  { id: 'overview', label: 'Overview' },
  // Side by side on desktop, so they share one entry.
  { id: 'problem', label: 'Problem & solution' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'features', label: 'Key features' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'screenshots', label: 'Screenshots' },
  ...(hasResults ? [{ id: 'results', label: 'Results' }] : []),
  { id: 'repository', label: 'Repository' },
];

const Breadcrumbs = ({ name }: { name: string }) => {
  const link = 'inline-flex min-h-[44px] items-center text-muted transition-colors hover:text-ink';

  return (
    <nav aria-label="Breadcrumb" className="pt-4 text-[13px] text-faint">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li>
          <Link to="/" className={link}>
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link to="/projects" className={link}>
            Projects
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">
          {name}
        </li>
      </ol>
    </nav>
  );
};

const CaseStudyIntro = ({ project }: { project: Project }) => (
  <>
    <Breadcrumbs name={project.name} />
    <div className="mb-6 mt-1.5 grid gap-[18px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
      <div>
        <p className="font-mono text-xs leading-normal text-accent-ink">{project.categoryLabel}</p>
        <h1 className="mt-2 font-display text-[34px] font-bold leading-[1.06] tracking-[-.032em] sm:text-[44px] lg:text-[52px]">
          {project.name}
        </h1>
        <p className="mt-3 max-w-[620px] text-[15px] leading-[1.6] text-muted lg:text-[16px]">{project.description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button href={project.githubUrl} variant="secondary" size="small" leadIcon="github">
          GitHub
        </Button>
        {project.liveUrl && (
          <Button href={project.liveUrl} size="small" icon="external">
            Live demo
          </Button>
        )}
      </div>
    </div>
    <HeroImages images={project.caseStudy.hero} />
  </>
);

const Repository = ({ url }: { url: string }) => (
  <section
    id="repository"
    className="flex scroll-mt-[128px] flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-xl border border-line bg-card px-4 py-3.5 lg:scroll-mt-[92px]"
  >
    <div className="flex min-w-0 items-center gap-3.5">
      <Icon name="github" size={24} />
      <div className="min-w-0">
        <h2 className="font-display text-lg font-semibold leading-tight tracking-[-.02em]">Repository</h2>
        <p className="font-mono text-xs leading-normal text-muted [overflow-wrap:anywhere]">{url.replace('https://', '')}</p>
      </div>
    </div>
    <Button href={url} variant="secondary" size="small" icon="external">
      View on GitHub
    </Button>
  </section>
);

const CaseStudyBody = ({ project }: { project: Project }) => {
  const study = project.caseStudy;

  return (
    <div className="min-w-0 flex-1">
      <CaseSection id="overview" title="Project Overview">
        <Prose>{study.overview}</Prose>
      </CaseSection>
      <div id="problem" className="grid scroll-mt-[128px] gap-x-10 lg:scroll-mt-[92px] lg:grid-cols-2">
        <CaseSection title="Problem Statement">
          <Prose>{study.problem}</Prose>
        </CaseSection>
        <CaseSection title="Proposed Solution">
          <Prose>{study.solution}</Prose>
        </CaseSection>
      </div>
      <CaseSection id="objectives" title="Project Objectives">
        <Objectives items={study.objectives} />
      </CaseSection>
      <CaseSection id="technologies" title="Technologies Used">
        <Technologies groups={study.technologies} />
      </CaseSection>
      <CaseSection id="features" title="Key Implemented Features">
        <Features features={study.features} planned={study.planned} />
      </CaseSection>
      <CaseSection id="architecture" title="System Architecture">
        <Architecture {...study.architecture} />
      </CaseSection>
      <CaseSection id="screenshots" title="Project Screenshots">
        <Gallery items={study.gallery} phones={Boolean(project.phonePreview)} />
      </CaseSection>
      {study.results && (
        <CaseSection id="results" title="Results and Evaluation">
          <Results {...study.results} />
        </CaseSection>
      )}
      <Repository url={project.githubUrl} />
    </div>
  );
};

const CaseStudy = ({ project }: { project: Project }) => {
  const toc = useMemo(() => buildToc(Boolean(project.caseStudy.results)), [project]);
  const ids = useMemo(() => toc.map(({ id }) => id), [toc]);
  const active = useActiveSection(ids, true, READING_LINE);
  usePageTitle(project.name);

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="wrap-narrow">
      <CaseStudyIntro project={project} />
      <MobileContents items={toc} active={active} />
      <div className="mt-8 flex items-start gap-14 lg:mt-11">
        <SideContents items={toc} active={active} />
        <CaseStudyBody project={project} />
      </div>
      <Link
        to={`/projects/${next.slug}`}
        className="group mt-9 flex items-center justify-between gap-4 border-t border-line py-4"
      >
        <span>
          <span className="block font-mono text-xs leading-normal text-faint">Next project</span>
          <span className="mt-0.5 block font-display text-lg font-semibold leading-[1.3] tracking-[-.015em]">{next.name}</span>
        </span>
        <Icon name="arrow" size={20} className="text-accent-ink transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </article>
  );
};

export const CaseStudyPage = () => {
  const { slug = '' } = useParams();
  const project = findProject(slug);

  if (project) return <CaseStudy key={project.slug} project={project} />;
  if (slug in renamedProjects) return <Navigate to={`/projects/${renamedProjects[slug]}`} replace />;
  return <NotFoundPage />;
};
