import { Link } from 'react-router-dom';
import { profile } from '../../data/contact';
import { navItems } from '../../data/navigation';
import { Button } from '../shared/Button';
import { Icon } from '../shared/Icon';
import { SocialLinks } from '../shared/SocialLinks';

interface MobileMenuProps {
  activeId: string;
  onClose: () => void;
}

export const MobileMenu = ({ activeId, onClose }: MobileMenuProps) => (
  <div
    id="mobile-menu"
    className="menu-panel absolute inset-x-0 top-full h-[calc(100dvh-65px)] overflow-y-auto bg-page px-5 pb-6 pt-3 lg:hidden"
  >
    <nav aria-label="Mobile">
      {navItems.map(({ id, label, to }) => {
        const active = id === activeId;
        return (
          <Link
            key={id}
            to={to}
            onClick={onClose}
            aria-current={active ? 'true' : undefined}
            className={`flex min-h-[52px] items-center justify-between border-b border-line font-display text-lg font-semibold tracking-[-.01em] ${
              active ? 'text-accent-ink' : 'text-ink'
            }`}
          >
            {label}
            <Icon name="arrow" size={17} className={active ? 'text-accent-ink' : 'text-faint'} />
          </Link>
        );
      })}
    </nav>
    <Button href={profile.resume} download="Muhammad_Zohaib_Resume.pdf" leadIcon="download" className="mt-6 w-full">
      Download Resume
    </Button>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <span className="font-mono text-sm text-muted">Open to Opportunities.</span>
      <SocialLinks />
    </div>
  </div>
);
