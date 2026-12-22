import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode, type RefCallback } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Position in a group. Each step adds 60ms. */
  index?: number;
  className?: string;
  /** Receives the wrapper element, for callers that animate or measure it. */
  elementRef?: RefCallback<HTMLDivElement>;
}

/** Fades content in once, the first time it scrolls into view. */
export const Reveal = ({ children, index = 0, className = '', elementRef }: RevealProps) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add('is-visible');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const setElement = useCallback(
    (element: HTMLDivElement | null) => {
      ref.current = element;
      elementRef?.(element);
    },
    [elementRef],
  );

  return (
    <div ref={setElement} className={`reveal ${className}`} style={{ '--reveal-delay': `${index * 60}ms` } as CSSProperties}>
      {children}
    </div>
  );
};
