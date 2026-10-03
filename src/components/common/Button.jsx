import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] max-w-full text-center';

  const variants = {
    primary: 'bg-masjid-green text-white hover:bg-masjid-green-light focus:ring-masjid-gold shadow-soft hover:shadow-md',
    gold: 'bg-masjid-gold text-white hover:bg-masjid-gold-light focus:ring-masjid-green shadow-soft hover:shadow-gold-glow',
    outline: 'border-2 border-masjid-green text-masjid-green hover:bg-masjid-green hover:text-white focus:ring-masjid-green',
    outlineGold: 'border-2 border-masjid-gold text-masjid-gold-dark hover:bg-masjid-gold hover:text-white focus:ring-masjid-gold',
    secondary: 'bg-masjid-cream-card text-masjid-dark border border-masjid-cream-dark hover:bg-masjid-cream-dark focus:ring-masjid-green',
    ghost: 'text-masjid-green hover:bg-masjid-green/10 focus:ring-masjid-green',
    white: 'bg-white text-masjid-green hover:bg-masjid-cream focus:ring-masjid-gold shadow-soft'
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-6 py-3 gap-2.5'
  };

  const combinedClass = `${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span className="break-words min-w-0">{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClass} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClass} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClass} {...props}>
      {content}
    </button>
  );
}
