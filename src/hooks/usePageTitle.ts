import { useEffect } from 'react';
import { profile } from '../data/contact';

export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.name}` : `${profile.name} | AI/ML Engineer`;
  }, [title]);
};
