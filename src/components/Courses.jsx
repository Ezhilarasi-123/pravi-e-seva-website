import {
  Award,
  CheckCircle2,
  Eye,
  Laptop,
  MessageCircle,
  Phone,
  Share2,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_INFO, COURSES } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/links';
import { Reveal } from './Reveal';

export function Courses({ highlightedCourseSlug, onViewCourse, onShareCourse }) {
  return (
    <section
      id="courses"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/45 to-white py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-purple-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1.5 text-xs font-bold tracking-wider text-purple-700 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Our Training Programs
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Choose the Right{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              E-Sevai Course
            </span>{' '}
            for Your Goal
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Start with foundational digital service skills or master comprehensive E-Sevai
            workflows with business guidance. Both courses are available online and offline.
          </p>
        </Reveal>

        {/* Two Interactive Course Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch">
          {COURSES.map((course, idx) => {
            const whatsappUrl = buildWhatsAppUrl(course.enquiryMessage);
            const isHighlighted = highlightedCourseSlug === course.slug;

            return (
              <Reveal key={course.id} delay={idx * 120} className="flex">
                <article
                  id={`course-${course.slug}`}
                  className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-[2rem] border-2 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-8 ${
                    isHighlighted
                      ? 'border-indigo-500 ring-4 ring-indigo-500/20'
                      : course.borderAccent
                  }`}
                >
                  {/* Top animated gradient ribbon */}
                  <div
                    className={`animate-gradient-flow absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r ${course.accentGradient}`}
                  />

                  <div>
                    {/* Card Top Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 pt-3">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${course.badgeClasses}`}
                        >
                          {course.featured && <Sparkles className="h-3.5 w-3.5" />}
                          {course.badge}
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                          {course.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-500">{course.subtitle}</p>
                      </div>

                      <div
                        className={`rounded-2xl bg-gradient-to-br ${course.softBg} border border-slate-200/80 px-5 py-3 text-right shadow-xs transition-transform duration-300 group-hover:scale-105`}
                      >
                        <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                          Course Fee
                        </span>
                        <span className="font-display text-3xl font-extrabold text-slate-900">
                          {course.fee}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {course.summary}
                    </p>

                    {/* Feature List */}
                    <div
                      className={`mt-6 rounded-2xl border border-slate-100 bg-gradient-to-br ${course.softBg} p-5`}
                    >
                      <p className="font-display text-sm font-bold text-slate-900">
                        Key Course Highlights:
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {course.focusPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Meta Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                        <Laptop className="h-3.5 w-3.5 text-blue-600" />
                        Online &amp; Offline
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                        <Award className="h-3.5 w-3.5 text-amber-600" />
                        Certificate Included
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-8 space-y-3 border-t border-slate-100 pt-6">
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => onViewCourse(course)}
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r ${course.accentGradient} px-5 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-lg`}
                      >
                        <Eye className="h-4 w-4" />
                        <span>{course.ctaViewLabel}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onShareCourse(course)}
                        aria-label={`Share ${course.title}`}
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        <Share2 className="h-4 w-4" />
                        <span>Share Course</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-600"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Enquire on WhatsApp</span>
                      </a>

                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-bold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-100"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Call Now</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
