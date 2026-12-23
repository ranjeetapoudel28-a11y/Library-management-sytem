import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Sprout,
  Compass,
  Landmark,
  Feather,
  Palette,
  FlaskConical,
  ScrollText,
  Sparkles,
  Award,
  Armchair,
  Clock,
  ShieldCheck,
  Star,
  Quote,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { READER_TESTIMONIALS } from '../data/mockData';
import { PageTransition } from '../components/PageTransition';
import { BookCover } from '../components/BookCover';
import { BookCard } from '../components/BookCard';
import { ThreeBookshelf } from '../components/ThreeBookshelf';
import { Button } from '../components/Button';
import { fadeUpItem } from '../utils/motion';

const CATEGORIES = [
  { name: 'Literature', icon: BookOpen, count: '14,200 vols' },
  { name: 'Botany & Nature', icon: Sprout, count: '6,840 vols' },
  { name: 'Architecture', icon: Landmark, count: '4,120 vols' },
  { name: 'Philosophy', icon: Compass, count: '5,300 vols' },
  { name: 'History', icon: ScrollText, count: '7,950 vols' },
  { name: 'Science', icon: FlaskConical, count: '4,610 vols' },
  { name: 'Poetry', icon: Feather, count: '2,480 vols' },
  { name: 'Art & Design', icon: Palette, count: '2,700 vols' },
];

const BENEFITS = [
  {
    icon: BookOpen,
    title: 'Curated Volumes',
    desc: '48,000+ hand-selected editions & rare folios.',
  },
  {
    icon: Armchair,
    title: 'Cozy Reading Rooms',
    desc: 'Leather armchairs & warm brass lamp alcoves.',
  },
  {
    icon: Clock,
    title: '18-Day Borrowing',
    desc: 'Effortless online reservations & renewals.',
  },
  {
    icon: ShieldCheck,
    title: 'Archival Quality',
    desc: 'Preserved bindings & quiet study sanctuaries.',
  },
];

