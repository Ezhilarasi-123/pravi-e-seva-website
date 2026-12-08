import {
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
} from 'lucide-react';
import { BUSINESS_INFO, COURSES } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/links';
import { Reveal } from './Reveal';

export function ContactAndShare({ onShareSite, onCopySiteLink, onShareCourse }) {
  const generalWhatsApp = buildWhatsAppUrl(
    'Hello Pravi E-Seva Center, I would like to get in touch regarding your E-Sevai training courses.'
  );

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-b from-slate-50 to-indigo-50/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase">
            Contact &amp; Share
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Connect With{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
              {BUSINESS_INFO.name}
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Reach out by phone, WhatsApp, or email, or visit us in Sivagiri, Tamil Nadu for offline
            training guidance.
          </p>
        </Reveal>

        {/* Contact Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Phone */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
              <Phone className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">Phone</h3>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {BUSINESS_INFO.phoneDisplay}
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
          </div>

          {/* WhatsApp */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md">
              <MessageCircle className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">WhatsApp</h3>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {BUSINESS_INFO.phoneDisplay}
            </p>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Email */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-md">
              <Mail className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">Email</h3>
            <p className="mt-1 break-all text-sm font-semibold text-slate-700">
              {BUSINESS_INFO.email}
            </p>
            <a
              href={BUSINESS_INFO.emailHref}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-50 px-4 py-2.5 text-sm font-bold text-purple-700 transition hover:bg-purple-100"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>
          </div>

          {/* Location */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md">
              <MapPin className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">Location</h3>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {BUSINESS_INFO.location}
            </p>
            <a
              href={BUSINESS_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-800 transition hover:bg-amber-100"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Share Website & Individual Courses Banner */}
        <div className="mt-10 overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-1 shadow-xl">
          <div className="flex flex-col justify-between gap-6 rounded-[1.8rem] bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 uppercase">
                <Share2 className="h-3.5 w-3.5" />
                Share With Friends & Learners
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                Know Someone Interested in E-Sevai Training?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Share this website or send a direct course link to college students, beginners, or
                aspiring entrepreneurs.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onShareSite}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
              >
                <Share2 className="h-4 w-4" />
                <span>Share This Website</span>
              </button>

              <button
                type="button"
                onClick={onCopySiteLink}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
              >
                <Copy className="h-4 w-4" />
                <span>Copy Website Link</span>
              </button>

              {COURSES.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onShareCourse(course)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Share {course.slug === 'basic' ? 'Basic' : 'Advanced'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

