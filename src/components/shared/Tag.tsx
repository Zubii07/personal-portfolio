import type { ReactNode } from 'react';

type TagSize = 'default' | 'compact' | 'small';

interface TagProps {
  children: ReactNode;
  icon?: ReactNode;
  size?: TagSize;
}

const sizes: Record<TagSize, string> = {
  default: 'min-h-[30px] px-2.5 text-[13px]',
  compact: 'min-h-[26px] px-[9px] text-[12.5px]',
  small: 'min-h-[25px] px-2 text-xs',
};
const withIcon = 'min-h-[34px] gap-[7px] px-[11px] text-[13px]';

export const Tag = ({ children, icon, size = 'default' }: TagProps) => (
  <span
    className={`inline-flex items-center rounded-tag border border-line bg-raise font-mono text-ink ${icon ? withIcon : sizes[size]}`}
  >
    {icon}
    {children}
  </span>
);

export const TagList = ({ items, size = 'default' }: { items: string[]; size?: TagSize }) => (
  <ul className={`flex flex-wrap ${size === 'default' ? 'gap-2' : 'gap-1.5'}`}>
    {items.map((item) => (
      <li key={item} className="flex">
        <Tag size={size}>{item}</Tag>
      </li>
    ))}
  </ul>
);
