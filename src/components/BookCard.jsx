import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Star } from 'lucide-react';
import { BookCover } from './BookCover';

export function BookCard({ book, index = 0 }) {
  const isAvailable = book.availableCopies > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -6 }}
      className="group bg-[#FBF8F2] border border-[#1B3B2B]/14 rounded-xl p-4 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      <Link to={`/books/${book.id}`} className="block mb-4 focus-visible:outline-none">
        <div className="transition-transform duration-300 group-hover:scale-[1.02]">
          <BookCover book={book} size="md" />
        </div>
      </Link>

      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#26231E]/75 truncate">
          {book.genre}
        </span>
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
            isAvailable
              ? 'bg-[#12281D]/10 text-[#26231E]'
              : 'bg-[#C89B4B]/25 text-[#26231E]'
          }`}
        >
          {isAvailable ? (
            <>
              <CheckCircle2 className="w-3 h-3 text-[#C89B4B]" aria-hidden="true" />
              {book.availableCopies} Available
            </>
          ) : (
            <>
              <Clock className="w-3 h-3" aria-hidden="true" />
              Waitlist
            </>
          )}
        </span>
      </div>

      <Link to={`/books/${book.id}`} className="group-hover:text-[#26231E] transition-colors">
        <h3 className="font-serif text-xl font-semibold text-[#26231E] leading-tight line-clamp-2 mb-1">
          {book.title}
        </h3>
      </Link>
      <p className="text-sm text-[#26231E]/80 mb-4">{book.author}</p>

      <div className="mt-auto pt-3 border-t border-[#1B3B2B]/12 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#26231E]/80">
          <Star className="w-3.5 h-3.5 fill-[#C89B4B] text-[#C89B4B]" aria-hidden="true" />
          {book.rating || '4.8'} · {book.year}
        </span>
        <Link
          to={`/books/${book.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#26231E] hover:text-[#26231E]"
        >
          <span>Details</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
