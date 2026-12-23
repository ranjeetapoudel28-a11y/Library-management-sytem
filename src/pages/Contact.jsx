import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, ChevronDown } from 'lucide-react';
import { FAQS } from '../data/mockData';
import { useLibrary } from '../context/LibraryContext';
import { PageTransition } from '../components/PageTransition';
import { Button } from '../components/Button';

export function Contact() {
  const { addToast } = useLibrary();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      addToast('Please fill in your name, a valid email, and your message.', 'warning');
      return;
    }
    addToast('Inquiry sent to the Reference Desk. We reply within 1 business day.', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <PageTransition>
      <section className="bg-[#12281D] text-[#F6F1E7] py-14 border-b border-[#C89B4B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1.5">
            Reference Desk
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
            Visit &amp; Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#F6F1E7]/80 mt-2 max-w-2xl">
            Questions about archival access, book reservations, or quiet study rooms? Our librarians are happy to assist.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h2 className="font-serif text-3xl font-semibold text-[#26231E] mb-2">
              Send a Note to the Desk
            </h2>
            <p className="text-sm text-[#26231E] mb-6">
              We respond to all student and researcher inquiries within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Amara Okafor"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@evergreen.edu"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Subject
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Archival request, loan renewal, or general question"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                />
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Message
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can our librarians help you today?"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" icon={Send} showArrow>
                Send Inquiry
              </Button>
            </form>
          </div>

          {/* Info & Campus Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6 space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#26231E]">
                Library Details
              </h3>
              <div className="space-y-3 text-sm text-[#26231E]">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C89B4B] mt-1 shrink-0" />
                  <span>42 Cedar Walk, North Campus Quadrangle, Evergreen Valley</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C89B4B] shrink-0" />
                  <span>desk@evergreenlibrary.edu</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C89B4B] shrink-0" />
                  <span>(555) 284-1928</span>
                </p>
                <div className="flex items-start gap-3 pt-2 border-t border-[#1B3B2B]/10">
                  <Clock className="w-4 h-4 text-[#C89B4B] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#26231E]">Reading Room Hours</p>
                    <p className="text-xs text-[#26231E]">Mon – Fri: 8:00 AM – 9:30 PM</p>
                    <p className="text-xs text-[#26231E]">Sat – Sun: 10:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Reading Room Campus Map */}
            <div className="bg-[#12281D] text-[#F6F1E7] rounded-2xl p-6 relative overflow-hidden border border-[#C89B4B]/30">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C89B4B] mb-2">
                Campus Location Map
              </p>
              <div className="rounded-xl bg-[#1B3B2B] border border-[#F6F1E7]/15 p-5 relative h-48 flex flex-col justify-between">
                <div className="flex justify-between text-[11px] text-[#F6F1E7]/60">
                  <span>Botanical Gardens</span>
                  <span>North Gate</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="px-4 py-2 rounded-full bg-[#C89B4B] text-[#26231E] font-semibold text-xs flex items-center gap-1.5 shadow-lg">
                    <MapPin className="w-3.5 h-3.5" />
                    Evergreen Library · Cedar Walk
                  </div>
                </div>
                <div className="flex justify-between text-[11px] text-[#F6F1E7]/60">
                  <span>Old Quad</span>
                  <span>Transit Stop (3 min walk)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1">
              Common Questions
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#26231E]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-serif text-lg font-semibold text-[#26231E] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#26231E] leading-relaxed border-t border-[#1B3B2B]/8 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
