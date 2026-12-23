import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const SPINES = [
  { id: 'bk-1', title: 'Old-Growth Forests', author: 'C. Vance', height: 'h-64', width: 'w-11', bg: '#1F4D38', accent: '#C9A44C' },
  { id: 'bk-2', title: 'Spaces of Quiet Light', author: 'H. Lindqvist', height: 'h-72', width: 'w-12', bg: '#2B3E32', accent: '#E5C97B' },
  { id: 'bk-3', title: 'The Conservatory', author: 'E. Ashford', height: 'h-60', width: 'w-10', bg: '#3B2F2F', accent: '#C9A44C' },
  { id: 'bk-4', title: 'Solitude & Attention', author: 'M. Thorne', height: 'h-68', width: 'w-11', bg: '#163829', accent: '#D8BE78' },
  { id: 'bk-6', title: 'Clockwork Herbarium', author: 'J. Mercer', height: 'h-64', width: 'w-12', bg: '#244A37', accent: '#C9A44C' },
  { id: 'bk-7', title: 'Winter Sonnets', author: 'N. Takahashi', height: 'h-56', width: 'w-10', bg: '#34493A', accent: '#E0C070' },
  { id: 'bk-8', title: 'Printed Page', author: 'A. Pendelton', height: 'h-70', width: 'w-11', bg: '#2B3A2E', accent: '#C9A44C' },
];

export function AnimatedBookshelf() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center justify-end pt-6 pb-2 select-none">
      {/* Warm brass reading lamp glow */}
      <div
        className="absolute -top-6 w-64 h-64 rounded-full bg-[#C9A44C]/18 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Spines Row */}
      <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-2.5 px-4">
        {SPINES.map((spine, idx) => (
          <motion.div
            key={spine.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -18, rotate: idx % 2 === 0 ? -3 : 3, transition: { duration: 0.25 } }
            }
            className="origin-bottom"
          >
            <Link
              to={`/books/${spine.id}`}
              title={`${spine.title} — ${spine.author}`}
              className={`group relative flex flex-col items-center justify-between py-4 px-1.5 rounded-t-md shadow-lg border border-white/10 transition-shadow hover:shadow-xl ${spine.height} ${spine.width}`}
              style={{ backgroundColor: spine.bg }}
            >
              {/* Top gold foil band */}
              <span
                className="w-full h-1 rounded-full opacity-80"
                style={{ backgroundColor: spine.accent }}
              />

              {/* Vertical book title */}
              <span
                className="font-serif text-xs sm:text-sm font-semibold tracking-wide text-[#F7F1E1] whitespace-nowrap [writing-mode:vertical-rl] rotate-180 overflow-hidden text-ellipsis max-h-40 group-hover:text-[#C9A44C] transition-colors"
              >
                {spine.title}
              </span>

              {/* Bottom gold ornament */}
              <span
                className="w-3 h-3 rounded-full border opacity-75"
                style={{ borderColor: spine.accent }}
              />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Oak shelf ledge */}
      <div
        className="relative z-20 w-full max-w-md h-4 rounded-md bg-gradient-to-b from-[#9E7B3B] to-[#7A5D28] shadow-md border-t border-[#E5C97B]/40"
        aria-hidden="true"
      />
      <p className="mt-3 text-xs text-[#F7F1E1]/70 tracking-wide">
        Hover or select any spine to open its volume
      </p>
    </div>
  );
}
