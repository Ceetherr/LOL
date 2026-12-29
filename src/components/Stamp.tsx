import type {ReactNode} from 'react';
import type {Locale} from '../data/languages';

interface StampProps {
  children: ReactNode;
  seed?: 1 | 2 | 3 | 4 | 5;
  variant?: 'solid' | 'subtle' | 'muted';
  locale?: Locale;
  className?: string;
}

export function Stamp({
  children,
  seed = 1,
  variant = 'solid',
  locale = 'en',
  className = '',
}: StampProps) {
  const variantClass =
    variant === 'muted'
      ? 'ink-stamp--muted'
      : variant === 'subtle'
        ? 'ink-stamp--subtle'
        : '';

  const localeClass = locale === 'fa' ? 'ink-stamp-fa' : '';

  return (
    <span
      data-seed={seed}
      className={`ink-stamp ${variantClass} ${localeClass} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
