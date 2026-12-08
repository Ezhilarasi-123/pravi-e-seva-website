import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronsDownUp,
  Info,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { SYLLABUS_ITEMS } from '../data/siteData';
import { Reveal } from './Reveal';
import { ServiceIllustration } from './ServiceIllustration';

export function Syllabus() {
  const [expandedIds, setExpandedIds] = useState(['aadhaar', 'pan', 'ration']);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return SYLLABUS_ITEMS;
    return SYLLABUS_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.topics.some((topic) => topic.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const allExpanded =
    filteredItems.length > 0 && filteredItems.every((item) => expandedIds.includes(item.id));

  const toggleItem = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredItems.map((item) => item.id));
    }
  };

  return (
    <section id="syllabus" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
            E-Sevai Course Syllabus
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Complete Training Topics Across{' '}
            <span className="bg-gradient-to-r from-blue-600 via-emerald-600 to-purple-600 bg-clip-text text-transparent">
              Essential Digital Services
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Click any syllabus card below to expand the training topics, application workflows, and
            official portal context covered during classes.
          </p>
        </Reveal>

        {/* Official Portal & Authorisation Notice */}
        <Reveal delay={80}>
          <div className="mx-auto mt-8 max-w-4xl rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 via-yellow-50/80 to-orange-50 p-5 shadow-xs sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-sm">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <div className="text-sm leading-relaxed text-amber-950">
                <p className="font-display font-bold text-amber-900">
                  Important Training &amp; Official Portal Distinction
                </p>
                <p className="mt-1 text-amber-900/90">
                  All categories listed below are <strong>educational training topics</strong> taught
                  at Pravi E-Seva Center. Training helps you understand documentation, portal
                  navigation, and application workflows — it does not mean every service or
                  certificate can be independently issued by the centre or a learner without{' '}
                  <strong>
                    official portal access, applicant eligibility, and required government/operator
                    authorisation
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Search & Expand Controls */}
        <div className="mt-8 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search syllabus (e.g., PAN, Patta, FSSAI, Voter)..."
              aria-label="Search syllabus topics"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-xs transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <ChevronsDownUp className="h-4 w-4" />
            <span>{allExpanded ? 'Collapse All Cards' : 'Expand All Cards'}</span>
          </button>
        </div>

        {/* Expandable Syllabus Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="font-display text-lg font-bold text-slate-800">
              No syllabus categories match "{searchQuery}"
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try another keyword such as Aadhaar, Certificate, Land, or FSSAI.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {filteredItems.map((item, idx) => {
              const isOpen = expandedIds.includes(item.id);

              return (
                <Reveal key={item.id} delay={Math.min(idx * 50, 250)}>
                  <div
                    className={`group overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? `${item.theme.border} shadow-xl`
                        : 'border-slate-200 shadow-xs hover:-translate-y-1 hover:border-slate-300 hover:shadow-md'
                    }`}
                  >
                    {/* Subtle colour top strip inspired by poster cards */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${item.theme.gradient}`} />

                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`syllabus-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50/70 sm:p-6"
                    >
                      <div className="flex items-center gap-4">
                        <div className="shrink-0 overflow-hidden rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105">
                          <ServiceIllustration categoryId={item.id} className="h-16 w-16" />
                        </div>
                        <div>
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${item.theme.pill}`}
                          >
                            Training Module
                          </span>
                          <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="text-xs font-medium text-slate-500 sm:text-sm">
                            {item.tagline}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${
                          isOpen
                            ? `${item.theme.lightBg} ${item.theme.text} rotate-180`
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <ChevronDown className="h-5 w-5" />
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`syllabus-panel-${item.id}`}
                        className={`border-t border-slate-100 ${item.theme.lightBg}/60 px-5 pb-5 pt-4 sm:px-6 sm:pb-6`}
                      >
                        <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                          Covered Training Topics
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {item.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${item.theme.text}`}
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex items-start gap-2 rounded-2xl border border-slate-200/70 bg-white/95 p-3 text-xs leading-relaxed text-slate-600">
                          <Info className={`mt-0.5 h-4 w-4 shrink-0 ${item.theme.text}`} />
                          <span>{item.portalNote}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
