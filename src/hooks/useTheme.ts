import { useCallback, useState } from 'react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const SWITCH_MS = 220;

const currentTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

/** Dark is the default. index.html applies the saved choice before first paint. */
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(currentTheme);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';

    root.classList.add('theme-switching');
    root.classList.toggle('dark', next === 'dark');
    window.setTimeout(() => root.classList.remove('theme-switching'), SWITCH_MS);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
    setTheme(next);
  }, []);

  return { theme, toggleTheme };
};
