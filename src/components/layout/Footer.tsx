import { useLocation } from 'react-router-dom';
import { profile } from '../../data/contact';
import { Icon } from '../shared/Icon';
import { SocialLinks } from '../shared/SocialLinks';

export const Footer = () => {
  const { pathname } = useLocation();

  const backToTop = () => {
    window.scrollTo({ top: 0 });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <footer id="footer" className="border-t border-line">
      <div
        className={`${pathname === '/projects' ? 'wrap' : 'wrap-narrow'} flex flex-col items-center pb-1.5 pt-4 text-center`}
      >
        <p className="font-display text-lg font-semibold leading-tight tracking-[-.015em]">{profile.name}</p>
        <p className="mt-1 text-[15px] leading-normal text-muted">
          AI/ML Engineer building practical AI for real world problems.
        </p>
        <p className="text-sm leading-normal text-faint">
          Open to AI/ML roles, freelance projects and collaborations.
        </p>
        <div className="mt-3 flex gap-2">
          <SocialLinks />
          <button
            type="button"
            onClick={backToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line transition-colors hover:border-accent"
          >
            <Icon name="up" size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};
