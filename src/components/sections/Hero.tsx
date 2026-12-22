import { Link } from 'react-router-dom';
import { profile } from '../../data/contact';
import { projects } from '../../data/projects';
import { Button } from '../shared/Button';
import { Icon } from '../shared/Icon';
import { SocialLinks } from '../shared/SocialLinks';

const CORNERS = [
  '-left-2 -top-2 border-l-2 border-t-2',
  '-right-2 -top-2 border-r-2 border-t-2',
  '-bottom-2 -left-2 border-b-2 border-l-2',
  '-bottom-2 -right-2 border-b-2 border-r-2',
];

const Portrait = () => (
  <div className="relative mx-2 w-full max-w-[220px] sm:ml-0 sm:max-w-[252px] sm:justify-self-end lg:max-w-[300px]">
    {CORNERS.map((corner) => (
      <span key={corner} aria-hidden="true" className={`absolute h-4 w-4 border-accent ${corner}`} />
    ))}
    <img
      src="/portrait.webp"
      alt={`Portrait of ${profile.name}`}
      width={1000}
      height={1200}
      className="aspect-[5/6] w-full rounded object-cover"
    />
  </div>
);

/** One column on phones, two on tablets, four on wide screens. The first item of each row stays on the page edge. */
const WORK_CELL = [
  'sm:pl-0 sm:border-r lg:border-r-0',
  'border-t sm:border-t-0 lg:border-l',
  'border-t sm:border-r sm:pl-0 lg:border-l lg:border-r-0 lg:border-t-0 lg:pl-[18px]',
  'border-t lg:border-l lg:border-t-0',
];

const SelectedWork = () => (
  <nav
    aria-label="Selected work"
    className="mt-9 grid border-y border-line sm:mt-11 sm:grid-cols-2 lg:grid-cols-4"
  >
    {projects.map(({ slug, shortName, tagline }, index) => (
      <Link
        key={slug}
        to={`/projects/${slug}`}
        className={`group flex items-center justify-between gap-3 border-line py-[13px] sm:px-[18px] lg:py-4 ${WORK_CELL[index] ?? ''}`}
      >
        <span className="min-w-0">
          <span className="block font-display text-base font-semibold leading-[1.3]">{shortName}</span>
          <span className="block text-[13.5px] leading-normal text-muted">{tagline}</span>
        </span>
        <Icon
          name="arrow"
          size={16}
          className="text-accent-ink transition-transform duration-200 group-hover:translate-x-1"
        />
      </Link>
    ))}
  </nav>
);

export const Hero = () => (
  <section id="home" className="wrap-narrow pt-7 sm:pt-14 lg:pt-16">
    <div className="grid items-center gap-[30px] sm:grid-cols-[minmax(0,1fr)_260px] sm:gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
      <div>
        <p className="mb-5 flex items-center gap-2.5 pl-1 text-sm font-medium">
          <span aria-hidden="true" className="live-dot" />
          Open to Opportunities.
        </p>
        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-.035em] min-[381px]:text-[38px] sm:text-[46px] lg:text-[56px]">
          <span className="mb-1 block font-sans text-[15px] font-normal leading-[1.65] tracking-normal text-muted sm:text-[16px]">
            Hello, I'm
          </span>
          {profile.name}
        </h1>
        <p className="mt-3 font-display text-[26px] font-medium leading-[1.2] tracking-[-.02em] text-accent-ink sm:text-[28px] lg:text-[34px]">
          Building Intelligent Solutions.
        </p>
        <p className="mt-4 max-w-[500px] text-[15px] leading-[1.65] text-muted sm:text-[16px]">
          I work across Artificial Intelligence, Machine Learning, Agentic AI and software development, and turn them into
          systems people can use.
        </p>
        <div className="mt-[26px] flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <Button to="/#projects" icon="arrow" size="compact">
            Explore My Work
          </Button>
          <Button
            href={profile.resume}
            download="Muhammad_Zohaib_CV.pdf"
            variant="secondary"
            leadIcon="download"
            size="compact"
          >
            Download CV
          </Button>
        </div>
        <SocialLinks className="mt-5" />
      </div>
      <Portrait />
    </div>
    <SelectedWork />
  </section>
);
