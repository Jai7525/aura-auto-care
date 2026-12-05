import React from 'react';
import { cn } from '../../lib/cn';

export const Label = React.forwardRef(function Label(
  { className = '', ...props },
  ref,
) {
  return (
    <label
      ref={ref}
      className={cn(
        'block font-display text-xs font-semibold tracking-[0.14em] uppercase text-[var(--chrome)]',
        className,
      )}
      {...props}
    />
  );
});

export const Input = React.forwardRef(function Input(
  { className = '', type = 'text', ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        'flex h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel-2)] px-3.5 py-2 text-sm text-[var(--chrome)] placeholder:text-[var(--steel)]/60 transition-colors focus-visible:outline-none focus-visible:border-[var(--aura)] disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-500/80',
        className,
      )}
      {...props}
    />
  );
});

export const Select = React.forwardRef(function Select(
  { className = '', children, ...props },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--line)] bg-[var(--panel-2)] px-3.5 py-2 text-sm text-[var(--chrome)] transition-colors focus-visible:outline-none focus-visible:border-[var(--aura)] disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-500/80',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
});
