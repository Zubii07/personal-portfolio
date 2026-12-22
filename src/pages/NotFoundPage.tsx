import { Button } from '../components/shared/Button';
import { usePageTitle } from '../hooks/usePageTitle';

export const NotFoundPage = () => {
  usePageTitle('Page not found');

  return (
    <div className="wrap py-24 md:py-40">
      <h1 className="font-display text-[42px] font-bold leading-none tracking-[-.045em] md:text-[80px]">Page not found</h1>
      <p className="mb-8 mt-5 max-w-[520px] text-lg text-muted">
        This address does not match a page here. The projects page lists all of my work.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button to="/projects" icon="arrow">
          View projects
        </Button>
        <Button to="/" variant="secondary">
          Go home
        </Button>
      </div>
    </div>
  );
};
