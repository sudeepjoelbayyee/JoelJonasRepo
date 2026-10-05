import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : '';
  const textColor = dark ? 'text-cream-50' : 'text-ink-900';
  const descColor = dark ? 'text-ink-300' : 'text-ink-500';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className={`inline-block text-xs font-mono uppercase tracking-[0.2em] mb-6 ${dark ? 'text-ink-400' : 'text-ink-400'}`}>
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={1}>
        <h2 className={`text-display-md font-display ${textColor} text-balance`}>
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={2}>
          <p className={`mt-6 text-lg leading-relaxed max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${descColor}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
