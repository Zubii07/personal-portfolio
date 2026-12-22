import { about, capabilities, interests } from '../../data/about';
import { Icon } from '../shared/Icon';
import { IconBadge } from '../shared/IconBadge';
import { Reveal } from '../shared/Reveal';
import { Section } from '../shared/Section';
import { cardHeading, cardText } from '../shared/typography';

/** Splitting on ** puts the bold parts at the odd positions. */
const withBold = (text: string) =>
  text.split('**').map((part, index) =>
    index % 2 ? (
      <strong key={part} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );

const Capabilities = () => (
  <>
    <Reveal>
      <h3 className="mb-3.5 mt-8 font-display text-xl font-semibold leading-[1.3] tracking-[-.01em]">Capabilities</h3>
    </Reveal>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {capabilities.map(({ icon, title, text, projects }, index) => (
        <li key={title}>
          <Reveal index={index} className="h-full">
            <div className="tile tile-lift grid h-full grid-cols-[22px_minmax(0,1fr)] content-start gap-x-3 gap-y-1.5 p-4 sm:flex sm:flex-col sm:gap-2.5 sm:p-5">
              <Icon name={icon} size={22} className="text-accent-ink" />
              <h4 className={`${cardHeading} lg:min-h-[45px]`}>{title}</h4>
              <p className={`${cardText} col-start-2`}>{text}</p>
              <p className="col-start-2 mt-auto pt-1 font-mono text-xs leading-normal text-faint">{projects}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  </>
);

export const About = () => (
  <Section id="about" title="About Me">
    <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <Reveal>
        <div className="tile grid h-full gap-3.5 p-[18px] sm:p-6">
          {about.map((paragraph) => (
            <p key={paragraph} className="text-[15px] leading-[1.65] text-muted sm:text-[16px]">
              {withBold(paragraph)}
            </p>
          ))}
        </div>
      </Reveal>
      <Reveal index={1}>
        <div className="tile flex h-full flex-col gap-2.5 p-[18px] sm:gap-3 sm:p-6">
          <div className="flex items-center gap-3">
            <IconBadge name="compass" tone="live" />
            <h3 className={`${cardHeading} sm:text-[18px]`}>Areas of Interest</h3>
          </div>
          <ul className="grid grid-cols-2 gap-x-2.5 lg:grid-cols-1">
            {interests.map(({ icon, label }) => (
              <li key={label} className="flex items-center gap-2 py-[7px] text-sm leading-[1.35] sm:gap-2.5 sm:text-[15px] sm:leading-[1.6]">
                <Icon name={icon} size={17} className="text-accent-ink" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
    <Capabilities />
  </Section>
);
