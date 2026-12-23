import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, Mail, Phone, Clock, Send } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

export function Footer() {
  const { addToast } = useLibrary();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      addToast('Please enter a valid email address for the newsletter.', 'warning');
      return;
    }
    addToast('Subscribed to the Evergreen Library weekly reading letter!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#1B3B2B] text-[#F6F1E7] border-t border-[#C89B4B]/25">
      {/* Newsletter Subscription Strip */}
      <div className="bg-[#12281D] border-b border-[#C89B4B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B] mb-1">
              The Reading Dispatch
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F6F1E7]">
              Receive curated book lists &amp; new arrivals
            </h2>
            <p className="text-sm text-[#F6F1E7]/75 mt-1">
              A quiet weekly letter from our head archivists—never spam, only thoughtful recommendations.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Newsletter email address"
              className="w-full sm:w-72 px-4 py-3 rounded-lg bg-[#F6F1E7] text-[#26231E] placeholder:text-[#26231E]/65 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B4B]"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-lg bg-[#C89B4B] text-[#26231E] font-semibold text-sm hover:bg-[#D4AB60] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-lg bg-[#C89B4B] text-[#26231E] flex items-center justify-center">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl font-semibold">Evergreen Library</span>
            </Link>
            <p className="text-sm text-[#F6F1E7]/75 leading-relaxed">
              A warm sanctuary for deep reading, botanical archives, and timeless scholarship since 1928.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#C89B4B] mb-4">
              Reading Room
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F6F1E7]/80">
              <li>
                <Link to="/books" className="hover:text-[#C89B4B] transition-colors">
                  Explore Collections
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C89B4B] transition-colors">
                  About Evergreen
                </Link>
              </li>
              <li>
                <Link to="/student" className="hover:text-[#C89B4B] transition-colors">
                  Student Reading Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#C89B4B] transition-colors">
                  Librarian Admin Desk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#C89B4B] mb-4">
              Opening Hours
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F6F1E7]/80">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C89B4B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F6F1E7]">Mon – Fri</p>
                  <p className="text-xs text-[#F6F1E7]/70">8:00 AM – 9:30 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C89B4B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F6F1E7]">Sat – Sun</p>
                  <p className="text-xs text-[#F6F1E7]/70">10:00 AM – 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#C89B4B] mb-4">
              Visit &amp; Inquiries
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F6F1E7]/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C89B4B] mt-0.5 shrink-0" aria-hidden="true" />
                <span>42 Cedar Walk, North Campus Quadrangle</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C89B4B] shrink-0" aria-hidden="true" />
                <span>desk@evergreenlibrary.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C89B4B] shrink-0" aria-hidden="true" />
                <span>(555) 284-1928</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F6F1E7]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F1E7]/65">
          <p>© {new Date().getFullYear()} Evergreen Library. Curated with care since 1928.</p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-[#C89B4B] transition-colors">
              Reading Charter
            </Link>
            <Link to="/contact" className="hover:text-[#C89B4B] transition-colors">
              Contact Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
