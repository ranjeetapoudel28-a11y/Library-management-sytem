import React from 'react';
import { BookOpen } from 'lucide-react';

export function BookCover({ book, size = 'md', className = '' }) {
  const theme = book.coverTheme || {
    bg: '#1B3B2B',
    accent: '#C89B4B',
    text: '#F6F1E7',
  };

  const sizeStyles = {
    sm: 'w-16 h-24 p-2 text-[9px]',
    md: 'w-full aspect-[3/4] p-5',
    lg: 'w-full max-w-[320px] aspect-[3/4] p-7',
  };

  return (
    <div
      className={`relative rounded-r-lg rounded-l-sm overflow-hidden shadow-md flex flex-col justify-between select-none ${sizeStyles[size]} ${className}`}
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {book.coverImage && (
        <>
          <img
            src={book.coverImage}
            alt={`${book.title} cover`}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1B3B2B]/90 via-[#1B3B2B]/45 to-[#12281D]/65"
            aria-hidden="true"
          />
        </>
      )}

      {/* Tactile book spine highlight */}
      <div
        className="absolute inset-y-0 left-0 w-2.5 bg-black/25 border-r border-white/15 z-10"
        aria-hidden="true"
      />

      {/* Subtle decorative border frame */}
      <div
        className="absolute inset-2.5 left-4 rounded-sm border pointer-events-none opacity-45 z-10"
        style={{ borderColor: theme.accent }}
        aria-hidden="true"
      />

      {/* Top genre ornament */}
      <div className="relative z-10 pl-2 flex items-center justify-between">
        <span
          className="uppercase tracking-[0.18em] font-semibold opacity-95 truncate"
          style={{
            color: theme.accent,
            fontSize: size === 'sm' ? '7px' : '10px',
          }}
        >
          {size === 'sm' ? book.year : book.genre}
        </span>
        {size !== 'sm' && (
          <BookOpen className="w-3.5 h-3.5 opacity-75 shrink-0" style={{ color: theme.accent }} />
        )}
      </div>

      {/* Center title & decorative rule */}
      <div className="relative z-10 pl-2 my-auto">
        <div
          className="w-8 h-[1.5px] mb-2.5 opacity-85"
          style={{ backgroundColor: theme.accent }}
        />
        <h4
          className={`font-serif font-semibold leading-snug drop-shadow-xs ${
            size === 'sm'
              ? 'text-[10px] line-clamp-2'
              : size === 'lg'
              ? 'text-2xl sm:text-3xl'
              : 'text-lg sm:text-xl line-clamp-3'
          }`}
        >
          {book.title}
        </h4>
      </div>

      {/* Bottom author */}
      <div className="relative z-10 pl-2">
        <p
          className={`opacity-90 truncate ${
            size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-sm' : 'text-xs'
          }`}
        >
          {book.author}
        </p>
      </div>
    </div>
  );
}
