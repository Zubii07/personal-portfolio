import { Icon, type IconName } from './Icon';

interface IconBadgeProps {
  name: IconName;
  tone?: 'accent' | 'live';
}

const tones = { accent: 'bg-accent-soft text-accent-ink', live: 'bg-live-soft text-live' };

export const IconBadge = ({ name, tone = 'accent' }: IconBadgeProps) => (
  <span className={`inline-flex h-9 w-9 flex-none items-center justify-center rounded-[9px] ${tones[tone]}`}>
    <Icon name={name} size={18} />
  </span>
);
