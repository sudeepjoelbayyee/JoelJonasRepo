interface EyebrowProps {
  children: string;
  dark?: boolean;
  className?: string;
}

export function Eyebrow({ children, dark = false, className = '' }: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] ${dark ? 'text-ink-400' : 'text-ink-400'} ${className}`}
    >
      <span className="inline-block w-6 h-px bg-current opacity-50" />
      {children}
    </span>
  );
}
