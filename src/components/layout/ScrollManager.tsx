import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Scrolls to the hash target, or to the top of a new page, and moves keyboard focus with it. */
export const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const firstLoad = lastPath.current === null;
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;

    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      // Sections set their own scroll margin to clear the sticky header.
      target.scrollIntoView({ behavior: samePage ? 'auto' : 'instant' });
      if (!firstLoad) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      return;
    }

    if (firstLoad || (navigationType === 'POP' && samePage)) return;
    window.scrollTo({ top: 0, behavior: samePage ? 'auto' : 'instant' });
    if (!samePage) document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash, key, navigationType]);

  return null;
};
