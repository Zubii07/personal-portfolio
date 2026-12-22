import { skillGroups } from '../../data/skills';
import { IconBadge } from '../shared/IconBadge';
import { Reveal } from '../shared/Reveal';
import { Section } from '../shared/Section';
import { Tag } from '../shared/Tag';
import { TechIcon, hasTechIcon } from '../shared/TechIcon';
import { cardHeading } from '../shared/typography';

export const Skills = () => (
  <Section id="skills" title="Technical skills">
    <div className="grid gap-4 lg:grid-cols-3">
      {skillGroups.map(({ title, icon, skills }, index) => (
        <Reveal key={title} index={index}>
          <div className="tile grid h-full gap-3.5 p-[18px] sm:grid-cols-[230px_minmax(0,1fr)] sm:items-center sm:gap-5 sm:p-6 lg:flex lg:flex-col lg:items-stretch lg:gap-[18px]">
            <div className="flex items-center gap-3 lg:min-h-[47px]">
              <IconBadge name={icon} tone={icon === 'loop' ? 'live' : 'accent'} />
              <h3 className={`${cardHeading} min-w-0 sm:text-[18px]`}>{title}</h3>
            </div>
            <ul className="flex flex-wrap content-start gap-[7px]">
              {skills.map((skill) => (
                <li key={skill} className="flex">
                  <Tag icon={hasTechIcon(skill) ? <TechIcon name={skill} /> : undefined}>{skill}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);
