import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { sectionHeading } from './typography';

interface SectionProps {
  id: string;
  title?: string;
  children: ReactNode;
}

/** One homepage section. */
export const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} className="wrap-narrow scroll-mt-16 pt-[52px] sm:pt-[88px]">
    {title && (
      <Reveal className="mb-5 sm:mb-7">
        <h2 className={sectionHeading}>{title}</h2>
      </Reveal>
    )}
    {children}
  </section>
);