export function Home() {
  const { books, borrowBook } = useLibrary();
  const shouldReduceMotion = useReducedMotion();

  const bestsellers = books.filter((b) => b.bestseller).slice(0, 4);
  const newArrivals = books.filter((b) => b.newArrival).slice(0, 4);
  const bookOfTheDay = books.find((b) => b.bookOfTheDay) || books[0];

  return (
    <PageTransition>
      {/* 1. LUXURIOUS HERO SECTION */}
      <section className="relative bg-[#1B3B2B] text-[#F6F1E7] overflow-hidden min-h-[560px] sm:min-h-[600px] lg:min-h-[660px] flex flex-col justify-between">
        {/* Background Library Interior with gentle ambient breathing */}
        <motion.img
          src="/images/hero-library.jpg"
          alt="Warm vintage Evergreen Library interior with mahogany bookshelves, leather reading chairs, and golden reading lamps"
          animate={shouldReduceMotion ? undefined : { scale: [1.01, 1.05, 1.01] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover object-[68%_center] sm:object-[65%_center]"
        />

        {/* Layered Espresso & Chocolate Gradient Overlays for Readability & Warmth */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1B3B2B]/95 via-[#1B3B2B]/78 to-[#12281D]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1B3B2B]/90 via-transparent to-[#12281D]/35"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#C89B4B]/12 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-18 lg:pt-28 lg:pb-20 relative z-10 w-full my-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl space-y-6">
              {/* Refined Welcome Badge */}
              <motion.div
                variants={fadeUpItem}
                initial="hidden"
                animate="visible"
                custom={0}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1B3B2B]/75 backdrop-blur-sm border border-[#C89B4B]/45 text-[#F6F1E7] text-xs font-medium uppercase tracking-[0.2em] shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C89B4B]" aria-hidden="true" />
                <span>Welcome to Evergreen Library · Est. 1928</span>
              </motion.div>

              {/* Large Playfair Display Heading */}
              <motion.h1
                variants={fadeUpItem}
                initial="hidden"
                animate="visible"
                custom={0.08}
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-[#F6F1E7] drop-shadow-sm"
              >
                Your Next Chapter{' '}
                <span className="italic font-medium text-[#C89B4B]">Starts Here</span>
              </motion.h1>

              <motion.div
                variants={fadeUpItem}
                initial="hidden"
                animate="visible"
                custom={0.14}
                className="w-16 h-[1.5px] bg-[#C89B4B]/80"
                aria-hidden="true"
              />

              <motion.p
                variants={fadeUpItem}
                initial="hidden"
                animate="visible"
                custom={0.18}
                className="text-base sm:text-lg text-[#F6F1E7]/88 leading-relaxed max-w-xl"
              >
                Step into a timeless sanctuary of floor-to-ceiling mahogany shelves, warm brass lamp light, and curated editions spanning literature, natural history, and architecture.
              </motion.p>

              {/* Primary & Secondary Buttons */}
              <motion.div
                variants={fadeUpItem}
                initial="hidden"
                animate="visible"
                custom={0.26}
                className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2"
              >
                <Button
                  to="/books"
                  variant="primary"
                  size="lg"
                  showArrow
                  className="shadow-lg shadow-[#12281D]/40"
                >
                  Explore Collections
                </Button>
                <a
                  href="#categories"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1B3B2B]/65 backdrop-blur-sm border border-[#C89B4B]/65 text-[#F6F1E7] hover:bg-[#C89B4B] hover:text-[#26231E] hover:border-[#C89B4B] font-semibold text-base transition-all duration-200 shadow-md"
                >
                  <BookOpen className="w-4 h-4 text-[#C89B4B] group-hover:text-[#26231E]" aria-hidden="true" />
                  <span>Browse Categories</span>
                </a>
              </motion.div>
            </div>

            {/* Subtle Atmospheric Reading Room Pill on Desktop */}
            <motion.div
              variants={fadeUpItem}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="hidden lg:flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1B3B2B]/75 backdrop-blur-md border border-[#C89B4B]/35 text-[#F6F1E7] shadow-xl shrink-0"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#C89B4B] animate-pulse" aria-hidden="true" />
              <div className="text-xs">
                <p className="font-semibold uppercase tracking-[0.16em] text-[#C89B4B]">
                  Reading Room Open
                </p>
                <p className="text-[#F6F1E7]/80 mt-0.5">Today · 8:00 AM – 9:30 PM</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 2. CLEAN BENEFITS STRIP AT BOTTOM OF HERO */}
        <div className="relative z-10 bg-[#12281D]/92 backdrop-blur-md border-t border-[#C89B4B]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#C89B4B]/20">
              {BENEFITS.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.title}
                    className={`flex items-center gap-3.5 ${
                      idx > 0 ? 'lg:pl-6' : ''
                    } ${idx < BENEFITS.length - 1 ? 'lg:pr-6' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#1B3B2B]/65 border border-[#C89B4B]/40 text-[#C89B4B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-serif text-base font-semibold text-[#F6F1E7] leading-snug">
                        {b.title}
                      </h2>
                      <p className="text-xs text-[#F6F1E7]/75 mt-0.5 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. BROWSE BY CATEGORY */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B] mb-1.5">
            Curated Wings
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26231E] mb-3">
            Browse by Category
          </h2>
          <p className="text-sm sm:text-base text-[#26231E]/80">
            Select a subject wing to explore our curated shelves and rare monographs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to={`/books?genre=${encodeURIComponent(cat.name)}`}
                  className="group block bg-[#FBF8F2] border border-[#1B3B2B]/14 rounded-xl p-5 hover:border-[#C89B4B] hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#12281D]/10 text-[#26231E] flex items-center justify-center mb-3 group-hover:bg-[#12281D] group-hover:text-[#C89B4B] transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#26231E]">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#26231E]/70 mt-0.5">{cat.count}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. BESTSELLING BOOKS (HORIZONTAL CARDS) */}
      <section
        id="bestsellers"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-t border-[#1B3B2B]/12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B] mb-1.5 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              Reader Favorites
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26231E]">
              Bestselling &amp; Most Borrowed
            </h2>
          </div>
          <Button to="/books" variant="outline" size="sm" showArrow>
            View All Books
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bestsellers.map((book, idx) => {
            const isAvailable = book.availableCopies > 0;
            return (
              <motion.article
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group bg-[#FBF8F2] border border-[#1B3B2B]/14 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-xl transition-all flex gap-4 sm:gap-5 items-center"
              >
                <Link
                  to={`/books/${book.id}`}
                  className="w-24 sm:w-28 shrink-0 transition-transform duration-300 group-hover:scale-[1.04] group-hover:-rotate-1"
                >
                  <BookCover book={book} size="md" className="shadow-md" />
                </Link>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C89B4B]">
                      {book.genre}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#26231E]">
                      <Star className="w-3.5 h-3.5 fill-[#C89B4B] text-[#C89B4B]" />
                      {book.rating}
                    </span>
                  </div>

                  <Link to={`/books/${book.id}`}>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#26231E] leading-snug line-clamp-2 group-hover:text-[#26231E]">
                      {book.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-[#26231E]/80">{book.author}</p>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                        isAvailable
                          ? 'bg-[#12281D]/10 text-[#26231E]'
                          : 'bg-[#C89B4B]/25 text-[#26231E]'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#C89B4B]" />
                      {isAvailable ? `${book.availableCopies} Available` : 'Waitlist Only'}
                    </span>

                    <Link
                      to={`/books/${book.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#26231E] hover:text-[#26231E]"
                    >
                      <span>View Volume</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 5. BOOK OF THE DAY FEATURED SECTION */}
      {bookOfTheDay && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="bg-[#1B3B2B] text-[#F6F1E7] rounded-2xl p-8 sm:p-12 border border-[#C89B4B]/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -8, rotate: -1.5 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-4 flex justify-center"
            >
              <BookCover book={bookOfTheDay} size="lg" className="shadow-2xl" />
            </motion.div>

            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B4B]/20 border border-[#C89B4B]/45 text-[#C89B4B] text-xs font-semibold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" />
                Book of the Day
              </span>

              <div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
                  {bookOfTheDay.title}
                </h2>
                <p className="text-base text-[#C89B4B] mt-2 font-medium">
                  by {bookOfTheDay.author} · {bookOfTheDay.genre}
                </p>
              </div>

              <p className="text-base text-[#F6F1E7]/85 leading-relaxed max-w-2xl">
                {bookOfTheDay.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button to={`/books/${bookOfTheDay.id}`} variant="primary" size="lg" showArrow>
                  View Book Details
                </Button>
                <Button
                  variant="outlineCream"
                  size="lg"
                  disabled={bookOfTheDay.availableCopies <= 0}
                  onClick={() => borrowBook(bookOfTheDay.id)}
                >
                  {bookOfTheDay.availableCopies > 0 ? 'Borrow This Edition' : 'Join Waitlist'}
                </Button>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* 6. INTERACTIVE 3D WOODEN BOOKSHELF */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B] mb-1.5">
              Interactive 3D Shelf
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26231E]">
              Browse the Mahogany Shelf
            </h2>
          </div>
          <p className="text-sm text-[#26231E]/80 max-w-md">
            Drag to turn the shelf, click any spine to slide it forward, and issue or return volumes directly.
          </p>
        </div>

        <ThreeBookshelf />
      </section>

      {/* 7. RECENTLY ADDED BOOKS */}
      <section
        id="new-arrivals"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-t border-[#1B3B2B]/12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B] mb-1.5">
              Fresh on the Shelves
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26231E]">
              Recently Added Books
            </h2>
          </div>
          <Button to="/books" variant="outline" size="sm" showArrow>
            Explore New Arrivals
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((book, idx) => (
            <BookCard key={book.id} book={book} index={idx} />
          ))}
        </div>
      </section>

      {/* 8. READER REVIEWS & TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-t border-[#1B3B2B]/12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B] mb-1.5">
            Voices from the Reading Room
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26231E]">
            Reader Reviews &amp; Reflections
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {READER_TESTIMONIALS.map((rev, idx) => (
            <motion.blockquote
              key={rev.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-[#FBF8F2] border border-[#1B3B2B]/14 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-6 h-6 text-[#C89B4B]" aria-hidden="true" />
                  <div className="flex gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#C89B4B] text-[#C89B4B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#26231E]/90 leading-relaxed italic">
                  “{rev.quote}”
                </p>
              </div>
              <footer className="pt-4 mt-5 border-t border-[#1B3B2B]/10">
                <p className="font-serif text-base font-semibold text-[#26231E]">{rev.name}</p>
                <p className="text-xs text-[#26231E]/75">{rev.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
