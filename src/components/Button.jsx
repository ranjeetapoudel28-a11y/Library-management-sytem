import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function Button({
  children,
  to,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  showArrow = false,
  icon: Icon,
  disabled = false,
  className = '',
  ...props
}) {
  const base =
    'group inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#C89B4B]';

  const sizes = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm sm:text-base',
    lg: 'px-6 py-3.5 text-base',
  };

  const variants = {
    primary:
      'bg-[#C89B4B] text-[#26231E] font-semibold shadow-sm hover:bg-[#D4AB60] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0',
    forest:
      'bg-[#12281D] text-[#F6F1E7] shadow-sm hover:bg-[#1B3B2B] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0',
    outline:
      'border border-[#1B3B2B]/30 bg-transparent text-[#26231E] hover:bg-[#12281D]/6 hover:border-[#1B3B2B]/60',
    outlineCream:
      'border border-[#F6F1E7]/45 bg-transparent text-[#F6F1E7] hover:bg-[#F6F1E7]/12 hover:border-[#F6F1E7]/75',
    danger:
      'bg-red-700 text-[#F6F1E7] hover:bg-red-800 shadow-sm hover:-translate-y-0.5',
  };

  const classes = `${base} ${sizes[variant]} ${variants[variant]} ${className}`;

  const content = (
    <>
      {Icon && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  );
}
