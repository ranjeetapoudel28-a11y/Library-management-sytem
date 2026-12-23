import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  MapPin,
  Bookmark,
  CheckCircle2,
  Clock,
  Hash,
  FileText,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { PageTransition } from '../components/PageTransition';
import { BookCover } from '../components/BookCover';
import { BookCard } from '../components/BookCard';
import { Button } from '../components/Button';
import { EmptyState } from '../components/StateViews';

export function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, borrowBook, reserveBook, user, borrows, reservations } = useLibrary();

  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-20">
          <EmptyState
            title="Volume Not Found"
            message="This shelf record may have been archived or moved to another wing."
            actionLabel="Return to Catalog"
            actionTo="/books"
          />
        </div>
      </PageTransition>
    );
  }

  const isAvailable = book.availableCopies > 0;
  const alreadyBorrowed =
    user &&
    borrows.some((br) => br.bookId === book.id && br.studentId === user.id && br.status !== 'Returned');
  const alreadyReserved =
    user && reservations.some((r) => r.bookId === book.id && r.studentId === user.id);

  const relatedBooks = books
    .filter((b) => b.id !== book.id && (b.genre === book.genre || b.author === book.author))
    .slice(0, 4);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Link
          to="/books"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#26231E] hover:text-[#26231E] mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Catalog</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Large Cover */}
          <div className="lg:col-span-4 flex justify-center">
            <BookCover book={book} size="lg" className="shadow-2xl" />
          </div>

          {/* Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#12281D]/10 text-[#26231E] text-xs font-semibold uppercase tracking-wider">
                {book.genre}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                  isAvailable
                    ? 'bg-[#12281D] text-[#F6F1E7]'
                    : 'bg-[#C89B4B]/30 text-[#26231E]'
                }`}
              >
                {isAvailable ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C89B4B]" />
                    {book.availableCopies} of {book.totalCopies} Copies Available
                  </>
                ) : (
                  <>
                    <Clock className="w-3.5 h-3.5" />
                    All {book.totalCopies} Copies Checked Out
                  </>
                )}
              </span>
            </div>

            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#26231E] leading-tight">
                {book.title}
              </h1>
              <p className="text-lg text-[#26231E] mt-2">
                by <span className="font-semibold text-[#26231E]">{book.author}</span>
              </p>
            </div>

            <p className="text-base text-[#26231E] leading-relaxed max-w-2xl">
              {book.description}
            </p>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#1B3B2B]/12">
              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-[#26231E]">
                  <Calendar className="w-3.5 h-3.5 text-[#C89B4B]" />
                  Published
                </span>
                <p className="font-semibold text-sm text-[#26231E]">{book.year}</p>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-[#26231E]">
                  <FileText className="w-3.5 h-3.5 text-[#C89B4B]" />
                  Length
                </span>
                <p className="font-semibold text-sm text-[#26231E]">{book.pages} pages</p>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-[#26231E]">
                  <MapPin className="w-3.5 h-3.5 text-[#C89B4B]" />
                  Shelf Location
                </span>
                <p className="font-semibold text-sm text-[#26231E]">{book.shelf}</p>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-[#26231E]">
                  <Hash className="w-3.5 h-3.5 text-[#C89B4B]" />
                  ISBN
                </span>
                <p className="font-semibold text-sm text-[#26231E]">{book.isbn}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={BookOpen}
                showArrow
                disabled={!isAvailable || alreadyBorrowed}
                onClick={() => {
                  if (!user) {
                    navigate('/login');
                    return;
                  }
                  borrowBook(book.id);
                }}
              >
                {alreadyBorrowed
                  ? 'Currently Borrowed'
                  : isAvailable
                  ? 'Borrow Volume (18 Days)'
                  : 'Unavailable for Immediate Loan'}
              </Button>

              <Button
                variant="forest"
                size="lg"
                icon={Bookmark}
                disabled={alreadyReserved}
                onClick={() => {
                  if (!user) {
                    navigate('/login');
                    return;
                  }
                  reserveBook(book.id);
                }}
              >
                {alreadyReserved ? 'Reserved in Queue' : 'Reserve Copy'}
              </Button>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[#1B3B2B]/12">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1">
                From Nearby Shelves
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#26231E]">
                Related Volumes
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedBooks.map((rel, idx) => (
                <BookCard key={rel.id} book={rel} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  );
}
