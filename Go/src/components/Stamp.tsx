import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface StampProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 1 | 2 | 3 | 4 | 5;
  children: ReactNode;
}

export function Stamp({ variant = 1, className = '', children, ...rest }: StampProps) {
  return (
    <button
      type="button"
      data-variant={variant}
      className={`stamp-btn ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
