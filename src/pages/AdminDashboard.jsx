import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Users,
  AlertTriangle,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  ArrowRightLeft,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { BORROWING_CHART_DATA, GENRES } from '../data/mockData';
import { PageTransition } from '../components/PageTransition';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';

const EMPTY_BOOK_FORM = {
  title: '',
  author: '',
  genre: 'Literature',
  year: 2026,
  isbn: '',
  pages: 280,
  shelf: 'Main Hall · Shelf L1',
  totalCopies: 3,
  availableCopies: 3,
  description: '',
};

export function AdminDashboard() {
  const {
    books,
    students,
    borrows,
    addBook,
    updateBook,
    deleteBook,
    issueBookAdmin,
    returnBook,
  } = useLibrary();

  const [tab, setTab] = useState('catalog');
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [bookForm, setBookForm] = useState(EMPTY_BOOK_FORM);

  const [issueForm, setIssueForm] = useState({
    bookId: books[0]?.id || '',
    studentId: students[0]?.id || '',
  });

  const overdueList = borrows.filter((b) => b.status === 'Overdue');
  const maxChartVal = Math.max(...BORROWING_CHART_DATA.map((d) => d.borrowed));

  const openAddModal = () => {
    setEditingBook(null);
    setBookForm(EMPTY_BOOK_FORM);
    setBookModalOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      genre: book.genre,
      year: book.year,
      isbn: book.isbn,
      pages: book.pages,
      shelf: book.shelf,
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
      description: book.description,
    });
    setBookModalOpen(true);
  };

  const handleSaveBook = (e) => {
    e.preventDefault();
    if (!bookForm.title.trim() || !bookForm.author.trim()) return;
    if (editingBook) {
      updateBook(editingBook.id, {
        ...bookForm,
        year: Number(bookForm.year),
        pages: Number(bookForm.pages),
        totalCopies: Number(bookForm.totalCopies),
        availableCopies: Number(bookForm.availableCopies),
      });
    } else {
      addBook({
        ...bookForm,
        year: Number(bookForm.year),
        pages: Number(bookForm.pages),
        totalCopies: Number(bookForm.totalCopies),
        availableCopies: Number(bookForm.availableCopies),
      });
    }
    setBookModalOpen(false);
  };

  const handleIssueSubmit = (e) => {
    e.preventDefault();
    issueBookAdmin(issueForm);
  };

  return (
    <PageTransition>
      {/* Banner */}
      <section className="bg-[#12281D] text-[#F6F1E7] py-12 border-b border-[#C89B4B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1">
              Librarian Desk
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold">
              Evergreen Admin Dashboard
            </h1>
            <p className="text-sm text-[#F6F1E7]/80 mt-1">
              Manage catalog records, issue &amp; return loans, and monitor overdue volumes.
            </p>
          </div>
          <Button onClick={openAddModal} variant="primary" icon={Plus} showArrow>
            Add New Volume
          </Button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Catalog Titles', value: books.length, icon: BookOpen },
            { label: 'Registered Students', value: students.length, icon: Users },
            { label: 'Active Loans', value: borrows.length, icon: ArrowRightLeft },
            { label: 'Overdue Items', value: overdueList.length, icon: AlertTriangle },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#12281D] text-[#C89B4B] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#26231E]">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-xs text-[#26231E] uppercase tracking-wider">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Borrowing Chart & Quick Issue/Return Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Animated Borrowing Chart */}
          <section className="lg:col-span-7 bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#26231E]">
                  Monthly Circulation Activity
                </h2>
                <p className="text-xs text-[#26231E]">Borrowed vs. returned volumes (last 6 months)</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#12281D]" /> Borrowed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#C89B4B]" /> Returned
                </span>
              </div>
            </div>

            <div className="h-56 flex items-end justify-between gap-3 sm:gap-5 pt-4 border-b border-[#1B3B2B]/15 pb-2">
              {BORROWING_CHART_DATA.map((item, idx) => {
                const bPct = Math.round((item.borrowed / maxChartVal) * 100);
                const rPct = Math.round((item.returned / maxChartVal) * 100);
                return (
                  <div key={item.month} className="flex-1 flex flex-col items-center h-full justify-end gap-2">
                    <div className="w-full flex items-end justify-center gap-1.5 h-44">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${bPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: idx * 0.06 }}
                        title={`${item.month}: ${item.borrowed} borrowed`}
                        className="w-3.5 sm:w-5 rounded-t-md bg-[#12281D]"
                      />
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${rPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: idx * 0.06 + 0.08 }}
                        title={`${item.month}: ${item.returned} returned`}
                        className="w-3.5 sm:w-5 rounded-t-md bg-[#C89B4B]"
                      />
                    </div>
                    <span className="text-xs font-medium text-[#26231E]">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Issue Book Desk */}
          <section className="lg:col-span-5 bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#26231E] mb-1">
              Quick Issue Desk
            </h2>
            <p className="text-xs text-[#26231E] mb-5">
              Check out a volume directly to a student card
            </p>

            <form onSubmit={handleIssueSubmit} className="space-y-4">
              <div>
                <label htmlFor="issue-book" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Select Volume
                </label>
                <select
                  id="issue-book"
                  value={issueForm.bookId}
                  onChange={(e) => setIssueForm({ ...issueForm, bookId: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                >
                  {books.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title} ({b.availableCopies} avail.)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="issue-student" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Select Student
                </label>
                <select
                  id="issue-student"
                  value={issueForm.studentId}
                  onChange={(e) => setIssueForm({ ...issueForm, studentId: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.id})
                    </option>
                  ))}
                </select>
              </div>

              <Button type="submit" variant="forest" size="md" showArrow className="w-full">
                Issue Book (18 Days)
              </Button>
            </form>
          </section>
        </div>

        {/* Management Tabs */}
        <section className="space-y-5">
          <div className="flex flex-wrap gap-2 border-b border-[#1B3B2B]/15 pb-3" role="tablist">
            {[
              { id: 'catalog', label: `Catalog (${books.length})` },
              { id: 'loans', label: `Active Loans (${borrows.length})` },
              { id: 'overdue', label: `Overdue List (${overdueList.length})` },
              { id: 'students', label: `Students (${students.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#12281D] text-[#F6F1E7]'
                    : 'bg-[#FBF8F2] text-[#26231E] border border-[#1B3B2B]/15 hover:border-[#C89B4B]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'catalog' && (
            <DataTable
              data={books}
              columns={[
                {
                  key: 'title',
                  label: 'Title & Author',
                  render: (row) => (
                    <div>
                      <p className="font-serif text-base font-semibold text-[#26231E]">
                        {row.title}
                      </p>
                      <p className="text-xs text-[#26231E]">{row.author}</p>
                    </div>
                  ),
                },
                { key: 'genre', label: 'Genre' },
                { key: 'shelf', label: 'Shelf' },
                {
                  key: 'copies',
                  label: 'Availability',
                  render: (row) => (
                    <span className="font-semibold text-[#26231E]">
                      {row.availableCopies} / {row.totalCopies}
                    </span>
                  ),
                },
                {
                  key: 'actions',
                  label: 'Actions',
                  render: (row) => (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(row)}
                        aria-label={`Edit ${row.title}`}
                        className="p-1.5 rounded-md text-[#26231E] hover:bg-[#12281D]/10 cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteBook(row.id)}
                        aria-label={`Delete ${row.title}`}
                        className="p-1.5 rounded-md text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ),
                },
              ]}
            />
          )}

          {tab === 'loans' && (
            <DataTable
              data={borrows}
              emptyTitle="No active loans"
              columns={[
                {
                  key: 'book',
                  label: 'Volume',
                  render: (row) => {
                    const b = books.find((bk) => bk.id === row.bookId);
                    return <span className="font-serif font-semibold text-[#26231E]">{b?.title || row.bookId}</span>;
                  },
                },
                { key: 'studentName', label: 'Student' },
                { key: 'borrowedDate', label: 'Borrowed' },
                { key: 'dueDate', label: 'Due Date' },
                {
                  key: 'status',
                  label: 'Status',
                  render: (row) => (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        row.status === 'Overdue'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-[#12281D]/10 text-[#26231E]'
                      }`}
                    >
                      {row.status}
                    </span>
                  ),
                },
                {
                  key: 'action',
                  label: 'Return',
                  render: (row) => (
                    <button
                      type="button"
                      onClick={() => returnBook(row.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-[#12281D] text-[#F6F1E7] hover:bg-[#1B3B2B] cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C89B4B]" />
                      Mark Returned
                    </button>
                  ),
                },
              ]}
            />
          )}

          {tab === 'overdue' && (
            <DataTable
              data={overdueList}
              emptyTitle="No overdue books"
              emptyMessage="All circulating volumes are currently within their loan window."
              columns={[
                {
                  key: 'book',
                  label: 'Volume',
                  render: (row) => {
                    const b = books.find((bk) => bk.id === row.bookId);
                    return <span className="font-serif font-semibold text-[#26231E]">{b?.title || row.bookId}</span>;
                  },
                },
                { key: 'studentName', label: 'Student' },
                { key: 'dueDate', label: 'Due Date' },
                {
                  key: 'fine',
                  label: 'Accrued Fine',
                  render: (row) => (
                    <span className="font-semibold text-red-700">
                      ${(row.fine || 0).toFixed(2)}
                    </span>
                  ),
                },
                {
                  key: 'action',
                  label: 'Action',
                  render: (row) => (
                    <button
                      type="button"
                      onClick={() => returnBook(row.id)}
                      className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#C89B4B] text-[#26231E] cursor-pointer"
                    >
                      Process Return
                    </button>
                  ),
                },
              ]}
            />
          )}

          {tab === 'students' && (
            <DataTable
              data={students}
              columns={[
                { key: 'id', label: 'Card ID' },
                { key: 'name', label: 'Name' },
                { key: 'email', label: 'Email' },
                { key: 'department', label: 'Department' },
                {
                  key: 'status',
                  label: 'Status',
                  render: (row) => (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        row.status === 'Active'
                          ? 'bg-[#12281D]/10 text-[#26231E]'
                          : 'bg-[#C89B4B]/30 text-[#26231E]'
                      }`}
                    >
                      {row.status}
                    </span>
                  ),
                },
              ]}
            />
          )}
        </section>
      </div>

      {/* Add / Edit Book Modal */}
      <Modal
        isOpen={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        title={editingBook ? 'Edit Catalog Volume' : 'Add New Volume'}
        subtitle="Update Evergreen Library shelf and copy metadata"
      >
        <form onSubmit={handleSaveBook} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
              Title
            </label>
            <input
              type="text"
              required
              value={bookForm.title}
              onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
                Author
              </label>
              <input
                type="text"
                required
                value={bookForm.author}
                onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
                Genre
              </label>
              <select
                value={bookForm.genre}
                onChange={(e) => setBookForm({ ...bookForm, genre: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
              >
                {GENRES.filter((g) => g !== 'All').map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
                Year
              </label>
              <input
                type="number"
                value={bookForm.year}
                onChange={(e) => setBookForm({ ...bookForm, year: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
                Total Copies
              </label>
              <input
                type="number"
                min="1"
                value={bookForm.totalCopies}
                onChange={(e) => setBookForm({ ...bookForm, totalCopies: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
                Available
              </label>
              <input
                type="number"
                min="0"
                value={bookForm.availableCopies}
                onChange={(e) => setBookForm({ ...bookForm, availableCopies: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
              Shelf Location
            </label>
            <input
              type="text"
              value={bookForm.shelf}
              onChange={(e) => setBookForm({ ...bookForm, shelf: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={bookForm.description}
              onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setBookModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" showArrow>
              {editingBook ? 'Save Changes' : 'Add to Catalog'}
            </Button>
          </div>
        </form>
      </Modal>
    </PageTransition>
  );
}
