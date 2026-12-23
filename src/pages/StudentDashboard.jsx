import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Bookmark,
  Clock,
  DollarSign,
  History,
  User,
  RotateCcw,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { PageTransition } from '../components/PageTransition';
import { BookCover } from '../components/BookCover';
import { Button } from '../components/Button';
import { EmptyState } from '../components/StateViews';
import { AnimatedCounter } from '../components/AnimatedCounter';

export function StudentDashboard() {
  const {
    user,
    books,
    borrows,
    reservations,
    readingHistory,
    renewBorrow,
    returnBook,
    cancelReservation,
    payFine,
  } = useLibrary();

  if (!user) {
    return (
      <PageTransition>
        <div className="max-w-xl mx-auto px-4 py-20">
          <EmptyState
            icon={User}
            title="Sign in to view your reading room"
            message="Access your borrowed volumes, reservation queue, and reading history."
            actionLabel="Sign In"
            actionTo="/login"
          />
        </div>
      </PageTransition>
    );
  }

  const myBorrows = borrows.filter((b) => b.studentId === user.id);
  const myReservations = reservations.filter((r) => r.studentId === user.id);
  const totalFines = myBorrows.reduce((sum, b) => sum + (b.fine || 0), 0);

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#12281D] text-[#F6F1E7] py-12 border-b border-[#C89B4B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1">
              Student Reading Portal
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold">
              Welcome back, {user.name}
            </h1>
            <p className="text-sm text-[#F6F1E7]/80 mt-1">
              Card ID: {user.id} · {user.department || 'General Studies'}
            </p>
          </div>
          <Button to="/books" variant="primary" showArrow>
            Browse Catalog
          </Button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active Loans', value: myBorrows.length, icon: BookOpen },
            { label: 'Reservations', value: myReservations.length, icon: Bookmark },
            { label: 'Books Completed', value: readingHistory.length, icon: History },
            { label: 'Balance Due', value: totalFines, prefix: '$', icon: DollarSign },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#12281D]/10 text-[#26231E] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#26231E]">
                    {stat.prefix === '$' ? (
                      `$${stat.value.toFixed(2)}`
                    ) : (
                      <AnimatedCounter value={stat.value} />
                    )}
                  </p>
                  <p className="text-xs text-[#26231E] uppercase tracking-wider">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Borrowed Books with Animated Due-Date Progress Bars */}
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif text-2xl font-semibold text-[#26231E] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#C89B4B]" />
                  Currently Borrowed
                </h2>
                <span className="text-xs text-[#26231E]">{myBorrows.length} of 6 max</span>
              </div>

              {myBorrows.length === 0 ? (
                <EmptyState
                  title="No active loans"
                  message="Your reading desk is clear. Explore the catalog to borrow your next book."
                  actionLabel="Find a Book"
                  actionTo="/books"
                />
              ) : (
                <div className="space-y-4">
                  {myBorrows.map((borrow) => {
                    const book = books.find((b) => b.id === borrow.bookId);
                    if (!book) return null;
                    const pct = Math.min(100, Math.round((borrow.daysElapsed / borrow.totalDays) * 100));
                    const isOverdue = borrow.status === 'Overdue' || pct >= 100;

                    return (
                      <div
                        key={borrow.id}
                        className="p-4 rounded-xl bg-[#F6F1E7] border border-[#1B3B2B]/12 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                      >
                        <Link to={`/books/${book.id}`} className="shrink-0">
                          <BookCover book={book} size="sm" />
                        </Link>

                        <div className="flex-1 min-w-0 w-full space-y-2">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <Link
                                to={`/books/${book.id}`}
                                className="font-serif text-xl font-semibold text-[#26231E] hover:underline"
                              >
                                {book.title}
                              </Link>
                              <p className="text-xs text-[#26231E]">{book.author}</p>
                            </div>
                            <span
                              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                isOverdue
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-[#12281D]/10 text-[#26231E]'
                              }`}
                            >
                              Due {borrow.dueDate}
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div>
                            <div className="flex justify-between text-[11px] text-[#26231E] mb-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {borrow.daysElapsed} of {borrow.totalDays} days elapsed
                              </span>
                              <span>{pct}%</span>
                            </div>
                            <div className="h-2 rounded-full bg-[#12281D]/12 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.7, ease: 'easeOut' }}
                                className={`h-full rounded-full ${
                                  isOverdue ? 'bg-red-600' : 'bg-[#12281D]'
                                }`}
                              />
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => renewBorrow(borrow.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#FBF8F2] border border-[#1B3B2B]/20 text-[#26231E] hover:border-[#C89B4B] cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              Renew (+7d)
                            </button>
                            <button
                              type="button"
                              onClick={() => returnBook(borrow.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#12281D] text-[#F6F1E7] hover:bg-[#1B3B2B] cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#C89B4B]" />
                              Return Volume
                            </button>
                            {borrow.fine > 0 && (
                              <button
                                type="button"
                                onClick={() => payFine(borrow.id)}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#C89B4B] text-[#26231E] cursor-pointer"
                              >
                                Pay Fine (${borrow.fine.toFixed(2)})
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Reservations */}
            <section className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#26231E] flex items-center gap-2 mb-4">
                <Bookmark className="w-5 h-5 text-[#C89B4B]" />
                Active Reservations
              </h2>

              {myReservations.length === 0 ? (
                <p className="text-sm text-[#26231E]">No pending reservations.</p>
              ) : (
                <div className="divide-y divide-[#1B3B2B]/10">
                  {myReservations.map((res) => {
                    const book = books.find((b) => b.id === res.bookId);
                    if (!book) return null;
                    return (
                      <div
                        key={res.id}
                        className="py-3.5 flex items-center justify-between gap-4"
                      >
                        <div>
                          <Link
                            to={`/books/${book.id}`}
                            className="font-serif text-lg font-semibold text-[#26231E] hover:underline"
                          >
                            {book.title}
                          </Link>
                          <p className="text-xs text-[#26231E]">
                            Queue position #{res.queuePosition} · Reserved {res.reservedDate}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => cancelReservation(res.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800 cursor-pointer"
                        >
                          <XCircle className="w-4 h-4" />
                          Cancel
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Profile, Fines & Reading History */}
          <div className="lg:col-span-4 space-y-6">
            {/* Profile Card */}
            <section className="bg-[#12281D] text-[#F6F1E7] rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#C89B4B] text-[#26231E] font-serif text-xl font-bold flex items-center justify-center">
                  {user.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold">{user.name}</h2>
                  <p className="text-xs text-[#C89B4B] uppercase tracking-wider">{user.id}</p>
                </div>
              </div>
              <div className="text-xs text-[#F6F1E7]/80 space-y-1.5 pt-2 border-t border-[#F6F1E7]/15">
                <p>Email: {user.email}</p>
                <p>Department: {user.department || 'General Studies'}</p>
                <p>Standing: Good Standing · 6 Book Limit</p>
              </div>
            </section>

            {/* Fines Notice */}
            <section className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6">
              <h3 className="font-serif text-xl font-semibold text-[#26231E] mb-2">
                Fines &amp; Notices
              </h3>
              {totalFines === 0 ? (
                <p className="text-sm text-[#26231E]">
                  All clear! You have \$0.00 in overdue fees.
                </p>
              ) : (
                <p className="text-sm text-red-700 font-medium">
                  Outstanding balance: \${totalFines.toFixed(2)}. Please settle from your borrowed list above.
                </p>
              )}
            </section>

            {/* Reading History */}
            <section className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6">
              <h3 className="font-serif text-xl font-semibold text-[#26231E] flex items-center gap-2 mb-4">
                <History className="w-4 h-4 text-[#C89B4B]" />
                Reading History
              </h3>
              <ul className="space-y-3">
                {readingHistory.map((item) => {
                  const book = books.find((b) => b.id === item.bookId);
                  if (!book) return null;
                  return (
                    <li
                      key={item.id}
                      className="pb-3 border-b border-[#1B3B2B]/10 last:border-0 last:pb-0"
                    >
                      <Link
                        to={`/books/${book.id}`}
                        className="font-serif text-base font-semibold text-[#26231E] hover:underline block"
                      >
                        {book.title}
                      </Link>
                      <p className="text-xs text-[#26231E]">
                        Returned {item.completedDate} · {book.author}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
