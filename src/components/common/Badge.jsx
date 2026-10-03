import React from 'react';

export default function Badge({
  children,
  variant = 'gold',
  size = 'sm',
  className = ''
}) {
  const variants = {
    gold: 'bg-masjid-gold/15 text-masjid-gold-dark border border-masjid-gold/30',
    green: 'bg-masjid-green/10 text-masjid-green border border-masjid-green/25',
    dark: 'bg-masjid-dark text-white',
    neutral: 'bg-slate-100 text-slate-700 border border-slate-200'
  };

  const sizes = {
    xs: 'text-[10px] px-2 py-0.5',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5'
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${variants[variant] || variants.gold} ${sizes[size] || sizes.sm} ${className}`}
    >
      {children}
    </span>
  );
}
