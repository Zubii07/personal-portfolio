import { useEffect, useState } from 'react';

/**
 * Returns the id of the section being read: the last one whose top has passed
 * `offset` pixels from the top of the screen, or a third of the way down.
 */
export const useActiveSection = (ids: readonly string[], enabled = true, offset?: number): string => {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = offset ?? window.innerHeight / 3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = ids.filter((id) => {
        const element = document.getElementById(id);
        return element !== null && element.getBoundingClientRect().top <= line;
      });
      // At the end of the page the last sections cannot reach the line, so keep the one that was chosen.
      const chosen = window.location.hash.slice(1);
      const last = ids.indexOf(chosen) > ids.indexOf(passed[passed.length - 1]) ? chosen : ids[ids.length - 1];
      setActive((atEnd && window.scrollY > 0 ? last : passed[passed.length - 1]) ?? ids[0] ?? '');
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Choosing a link at the end of the page changes the section without scrolling.
    window.addEventListener('hashchange', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [ids, enabled, offset]);

  return active;
};
