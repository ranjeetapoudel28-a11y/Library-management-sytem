import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { GENRES } from '../data/mockData';
import { PageTransition } from '../components/PageTransition';
import { BookCard } from '../components/BookCard';
import { EmptyState, BookGridSkeleton } from '../components/StateViews';

const ITEMS_PER_PAGE = 8;

export function Books() {
  const { books } = useLibrary();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [genre, setGenre] = useState(searchParams.get('genre') || 'All');
  const [sortBy, setSortBy] = useState('title-asc');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 260);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const urlGenre = searchParams.get('genre');
    const urlQ = searchParams.get('q');
    if (urlGenre && GENRES.includes(urlGenre)) setGenre(urlGenre);
    if (urlQ !== null) setSearch(urlQ);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = books.filter((b) => {
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q);
      const matchesGenre = genre === 'All' || b.genre === genre;
      const matchesAvail = !onlyAvailable || b.availableCopies > 0;
      return matchesQuery && matchesGenre && matchesAvail;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'available-desc') return b.availableCopies - a.availableCopies;
      return 0;
    });

    return list;
  }, [books, search, genre, sortBy, onlyAvailable]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    setSearch('');
    setGenre('All');
    setOnlyAvailable(false);
    setSortBy('title-asc');
    setPage(1);
    setSearchParams({});
  };

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="bg-[#12281D] text-[#F6F1E7] py-12 border-b border-[#C89B4B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1.5">
            Evergreen Collection
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold">
            Reading Room Catalog
          </h1>
          <p className="text-sm sm:text-base text-[#F6F1E7]/80 mt-2 max-w-2xl">
            Filter by subject wing, search by author or title, and inspect live shelf availability.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Controls */}
        <div className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-4 sm:p-5 mb-8 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#26231E] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search title, author, or subject..."
                aria-label="Filter catalog by keyword"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E] focus:outline-none focus:ring-2 focus:ring-[#C89B4B]"
              />
            </div>

            {/* Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#26231E]" aria-hidden="true" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort books"
                  className="px-3 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E] focus:outline-none focus:ring-2 focus:ring-[#C89B4B]"
                >
                  <option value="title-asc">Title (A–Z)</option>
                  <option value="year-desc">Newest Editions</option>
                  <option value="available-desc">Most Available</option>
                </select>
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-[#26231E] cursor-pointer select-none px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => {
                    setOnlyAvailable(e.target.checked);
                    setPage(1);
                  }}
                  className="accent-[#1B3B2B] w-4 h-4"
                />
                <span>Available Now</span>
              </label>
            </div>
          </div>

          {/* Genre Pills */}
          <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Filter by genre">
            {GENRES.map((g) => {
              const active = genre === g;
              return (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setGenre(g);
                    setPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#12281D] text-[#F6F1E7]'
                      : 'bg-[#F6F1E7] text-[#26231E] border border-[#1B3B2B]/15 hover:border-[#C89B4B]'
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between mb-6 text-sm text-[#26231E]">
          <p>
            Showing <span className="font-semibold text-[#26231E]">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'volume' : 'volumes'}
            {genre !== 'All' && (
              <>
                {' '}
                in <span className="font-semibold text-[#26231E]">{genre}</span>
              </>
            )}
          </p>
        </div>

        {/* Grid / Loading / Empty */}
        {loading ? (
          <BookGridSkeleton count={8} />
        ) : paginated.length === 0 ? (
          <EmptyState
            title="No matching volumes found"
            message="We could not locate a book matching your current search or shelf filter."
            actionLabel="Reset All Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginated.map((book, idx) => (
              <BookCard key={book.id} book={book} index={idx} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <nav
            aria-label="Catalog pagination"
            className="mt-12 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-2 rounded-lg border border-[#1B3B2B]/20 text-[#26231E] disabled:opacity-40 hover:bg-[#12281D]/5 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  aria-current={p === currentPage ? 'page' : undefined}
                  className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    p === currentPage
                      ? 'bg-[#12281D] text-[#F6F1E7]'
                      : 'text-[#26231E] hover:bg-[#12281D]/10'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-2 rounded-lg border border-[#1B3B2B]/20 text-[#26231E] disabled:opacity-40 hover:bg-[#12281D]/5 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </section>
    </PageTransition>
  );
}
