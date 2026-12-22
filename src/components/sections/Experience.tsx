import { experiences } from '../../data/experience';
import { Reveal } from '../shared/Reveal';
import { Section } from '../shared/Section';
import { TagList } from '../shared/Tag';
import { cardHeading, cardText } from '../shared/typography';

const MARKER = {
  current: 'border-2 border-page bg-accent shadow-[0_0_0_1.5px_var(--accent)]',
  earlier: 'border-[1.5px] border-line-strong bg-page',
};

export const Experience = () => (
  <Section id="experience" title="Professional experience">
    <ol className="grid gap-3.5">
      {experiences.map(({ id, title, company, period, duration, highlights, tags }, index) => (
        <li key={id} className="relative pl-7">
          {/* The line runs to the next entry's marker, across the gap between cards. */}
          {index < experiences.length - 1 && (
            <span aria-hidden="true" className="absolute -bottom-10 left-[5px] top-[26px] w-px bg-line-strong" />
          )}
          <span
            aria-hidden="true"
            className={`absolute left-0 top-[26px] h-[11px] w-[11px] rounded-full ${index ? MARKER.earlier : MARKER.current}`}
          />
          <Reveal>
            <div className="tile grid gap-3 p-[18px] sm:px-5">
              <div className="grid gap-x-5 gap-y-0.5 sm:grid-cols-[minmax(0,1fr)_auto]">
                <h3 className={`${cardHeading} sm:text-[18px]`}>
                  {title} <span className="font-medium text-muted">{company ? `at ${company}` : '(self-employed)'}</span>
                </h3>
                <p className="font-mono text-xs leading-normal text-faint sm:pt-0.5 sm:text-[13px]">
                  {duration ? `${period}, ${duration}` : period}
                </p>
              </div>
              <ul className="grid gap-1.5">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className={`${cardText} relative pl-4 before:absolute before:left-0 before:top-2.5 before:h-[5px] before:w-[5px] before:rounded-full before:bg-accent`}
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
              <TagList items={tags} size="compact" />
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);
