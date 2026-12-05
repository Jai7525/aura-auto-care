import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--aura)] text-[var(--ink)] border border-[var(--aura)] hover:bg-[var(--aura-deep)] hover:border-[var(--aura-deep)] font-semibold shadow-[0_0_20px_rgba(245,197,24,0.16)]',
  secondary:
    'bg-[var(--panel-2)] text-[var(--chrome)] border border-[var(--line)] hover:border-[var(--aura)] hover:text-[var(--aura)] font-medium',
  outline:
    'bg-transparent text-[var(--chrome)] border border-[var(--line)] hover:border-[var(--chrome)] hover:bg-white/5 font-medium',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs tracking-[0.12em]',
  md: 'px-6 py-3 text-sm tracking-[0.12em]',
  lg: 'px-7 py-3.5 text-sm sm:text-base tracking-[0.12em]',
};

/**
 * Sharp geometric automotive button supporting native <button> and <a> links.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  className = '',
  type = 'button',
  ...props
}) {
  const displayClass = /(^|\s)hidden(\s|$)/.test(className) ? '' : 'inline-flex';
  const baseClasses =
    `${displayClass} items-center justify-center gap-2.5 font-display uppercase rounded-[var(--radius-sharp)] transition-all duration-200 cursor-pointer select-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--aura)] focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none`;

  const composed = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={composed}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={composed} {...props}>
      {children}
    </button>
  );
}

export default Button;
