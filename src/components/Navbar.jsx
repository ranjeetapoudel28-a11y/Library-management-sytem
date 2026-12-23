import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Home as HomeIcon,
  LayoutGrid,
  Award,
  Sparkles,
  Info,
  Search,
  Menu,
  X,
  User,
  ShieldCheck,
  LogOut,
  LogIn,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: HomeIcon, end: true },
  { to: '/#categories', label: 'Categories', icon: LayoutGrid, hash: 'categories' },
  { to: '/#bestsellers', label: 'Bestsellers', icon: Award, hash: 'bestsellers' },
  { to: '/#new-arrivals', label: 'New Arrivals', icon: Sparkles, hash: 'new-arrivals' },
  { to: '/about', label: 'About Us', icon: Info },
];

export function Navbar() {
  const { user, logout } = useLibrary();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dashboardPath = user?.role === 'admin' ? '/admin' : '/student';

  const handleHashOrRoute = (e, link) => {
    if (link.hash) {
      e.preventDefault();
      setMobileOpen(false);
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(link.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      setMobileOpen(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(q ? `/books?q=${encodeURIComponent(q)}` : '/books');
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#2C211B] text-[#F6F1E7] transition-shadow duration-300 ${
        scrolled ? 'shadow-xl shadow-[#2C211B]/35' : 'border-b border-[#C89B4B]/25'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3"
      >
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group focus-visible:outline-[#C89B4B] rounded-md shrink-0"
        >
          <span className="w-9 h-9 rounded-lg bg-[#C89B4B] text-[#26231E] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight block leading-none">
              Evergreen Library
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C89B4B] hidden sm:block mt-0.5">
              Est. 1928 · Rare &amp; Curated
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                onClick={(e) => handleHashOrRoute(e, link)}
                className={({ isActive }) =>
                  `relative px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                    isActive && !link.hash
                      ? 'text-[#C89B4B]'
                      : 'text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:bg-[#F6F1E7]/8'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && !link.hash && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#F6F1E7]/12 -z-10"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 text-[#C89B4B]" aria-hidden="true" />
                    <span>{link.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}

          {user && (
            <NavLink
              to={dashboardPath}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#F6F1E7]/12 text-[#C89B4B]'
                    : 'text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:bg-[#F6F1E7]/8'
                }`
              }
            >
              {user.role === 'admin' ? (
                <ShieldCheck className="w-3.5 h-3.5 text-[#C89B4B]" aria-hidden="true" />
              ) : (
                <User className="w-3.5 h-3.5 text-[#C89B4B]" aria-hidden="true" />
              )}
              <span>{user.role === 'admin' ? 'Admin Desk' : 'My Reading'}</span>
            </NavLink>
          )}
        </div>

        {/* Desktop Search & Auth Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search catalog"
            className="p-2 rounded-lg text-[#F6F1E7]/85 hover:text-[#C89B4B] hover:bg-[#F6F1E7]/10 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {user ? (
            <div className="flex items-center gap-2.5 pl-1 border-l border-[#F6F1E7]/15">
              <Link
                to={dashboardPath}
                className="text-right hidden xl:block hover:opacity-90 transition-opacity"
              >
                <p className="text-xs font-semibold text-[#F6F1E7] leading-tight">
                  {user.name}
                </p>
                <p className="text-[11px] text-[#C89B4B] uppercase tracking-wider">
                  {user.role === 'admin' ? 'Librarian' : user.id}
                </p>
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                aria-label="Sign out"
                title="Sign out"
                className="p-2 rounded-lg border border-[#F6F1E7]/20 text-[#F6F1E7]/85 hover:bg-[#F6F1E7]/10 hover:text-[#C89B4B] transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3 py-2 text-sm font-medium text-[#F6F1E7]/90 hover:text-[#C89B4B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-lg bg-[#C89B4B] text-[#26231E] text-sm font-semibold hover:bg-[#D4AB60] transition-colors shadow-sm whitespace-nowrap"
              >
                Join Library
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search catalog"
            className="p-2 rounded-lg text-[#F6F1E7] hover:bg-[#F6F1E7]/10 cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-lg text-[#F6F1E7] hover:bg-[#F6F1E7]/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Expandable Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#3B2C24] border-t border-[#C89B4B]/25"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-[#C89B4B] shrink-0" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Evergreen Library by title, author, or category..."
                className="flex-1 bg-[#F6F1E7] text-[#26231E] placeholder:text-[#26231E]/65 px-3.5 py-2 rounded-lg text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#C89B4B] text-[#26231E] text-sm font-semibold hover:bg-[#D4AB60] cursor-pointer"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#3B2C24] border-t border-[#C89B4B]/20"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    end={link.end}
                    onClick={(e) => handleHashOrRoute(e, link)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                        isActive && !link.hash
                          ? 'bg-[#F6F1E7]/15 text-[#C89B4B]'
                          : 'text-[#F6F1E7]/90 hover:bg-[#F6F1E7]/10'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 text-[#C89B4B]" aria-hidden="true" />
                    <span>{link.label}</span>
                  </NavLink>
                );
              })}

              {user ? (
                <>
                  <NavLink
                    to={dashboardPath}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                        isActive
                          ? 'bg-[#F6F1E7]/15 text-[#C89B4B]'
                          : 'text-[#F6F1E7]/90 hover:bg-[#F6F1E7]/10'
                      }`
                    }
                  >
                    <User className="w-4 h-4 text-[#C89B4B]" />
                    <span>{user.role === 'admin' ? 'Admin Dashboard' : 'Student Dashboard'}</span>
                  </NavLink>
                  <button
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                      navigate('/');
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#C89B4B] hover:bg-[#F6F1E7]/10 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out ({user.name})
                  </button>
                </>
              ) : (
                <div className="pt-2 flex flex-col gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="px-3.5 py-2.5 rounded-lg border border-[#F6F1E7]/25 text-center text-sm font-medium text-[#F6F1E7]"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="px-3.5 py-2.5 rounded-lg bg-[#C89B4B] text-[#26231E] text-center text-sm font-semibold"
                  >
                    Join Library
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
