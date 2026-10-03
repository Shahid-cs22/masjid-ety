import React from 'react';

export default function Card({
  children,
  className = '',
  hoverEffect = true,
  variant = 'default',
  ...props
}) {
  const variants = {
    default: 'bg-white border border-masjid-cream-dark/60',
    cream: 'bg-masjid-cream-card border border-masjid-cream-dark/80',
    dark: 'bg-masjid-green text-white border border-masjid-green-light',
    goldBorder: 'bg-white border-2 border-masjid-gold/40 shadow-soft'
  };

  const hoverClass = hoverEffect
    ? 'transition-all duration-300 hover:shadow-elevated hover:-translate-y-1'
    : 'shadow-soft';

  return (
    <div
      className={`min-w-0 max-w-full rounded-2xl overflow-hidden ${variants[variant] || variants.default} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
