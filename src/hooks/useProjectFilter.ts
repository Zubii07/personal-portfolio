import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { filterProjects } from '../data/projects';
import type { Project, ProjectFilter } from '../types';

const LEAVE_MS = 120;
const MOVE_MS = 240;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Filter state plus the card transition: leaving cards fade out, then the
 * remaining cards slide from their old position to the new one.
 * Give each card wrapper `ref={cardRef(slug)}`.
 */
export const useProjectFilter = () => {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [visible, setVisible] = useState<Project[]>(() => filterProjects('All'));
  const cards = useRef(new Map<string, HTMLElement>());
  const previousRects = useRef<Map<string, DOMRect> | null>(null);
  const timer = useRef(0);

  const cardRef = useCallback(
    (slug: string) => (element: HTMLElement | null) => {
      if (element) cards.current.set(slug, element);
      else cards.current.delete(slug);
    },
    [],
  );

  const changeFilter = (next: ProjectFilter) => {
    if (next === filter) return;
    const nextProjects = filterProjects(next);
    setFilter(next);
    window.clearTimeout(timer.current);

    if (prefersReducedMotion()) {
      setVisible(nextProjects);
      return;
    }

    const staying = new Set(nextProjects.map(({ slug }) => slug));
    const leaving = [...cards.current].filter(([slug]) => !staying.has(slug));
    leaving.forEach(([, element]) => element.animate({ opacity: 0 }, { duration: LEAVE_MS, fill: 'forwards' }));

    timer.current = window.setTimeout(
      () => {
        previousRects.current = new Map([...cards.current].map(([slug, element]) => [slug, element.getBoundingClientRect()]));
        setVisible(nextProjects);
      },
      leaving.length ? LEAVE_MS : 0,
    );
  };

  useLayoutEffect(() => {
    const before = previousRects.current;
    previousRects.current = null;
    if (!before) return;

    cards.current.forEach((element, slug) => {
      const options = { duration: MOVE_MS, easing: 'ease' };
      const from = before.get(slug);
      // Cards on screen move or fade here, so the scroll reveal is not needed again.
      element.classList.add('is-visible');
      element.getAnimations().forEach((animation) => animation.cancel());

      if (!from) {
        element.animate([{ opacity: 0 }, { opacity: 1 }], options);
        return;
      }
      const to = element.getBoundingClientRect();
      const x = from.left - to.left;
      const y = from.top - to.top;
      if (x || y) element.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], options);
    });
  }, [visible]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { filter, visible, changeFilter, cardRef };
};
