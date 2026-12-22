import { profile } from '../../data/contact';
import { Icon, type IconName } from '../shared/Icon';
import { Reveal } from '../shared/Reveal';
import { Section } from '../shared/Section';
import { sectionHeading, sectionLede } from '../shared/typography';
import { ContactForm } from './ContactForm';

const rows: { icon: IconName; label: string; text: string; href: string }[] = [
  { icon: 'mail', label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  { icon: 'linkedin', label: 'LinkedIn', text: profile.name, href: profile.linkedin },
  { icon: 'github', label: 'GitHub', text: profile.github.split('/').pop() ?? '', href: profile.github },
];

export const Contact = () => (
  <Section id="contact">
    <div className="grid gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <Reveal className="flex flex-col gap-6">
        <div>
          <h2 className={sectionHeading}>Let's Build Something Meaningful.</h2>
          <p className={sectionLede}>
            Open to opportunities in Artificial Intelligence, Machine Learning and Agentic AI.
          </p>
        </div>
        <dl className="border-b border-line">
          {rows.map(({ icon, label, text, href }) => (
            <div
              key={label}
              className="flex min-h-[48px] items-center gap-[9px] border-t border-line text-sm min-[381px]:gap-3 min-[381px]:text-[15px]"
            >
              <Icon name={icon} size={18} className="text-accent-ink" />
              <dt className="w-[58px] flex-none text-faint min-[381px]:w-[68px]">{label}</dt>
              <dd className="min-w-0 flex-1">
                <a
                  href={href}
                  className="flex min-h-[44px] items-center leading-snug transition-colors [overflow-wrap:anywhere] hover:text-accent-ink"
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal index={1}>
        <ContactForm />
      </Reveal>
    </div>
  </Section>
);
