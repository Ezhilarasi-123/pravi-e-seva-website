import { useEffect } from 'react';
import {
  Award,
  CheckCircle2,
  Info,
  MessageCircle,
  Phone,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/links';

export function CourseModal({ course, onClose, onSelectForEnquiry, onShareCourse }) {
  useEffect(() => {
    if (!course) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [course, onClose]);

  if (!course) return null;

  const whatsappUrl = buildWhatsAppUrl(course.enquiryMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`relative bg-gradient-to-r ${course.accentGradient} px-6 py-6 text-white sm:px-8`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details"
            className="absolute right-4 top-4 rounded-xl bg-white/20 p-2 text-white transition hover:bg-white/30"
          >
            <X className="h-5 w-5" />
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            {course.badge}
          </span>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
            <h3 id="course-modal-title" className="font-display text-2xl font-extrabold sm:text-3xl">
              {course.title}
            </h3>
            <div className="rounded-2xl bg-white/20 px-4 py-2 text-right backdrop-blur-xs">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/90">
                Course Fee
              </span>
              <span className="font-display text-2xl font-extrabold">{course.fee}</span>
            </div>
          </div>
          <p className="mt-2 text-sm text-white/90 sm:text-base">{course.subtitle}</p>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{course.summary}</p>

          <div>
            <h4 className="font-display text-base font-bold text-slate-900">
              What You Will Learn & Receive
            </h4>
            <ul className="mt-3 space-y-2.5">
              {course.focusPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <h4 className="font-display text-sm font-bold text-slate-900">Ideal For</h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600 sm:text-sm">
                {course.idealFor.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <h4 className="font-display text-sm font-bold text-slate-900">
                Training Options & Certificate
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600 sm:text-sm">
                {course.trainingOptions.map((opt) => (
                  <li key={opt}>• {opt}</li>
                ))}
                <li className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                  <Award className="h-4 w-4" /> Certificate Provided
                </li>
              </ul>
            </div>
          </div>

          {/* Transparency Note */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p>
              <strong>Training Note:</strong> Course schedules and batch timings are confirmed
              directly upon enquiry. Training teaches service workflows and documentation awareness;
              live portal issuance depends on official portals, eligibility, and required operator
              authorisation.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-blue-600" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectForEnquiry(course.title);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              <span>Fill Enquiry Form</span>
            </button>

            <button
              type="button"
              onClick={() => onShareCourse(course)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

