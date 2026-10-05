import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

export function ButtonLink({ to, children, variant = 'primary', className = '' }: ButtonLinkProps) {
  const base = 'inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-500 ease-smooth';
  const variants = {
    primary: 'bg-ink-900 text-cream-50 hover:bg-ink-800',
    secondary: 'bg-cream-100 text-ink-900 border border-ink-200 hover:bg-cream-50',
    outline: 'border border-ink-300 text-ink-900 hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50',
  };

  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

interface ButtonAnchorProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

export function ButtonAnchor({ href, children, variant = 'primary', className = '' }: ButtonAnchorProps) {
  const base = 'inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-500 ease-smooth';
  const variants = {
    primary: 'bg-ink-900 text-cream-50 hover:bg-ink-800',
    secondary: 'bg-cream-100 text-ink-900 border border-ink-200 hover:bg-cream-50',
    outline: 'border border-ink-300 text-ink-900 hover:border-ink-900 hover:bg-ink-900 hover:text-cream-50',
  };

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}
