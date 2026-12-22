import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'default' | 'compact' | 'small';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  leadIcon?: IconName;
  /** Internal route or on-page link, for example `/projects` or `/#contact`. */
  to?: string;
  /** External link or file. */
  href?: string;
  download?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const base =
  'inline-flex items-center justify-center whitespace-nowrap rounded-control border font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-[.98] disabled:cursor-progress disabled:opacity-75';

const variants: Record<Variant, string> = {
  primary: 'border-accent-fill bg-accent-fill text-white hover:border-accent-hover hover:bg-accent-hover',
  secondary: 'border-line-strong text-ink hover:border-accent',
  ghost: 'border-transparent text-muted hover:text-ink',
};

const sizes: Record<Size, { box: string; padding: string; ghostPadding: string; icon: number }> = {
  default: { box: 'min-h-[48px] gap-2.5 text-[15px]', padding: 'px-[22px]', ghostPadding: 'px-2.5', icon: 18 },
  compact: { box: 'min-h-[46px] gap-[9px] text-[15px]', padding: 'px-5', ghostPadding: 'px-2', icon: 17 },
  small: { box: 'min-h-[44px] gap-2 text-sm', padding: 'px-4', ghostPadding: 'px-2', icon: 16 },
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'default',
  icon,
  leadIcon,
  to,
  href,
  download,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}: ButtonProps) => {
  const { box, padding, ghostPadding, icon: iconSize } = sizes[size];
  const classes = `${base} ${box} ${variant === 'ghost' ? ghostPadding : padding} ${variants[variant]} ${className}`;
  const content = (
    <>
      {leadIcon && <Icon name={leadIcon} size={iconSize} />}
      <span>{children}</span>
      {icon && <Icon name={icon} size={iconSize} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        download={download}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
};
