import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, COURSES, NAV_LINKS } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/links';

export function Footer({ onViewCourse }) {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Pravi E-Seva Center, I would like to know more about joining your E-Sevai training.'
  );

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-lg font-extrabold text-white">
                P
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">{BUSINESS_INFO.name}</p>
                <p className="bg-gradient-to-r from-amber-300 via-pink-400 to-emerald-300 bg-clip-text text-xs font-bold tracking-wider text-transparent uppercase">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Practical online and offline E-Sevai digital service training in{' '}
              {BUSINESS_INFO.location}. Empowering beginners, college students, and women
              entrepreneurs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Courses
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <a
                    href={`#course-${course.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onViewCourse?.(course);
                    }}
                    className="group block rounded-xl border border-slate-800 bg-slate-900/70 p-3 transition hover:border-indigo-500/50 hover:bg-slate-900"
                  >
                    <span className="block font-bold text-white group-hover:text-indigo-300">
                      {course.title}
                    </span>
                    <span className="text-xs text-emerald-400">Fee: {course.fee}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-emerald-400 transition hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp: {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>Phone: {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-pink-400" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-400 transition hover:text-white"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{BUSINESS_INFO.location}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            {BUSINESS_INFO.tagline} — {BUSINESS_INFO.subTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

