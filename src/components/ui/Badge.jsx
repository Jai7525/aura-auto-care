import React from 'react';
import { cn } from '../../lib/cn';

const BADGE_VARIANTS = {
  default: 'border-[var(--line)] bg-[var(--panel-2)] text-[var(--chrome)]',
  accent: 'border-[var(--aura)] bg-[var(--aura)] text-[var(--ink)]',
  outline: 'border-[var(--line)] bg-transparent text-[var(--steel)]',
  subtle:
    'border-[rgba(245,197,24,0.38)] bg-[rgba(245,197,24,0.08)] text-[var(--aura)]',
};

export function Badge({
  children,
  variant = 'default',
  className = '',
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-sharp)] border px-2.5 py-0.5 font-display text-[11px] font-semibold tracking-[0.16em] uppercase',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.default,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
