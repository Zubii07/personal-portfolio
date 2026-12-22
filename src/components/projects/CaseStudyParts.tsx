import type { ReactNode } from 'react';
import type { CaseStudy, GalleryItem, ProjectImage, TitledText } from '../../types';
import { Icon } from '../shared/Icon';
import { TagList } from '../shared/Tag';

const card = 'rounded-xl border border-line bg-card';
const cardTitle = 'font-display text-base font-semibold leading-[1.35] tracking-[-.01em]';
const smallText = 'text-[13px] leading-[1.55] text-muted';
const label = 'font-mono text-xs leading-normal text-faint';
/** Plain frame shared by every screenshot. */
const frame = 'rounded-xl border border-line bg-shot p-1.5 sm:p-2.5';

export const CaseSection = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
  <section id={id} className="scroll-mt-[128px] pb-9 sm:pb-11 lg:scroll-mt-[92px]">
    <h2 className="mb-3 font-display text-[21px] font-semibold leading-[1.2] tracking-[-.02em] sm:mb-3.5 sm:text-2xl">
      {title}
    </h2>
    {children}
  </section>
);

export const Prose = ({ children }: { children: ReactNode }) => (
  <p className="max-w-[70ch] text-[15px] leading-[1.7] text-muted">{children}</p>
);

/** Main image at the top of the page. Phone screens sit side by side, with fewer on narrow screens. */
export const HeroImages = ({ images }: { images: ProjectImage[] }) => {
  const phones = images.length > 1;

  return (
    <div className={`flex items-center justify-center ${phones ? 'gap-2 sm:gap-3.5 lg:gap-5' : ''} ${frame} ${phones ? 'sm:!p-3.5 lg:!p-5' : ''}`}>
      {images.map(({ src, alt, width, height }) => (
        <img
          key={src}
          src={src}
          alt={alt}
          width={width}
          height={height}
          decoding="async"
          className={
            phones
              ? 'h-auto w-[calc(50%-4px)] min-w-0 rounded-xl object-contain sm:w-[calc(33.333%-10px)] sm:rounded-2xl lg:w-[calc(25%-15px)] lg:rounded-[18px] [&:nth-child(3)]:hidden sm:[&:nth-child(3)]:block [&:nth-child(4)]:hidden lg:[&:nth-child(4)]:block'
              : 'h-auto max-h-[720px] w-full rounded-[7px] object-contain object-center'
          }
        />
      ))}
    </div>
  );
};

export const Objectives = ({ items }: { items: string[] }) => (
  <ul className="grid gap-x-7 gap-y-2.5 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="flex gap-2.5 text-[14.5px] leading-[1.55]">
        <Icon name="check" size={17} className="mt-[3px] text-accent-ink" />
        {item}
      </li>
    ))}
  </ul>
);

export const Technologies = ({ groups }: { groups: CaseStudy['technologies'] }) => (
  <dl className={`grid gap-x-7 gap-y-3.5 p-4 sm:grid-cols-2 sm:p-5 ${card}`}>
    {groups.map(({ group, items }) => (
      <div key={group}>
        <dt className={label}>{group}</dt>
        <dd className="mt-[7px]">
          <TagList items={items} size="small" />
        </dd>
      </div>
    ))}
  </dl>
);

const FeatureCard = ({ item, planned = false }: { item: TitledText; planned?: boolean }) => (
  <li
    className={`px-4 py-3.5 sm:last:odd:col-span-2 ${planned ? 'rounded-xl border border-dashed border-line-strong' : card}`}
  >
    <div className="flex items-baseline justify-between gap-2.5">
      <h3 className={cardTitle}>{item.title}</h3>
      {planned && <span className={label}>Planned</span>}
    </div>
    <p className={`mt-1 ${smallText}`}>{item.text}</p>
  </li>
);

export const Features = ({ features, planned = [] }: Pick<CaseStudy, 'features' | 'planned'>) => (
  <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
    {features.map((item) => (
      <FeatureCard key={item.title} item={item} />
    ))}
    {planned.map((item) => (
      <FeatureCard key={item.title} item={item} planned />
    ))}
  </ul>
);

