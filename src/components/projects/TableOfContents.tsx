import { useEffect, useState } from 'react';
import { Icon } from '../shared/Icon';

export interface TocItem {
  id: string;
  label: string;
}

interface TocProps {
  items: TocItem[];
  active: string;
}

/** Desktop: a quiet list that stays beside the text. */
export const SideContents = ({ items, active }: TocProps) => (
  <nav aria-label="On this page" className="sticky top-[92px] hidden w-[168px] flex-none lg:block">
    <p className="mb-1.5 font-mono text-xs text-faint">On this page</p>
    {items.map(({ id, label }) => (
      <a
        key={id}
        href={`#${id}`}
        aria-current={active === id ? 'true' : undefined}
        className={`flex min-h-[32px] items-center text-[13px] transition-colors hover:text-ink ${
          active === id ? 'border-l-2 border-accent pl-[13px] font-medium text-ink' : 'border-l border-line pl-3.5 text-faint'
        }`}
      >
        {label}
      </a>
    ))}
  </nav>
);

/** Phone and tablet: one bar under the header that names the current section and opens the list. */
export const MobileContents = ({ items, active }: TocProps) => {
  const [open, setOpen] = useState(false);
  const current = items.find(({ id }) => id === active) ?? items[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[64px] z-10 -mx-5 mt-5 border-y border-line bg-page sm:-mx-10 lg:hidden"
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="page-sections"
        className="flex min-h-[46px] w-full items-center gap-2.5 px-5 text-left text-sm font-medium sm:px-10"
      >
        <span className="font-normal text-faint">On this page</span>
        {current.label}
        <Icon name="arrow" size={16} className={`ml-auto text-faint ${open ? '-rotate-90' : 'rotate-90'}`} />
      </button>
      {/* Laid over the page, so opening it never moves the text. */}
      {open && (
        <div
          id="page-sections"
          className="absolute inset-x-0 top-full grid grid-cols-2 border-y border-line bg-page px-5 py-1.5 shadow-media sm:grid-cols-3 sm:px-10"
        >
          {items.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={active === id ? 'true' : undefined}
              className={`flex min-h-[44px] items-center text-sm ${active === id ? 'text-accent-ink' : 'text-muted'}`}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
