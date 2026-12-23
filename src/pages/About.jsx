import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Leaf, ShieldCheck, Compass } from 'lucide-react';
import { TEAM_MEMBERS, LIBRARY_TIMELINE, LIBRARY_RULES } from '../data/mockData';
import { PageTransition } from '../components/PageTransition';
import { Button } from '../components/Button';

export function About() {
  return (
    <PageTransition>
      {/* Banner */}
      <section className="bg-[#12281D] text-[#F6F1E7] py-16 border-b border-[#C89B4B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-2">
            Heritage &amp; Stewardship
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
            Nearly a century of quiet study under timber and daylight.
          </h1>
          <p className="text-base sm:text-lg text-[#F6F1E7]/80 mt-4 leading-relaxed max-w-2xl">
            Evergreen Library was founded in 1928 as a botanical and literary reading sanctuary. Today we preserve print craftsmanship alongside modern academic access.
          </p>
        </div>
      </section>

      {/* Mission Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: BookOpen,
              title: 'Unhurried Scholarship',
              body: 'Every reading table is designed for sustained focus, natural daylight, and distraction-free research.',
            },
            {
              icon: Leaf,
              title: 'Living Archives',
              body: 'Our North Wing houses one of the region’s finest collections on ecology, forestry, and natural history.',
            },
            {
              icon: Compass,
              title: 'Open Access',
              body: 'Transparent borrowing, fair waitlists, and guided archival support for every student and fellow.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-[#12281D] text-[#C89B4B] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#26231E] mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-[#26231E] leading-relaxed">{item.body}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#EBE3D3]/70 border-y border-[#1B3B2B]/10 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1">
              Chronicle
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26231E]">
              Milestones of Evergreen Library
            </h2>
          </div>

          <div className="space-y-6">
            {LIBRARY_TIMELINE.map((step, idx) => (
              <motion.div
                key={step.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col sm:flex-row gap-4 sm:gap-8 bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6"
              >
                <span className="font-serif text-3xl font-bold text-[#C89B4B] shrink-0 w-24">
                  {step.year}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#26231E]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#26231E] mt-1 leading-relaxed">{step.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B4B] mb-1">
            Curators &amp; Stewards
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26231E]">
            Meet Our Librarians
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-2xl p-6 space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-[#12281D] text-[#C89B4B] font-serif text-lg font-bold flex items-center justify-center">
                {member.initials}
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#26231E]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C89B4B]">
                  {member.role}
                </p>
              </div>
              <p className="text-sm text-[#26231E] leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reading Room Rules */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-[#12281D] text-[#F6F1E7] rounded-2xl p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="w-6 h-6 text-[#C89B4B]" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-semibold">Reading Room Charter</h2>
          </div>
          <ul className="space-y-3.5 text-sm sm:text-base text-[#F6F1E7]/88">
            {LIBRARY_RULES.map((rule, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#C89B4B] text-[#26231E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button to="/books" variant="primary" showArrow>
              Explore the Catalog
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