/** The steps run down the page on small screens and across it on desktop. */
export const Architecture = ({ nodes, description }: CaseStudy['architecture']) => (
  <div className={`p-4 sm:p-5 ${card}`}>
    <ol className="mb-4 grid gap-[22px] lg:grid-cols-5 lg:gap-5">
      {nodes.map(({ title, text, highlight }, index) => (
        <li
          key={title}
          className={`relative rounded-control border px-3 py-[11px] ${
            highlight ? 'border-accent bg-accent-soft' : 'border-line-strong bg-raise'
          }`}
        >
          {index > 0 && (
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[-18px] h-[7px] w-[7px] -translate-x-1/2 rotate-45 border-b-[1.5px] border-r-[1.5px] border-accent-ink lg:left-[-14px] lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:-rotate-45"
            />
          )}
          <h3 className="font-display text-[14.5px] font-semibold leading-[1.35]">{title}</h3>
          <p className="mt-0.5 text-[12.5px] leading-[1.45] text-muted">{text}</p>
        </li>
      ))}
    </ol>
    <p className="max-w-[84ch] text-sm leading-[1.65] text-muted">{description}</p>
  </div>
);

const spans = { wide: 'sm:col-span-2', tall: 'sm:row-span-2', scroll: 'sm:col-span-2' };

const Shot = ({ image, layout, phone }: GalleryItem & { phone: boolean }) => {
  const scroll = layout === 'scroll';
  // Limits the height through the width, so the space is reserved before the image loads and links to later sections land correctly.
  const maxWidth = scroll ? undefined : Math.round(((phone ? 400 : 470) * image.width) / image.height);

  const link = (
    <a
      href={image.src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open full size: ${image.caption}`}
      className={scroll ? 'block' : `flex flex-1 items-center justify-center transition-colors hover:border-accent ${frame}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        style={{ maxWidth }}
        className={`h-auto w-full min-w-0 object-contain object-center ${phone ? 'rounded-control' : 'rounded-[7px]'}`}
      />
    </a>
  );

  return (
    <figure className={`flex min-w-0 flex-col ${layout ? spans[layout] : ''}`}>
      {scroll ? (
        <div tabIndex={0} role="region" aria-label={image.caption} className={`h-[440px] overflow-y-auto sm:h-[520px] ${frame}`}>
          {link}
        </div>
      ) : (
        link
      )}
      <figcaption className="mt-2 text-[12.5px] leading-normal text-faint">{image.caption}</figcaption>
    </figure>
  );
};

export const Gallery = ({ items, phones }: { items: GalleryItem[]; phones: boolean }) => (
  <div className={`grid gap-4 ${phones ? 'grid-cols-2 !gap-x-2.5 sm:grid-cols-3 sm:!gap-x-3.5' : 'sm:grid-cols-2'}`}>
    {items.map((item) => (
      <Shot key={item.image.src} {...item} phone={phones} />
    ))}
  </div>
);

export const Results = ({ metrics, notes }: NonNullable<CaseStudy['results']>) => (
  <>
    <dl className="mb-3.5 grid gap-2.5 sm:grid-cols-3">
      {metrics.map(({ value, label: text }) => (
        <div
          key={text}
          className="flex flex-col rounded-xl rounded-l border border-l-2 border-line border-l-accent bg-card px-4 py-[13px]"
        >
          <dt className="order-2 mt-1 text-[12.5px] leading-normal text-muted">{text}</dt>
          <dd className="font-display text-2xl font-semibold leading-[1.2] tracking-[-.02em]">{value}</dd>
        </div>
      ))}
    </dl>
    <div className="grid gap-2">
      {notes.map((note) => (
        <p key={note} className="max-w-[70ch] text-sm leading-[1.65] text-muted">
          {note}
        </p>
      ))}
    </div>
  </>
);
