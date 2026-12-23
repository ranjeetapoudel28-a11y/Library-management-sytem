import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  INITIAL_BOOKS,
  INITIAL_STUDENTS,
  INITIAL_BORROWS,
  INITIAL_RESERVATIONS,
  INITIAL_READING_HISTORY,
} from '../data/mockData';

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [borrows, setBorrows] = useState(INITIAL_BORROWS);
  const [reservations, setReservations] = useState(INITIAL_RESERVATIONS);
  const [readingHistory, setReadingHistory] = useState(INITIAL_READING_HISTORY);

  // Default signed-in demo user can be null; login sets student or admin
  const [user, setUser] = useState({
    id: 'STU-2026-0142',
    name: 'Amara Okafor',
    email: 'amara.okafor@evergreen.edu',
    role: 'student',
    department: 'Environmental Architecture',
    year: '3rd Year',
  });

  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        removeToast(id);
      }, 3800);
    },
    [removeToast]
  );

  const login = useCallback(
    ({ email, role }) => {
      if (role === 'admin') {
        setUser({
          id: 'ADM-001',
          name: 'Dr. Evelyn Hawthorne',
          email: email || 'librarian@evergreen.edu',
          role: 'admin',
          department: 'Chief Librarian',
        });
        addToast('Welcome back to the Librarian Desk.', 'success');
      } else {
        const matched =
          students.find((s) => s.email.toLowerCase() === email?.toLowerCase()) ||
          students[0];
        setUser({
          ...matched,
          role: 'student',
        });
        addToast(`Welcome back, ${matched.name}.`, 'success');
      }
    },
    [students, addToast]
  );

  const register = useCallback(
    ({ name, studentId, email }) => {
      const newStudent = {
        id: studentId,
        name,
        email,
        department: 'General Studies',
        year: '1st Year',
        status: 'Active',
        joined: new Date().toISOString().slice(0, 10),
      };
      setStudents((prev) => [newStudent, ...prev]);
      setUser({ ...newStudent, role: 'student' });
      addToast('Your Evergreen Library card is now active!', 'success');
    },
    [addToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    addToast('Signed out of Evergreen Library.', 'info');
  }, [addToast]);

  const borrowBook = useCallback(
    (bookId) => {
      if (!user) {
        addToast('Please sign in to borrow a book.', 'warning');
        return false;
      }
      const target = books.find((b) => b.id === bookId);
      if (!target || target.availableCopies <= 0) {
        addToast('No copies currently available. You can reserve it instead.', 'warning');
        return false;
      }
      const alreadyBorrowed = borrows.some(
        (br) => br.bookId === bookId && br.studentId === user.id && br.status !== 'Returned'
      );
      if (alreadyBorrowed) {
        addToast('You already have this volume checked out.', 'info');
        return false;
      }

      const today = new Date();
      const due = new Date(today);
      due.setDate(due.getDate() + 18);

      const newBorrow = {
        id: `BRW-${Math.floor(100 + Math.random() * 900)}`,
        bookId,
        studentId: user.id,
        studentName: user.name,
        borrowedDate: today.toISOString().slice(0, 10),
        dueDate: due.toISOString().slice(0, 10),
        totalDays: 18,
        daysElapsed: 0,
        status: 'Borrowed',
      };

      setBooks((prev) =>
        prev.map((b) =>
          b.id === bookId ? { ...b, availableCopies: Math.max(0, b.availableCopies - 1) } : b
        )
      );
      setBorrows((prev) => [newBorrow, ...prev]);
      addToast(`Borrowed "${target.title}". Due in 18 days.`, 'success');
      return true;
    },
    [user, books, borrows, addToast]
  );

  const reserveBook = useCallback(
    (bookId) => {
      if (!user) {
        addToast('Please sign in to reserve a book.', 'warning');
        return false;
      }
      const target = books.find((b) => b.id === bookId);
      const alreadyReserved = reservations.some(
        (r) => r.bookId === bookId && r.studentId === user.id
      );
      if (alreadyReserved) {
        addToast('You already have an active reservation for this title.', 'info');
        return false;
      }

      const newRes = {
        id: `RES-${Math.floor(100 + Math.random() * 900)}`,
        bookId,
        studentId: user.id,
        reservedDate: new Date().toISOString().slice(0, 10),
        queuePosition: reservations.filter((r) => r.bookId === bookId).length + 1,
        status: 'Waiting',
      };
      setReservations((prev) => [newRes, ...prev]);
      addToast(`Reserved "${target?.title || 'Book'}". We will notify you when ready.`, 'success');
      return true;
    },
    [user, books, reservations, addToast]
  );

  const cancelReservation = useCallback(
    (resId) => {
      setReservations((prev) => prev.filter((r) => r.id !== resId));
      addToast('Reservation cancelled.', 'info');
    },
    [addToast]
  );

  const renewBorrow = useCallback(
    (borrowId) => {
      setBorrows((prev) =>
        prev.map((br) => {
          if (br.id !== borrowId) return br;
          const nextDue = new Date(br.dueDate);
          nextDue.setDate(nextDue.getDate() + 7);
          return {
            ...br,
            dueDate: nextDue.toISOString().slice(0, 10),
            totalDays: br.totalDays + 7,
            status: 'Borrowed',
          };
        })
      );
      addToast('Loan extended by 7 days.', 'success');
    },
    [addToast]
  );

  const returnBook = useCallback(
    (borrowId) => {
      const record = borrows.find((br) => br.id === borrowId);
      if (!record) return;

      setBorrows((prev) => prev.filter((br) => br.id !== borrowId));
      setBooks((prev) =>
        prev.map((b) =>
          b.id === record.bookId
            ? { ...b, availableCopies: Math.min(b.totalCopies, b.availableCopies + 1) }
            : b
        )
      );
      setReadingHistory((prev) => [
        {
          id: `HIS-${Date.now()}`,
          bookId: record.bookId,
          completedDate: new Date().toISOString().slice(0, 10),
          rating: 5,
        },
        ...prev,
      ]);
      addToast('Book marked as returned. Added to reading history.', 'success');
    },
    [borrows, addToast]
  );

  const addBook = useCallback(
    (bookData) => {
      const newBook = {
        ...bookData,
        id: `bk-${Date.now()}`,
        rating: 4.8,
        featured: false,
        coverTheme: {
          bg: '#1F4D38',
          accent: '#C9A44C',
          text: '#F7F1E1',
          pattern: 'classic',
        },
      };
      setBooks((prev) => [newBook, ...prev]);
      addToast(`Added "${newBook.title}" to the catalog.`, 'success');
    },
    [addToast]
  );

  const updateBook = useCallback(
    (bookId, updates) => {
      setBooks((prev) => prev.map((b) => (b.id === bookId ? { ...b, ...updates } : b)));
      addToast('Catalog record updated.', 'success');
    },
    [addToast]
  );

  const deleteBook = useCallback(
    (bookId) => {
      const target = books.find((b) => b.id === bookId);
      setBooks((prev) => prev.filter((b) => b.id !== bookId));
      addToast(`Removed "${target?.title || 'book'}" from catalog.`, 'info');
    },
    [books, addToast]
  );

  const issueBookAdmin = useCallback(
    ({ bookId, studentId }) => {
      const book = books.find((b) => b.id === bookId);
      const student = students.find((s) => s.id === studentId);
      if (!book || !student || book.availableCopies <= 0) {
        addToast('Cannot issue book: check copy availability and student ID.', 'warning');
        return false;
      }
      const today = new Date();
      const due = new Date(today);
      due.setDate(due.getDate() + 18);

      setBooks((prev) =>
        prev.map((b) =>
          b.id === bookId ? { ...b, availableCopies: Math.max(0, b.availableCopies - 1) } : b
        )
      );
      setBorrows((prev) => [
        {
          id: `BRW-${Math.floor(100 + Math.random() * 900)}`,
          bookId,
          studentId: student.id,
          studentName: student.name,
          borrowedDate: today.toISOString().slice(0, 10),
          dueDate: due.toISOString().slice(0, 10),
          totalDays: 18,
          daysElapsed: 0,
          status: 'Borrowed',
        },
        ...prev,
      ]);
      addToast(`Issued "${book.title}" to ${student.name}.`, 'success');
      return true;
    },
    [books, students, addToast]
  );

  const payFine = useCallback(
    (borrowId) => {
      setBorrows((prev) =>
        prev.map((br) => (br.id === borrowId ? { ...br, fine: 0, status: 'Borrowed' } : br))
      );
      addToast('Fine settled. Thank you!', 'success');
    },
    [addToast]
  );

  return (
    <LibraryContext.Provider
      value={{
        books,
        students,
        borrows,
        reservations,
        readingHistory,
        user,
        toasts,
        addToast,
        removeToast,
        login,
        register,
        logout,
        borrowBook,
        reserveBook,
        cancelReservation,
        renewBorrow,
        returnBook,
        addBook,
        updateBook,
        deleteBook,
        issueBookAdmin,
        payFine,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
  return ctx;
}
