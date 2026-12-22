import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../../data/contact';
import { HOME_SECTIONS, navItems } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../shared/Button';
import { Icon } from '../shared/Icon';
import { MobileMenu } from './MobileMenu';
import { Wordmark } from './Wordmark';

const controlClass =
  'inline-flex h-11 w-11 items-center justify-center rounded-control border border-line text-ink transition-colors hover:border-accent';
const DESKTOP_QUERY = '(min-width: 1024px)';

export const Header = () => {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const onHome = pathname === '/';
  const section = useActiveSection(HOME_SECTIONS, onHome);
  const activeId = onHome ? section : pathname.startsWith('/projects') ? 'projects' : '';

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onDesktop = () => setMenuOpen(false);
    const page = [document.getElementById('main'), document.getElementById('footer')];

    // Keep scrolling and keyboard focus inside the open menu.
    document.body.style.overflow = 'hidden';
    page.forEach((element) => element?.setAttribute('inert', ''));
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onDesktop);
    return () => {
      document.body.style.overflow = '';
      page.forEach((element) => element?.removeAttribute('inert'));
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-20">
      <div className="nav-bar border-b border-line">
        <div className={`${pathname === '/projects' ? 'wrap' : 'wrap-narrow'} flex min-h-[64px] items-center justify-between gap-3`}>
          <Wordmark />

          <nav aria-label="Main" className="hidden lg:flex">
            {navItems.map(({ id, label, to }) => {
              const active = id === activeId;
              return (
                <Link
                  key={id}
                  to={to}
                  aria-current={active ? 'true' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center px-3 text-[14.5px] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent after:transition-transform after:duration-200 hover:text-ink ${
                    active ? 'text-ink after:scale-x-100' : 'text-muted after:scale-x-0'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className={controlClass}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            </button>
            <Button
              href={profile.resume}
              download="Muhammad_Zohaib_Resume.pdf"
              leadIcon="download"
              size="small"
              className="!hidden lg:!inline-flex"
            >
              Download Resume
            </Button>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`${controlClass} lg:hidden`}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </div>
      {menuOpen && <MobileMenu activeId={activeId} onClose={() => setMenuOpen(false)} />}
    </header>
  );
};
