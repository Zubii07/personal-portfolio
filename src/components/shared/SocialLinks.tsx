import { profile } from '../../data/contact';
import { Icon, type IconName } from './Icon';

const links: { label: string; href: string; icon: IconName }[] = [
  { label: 'GitHub', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
];

export const SocialLinks = ({ className = '' }: { className?: string }) => (
  <div className={`flex gap-2 ${className}`}>
    {links.map(({ label, href, icon }) => (
      <a
        key={label}
        href={href}
        aria-label={label}
        className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line text-ink transition-colors hover:border-accent"
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <Icon name={icon} size={19} />
      </a>
    ))}
  </div>
);
