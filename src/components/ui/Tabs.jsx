import React from 'react';
import { cn } from '../../lib/cn';

/**
 * Accessible horizontal tab bar styled to AURA hairline geometry.
 */
export function Tabs({ items, value, onChange, ariaLabel, className = '' }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center border border-[var(--line)] bg-[var(--panel)] p-1 rounded-[var(--radius-sharp)]',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.value)}
            className={cn(
              'px-3 sm:px-4 py-1.5 font-display text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase rounded-[var(--radius-sharp)] transition-colors duration-200 cursor-pointer whitespace-nowrap',
              isActive
                ? 'bg-[var(--aura)] text-[var(--ink)]'
                : 'text-[var(--steel)] hover:text-[var(--chrome)]',
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
