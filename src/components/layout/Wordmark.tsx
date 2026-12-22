import { Link } from 'react-router-dom';
import { profile } from '../../data/contact';

export const Wordmark = () => (
  <Link
    to="/"
    aria-label={`${profile.name}, home`}
    className="inline-flex min-h-[44px] items-center font-display text-[19px] font-bold tracking-[-.02em]"
  >
    {profile.shortName}
    <span className="text-accent">.</span>
  </Link>
);
