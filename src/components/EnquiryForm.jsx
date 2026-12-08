import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_INFO, COURSES } from '../data/siteData';
import {
  buildWhatsAppUrl,
  copyTextToClipboard,
  isValidIndianPhone,
} from '../utils/links';
import { Reveal } from './Reveal';

const COURSE_OPTIONS = [
  `${COURSES[0].title} (${COURSES[0].fee})`,
  `${COURSES[1].title} (${COURSES[1].fee})`,
  'Need Guidance Choosing Basic / Advanced',
];

const MODE_OPTIONS = ['Online Training', 'Offline Training (Sivagiri)', 'Both / Flexible'];

export function EnquiryForm({ preselectedCourse, onNotify }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: COURSE_OPTIONS[0],
    mode: MODE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

  useEffect(() => {
    if (!preselectedCourse) return;
    const match = COURSE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedCourse.toLowerCase())
    );
    if (match) {
      setFormData((prev) => ({ ...prev, course: match }));
    }
  }, [preselectedCourse]);

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.name.trim();

    if (trimmedName.length < 2 || !/[a-zA-Z\u0B80-\u0BFF]/.test(trimmedName)) {
      nextErrors.name = 'Please enter your full name (at least 2 letters).';
    }

    if (!isValidIndianPhone(formData.phone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit mobile number (starting with 6–9, optional +91).';
    }

    if (!COURSE_OPTIONS.includes(formData.course)) {
      nextErrors.course = 'Please select a valid course option.';
    }

    if (!MODE_OPTIONS.includes(formData.mode)) {
      nextErrors.mode = 'Please choose a preferred training mode.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildEnquiryText = (data) => {
    const lines = [
      'Hello Pravi E-Seva Center,',
      'I would like to enquire about E-Sevai training:',
      `• Name: ${data.name.trim()}`,
      `• Phone: ${data.phone.trim()}`,
      `• Selected Course: ${data.course}`,
      `• Preferred Training Mode: ${data.mode}`,
    ];
    if (data.message.trim()) {
      lines.push(`• Message: ${data.message.trim()}`);
    }
    lines.push('Please share batch timings and enrolment steps. Thank you!');
    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      onNotify?.('Please fix the highlighted fields before opening WhatsApp.', 'error');
      return;
    }

    const text = buildEnquiryText(formData);
    const whatsappUrl = buildWhatsAppUrl(text);
    const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    const popupBlocked = !openedWindow;

    setSubmittedPayload({ text, whatsappUrl, popupBlocked });

    if (popupBlocked) {
      onNotify?.(
        'Popup blocked by your browser. Click "Open WhatsApp Chat" below to send your enquiry.',
        'error'
      );
    } else {
      onNotify?.(
        'WhatsApp opened with your prefilled enquiry — tap Send in WhatsApp to send it.',
        'success'
      );
    }
  };

  const handleCopyEnquiry = async () => {
    if (!submittedPayload) return;
    try {
      await copyTextToClipboard(submittedPayload.text);
      onNotify?.('Enquiry message copied to clipboard.', 'success');
    } catch {
      onNotify?.('Could not copy message automatically.', 'error');
    }
  };

  return (
    <section
      id="enquiry"
      className="relative bg-gradient-to-br from-blue-50 via-purple-50/70 to-pink-50/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Info Panel */}
          <Reveal direction="left" className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-xs font-bold tracking-wider text-indigo-700 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Course Enrolment &amp; Enquiry
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Ready to Start?{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Enquire on WhatsApp
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Fill in your details and submit to open WhatsApp to{' '}
              <strong className="text-slate-900">{BUSINESS_INFO.name}</strong> with your
              prefilled message ready to review and send.
            </p>

            <div className="mt-6 space-y-4 rounded-3xl border border-white bg-white/85 p-6 shadow-sm backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">No External Data Storage</p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Your details are not stored in any external database — they are used only to
                    prepare your prefilled WhatsApp message on your device.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Course Fees Summary
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-blue-50 p-3">
                    <p className="text-xs font-semibold text-blue-700">Basic Course</p>
                    <p className="font-display text-xl font-extrabold text-slate-900">₹2,500</p>
                  </div>
                  <div className="rounded-2xl bg-purple-50 p-3">
                    <p className="text-xs font-semibold text-purple-700">Advanced Course</p>
                    <p className="font-display text-xl font-extrabold text-slate-900">₹5,000</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
                >
                  <Phone className="h-4 w-4" />
                  <span>Prefer a Call? Dial {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal direction="right" delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-xl sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="Enter your name"
                    className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500/20'
                        : 'border-slate-200 bg-slate-50 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/20'
                    }`}
                  />
                  {errors.name && (
                    <p id="enquiry-name-error" className="mt-1.5 text-xs font-semibold text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Phone / WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="e.g., 9566465967"
                    className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500/20'
                        : 'border-slate-200 bg-slate-50 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/20'
                    }`}
                  />
                  {errors.phone && (
                    <p id="enquiry-phone-error" className="mt-1.5 text-xs font-semibold text-rose-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Selected Course */}
                <div>
                  <label
                    htmlFor="enquiry-course"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Selected Course <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="enquiry-course"
                    aria-invalid={Boolean(errors.course)}
                    value={formData.course}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, course: e.target.value }));
                      if (errors.course) setErrors((prev) => ({ ...prev, course: '' }));
                    }}
                    className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {COURSE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.course && (
                    <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.course}</p>
                  )}
                </div>

                {/* Training Mode */}
                <div>
                  <label
                    htmlFor="enquiry-mode"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Preferred Training Mode <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="enquiry-mode"
                    aria-invalid={Boolean(errors.mode)}
                    value={formData.mode}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, mode: e.target.value }));
                      if (errors.mode) setErrors((prev) => ({ ...prev, mode: '' }));
                    }}
                    className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {MODE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.mode && (
                    <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.mode}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-bold text-slate-800"
                >
                  Message / Questions (Optional)
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Ask about batch timings, syllabus, or online/offline options..."
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Open WhatsApp with Enquiry</span>
              </button>

              {submittedPayload && (
                <div
                  className={`mt-5 rounded-2xl border p-4 ${
                    submittedPayload.popupBlocked
                      ? 'border-amber-300 bg-amber-50'
                      : 'border-emerald-200 bg-emerald-50'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {submittedPayload.popupBlocked ? (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    <div
                      className={`flex-1 text-sm ${
                        submittedPayload.popupBlocked ? 'text-amber-950' : 'text-emerald-950'
                      }`}
                    >
                      <p className="font-bold">
                        {submittedPayload.popupBlocked
                          ? 'Tap Below to Open WhatsApp'
                          : 'WhatsApp Opened — Please Tap Send in WhatsApp'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed opacity-90">
                        Your message has not been sent automatically — review the prefilled
                        details inside WhatsApp and tap <strong>Send</strong> to deliver it to{' '}
                        {BUSINESS_INFO.phoneDisplay}.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={submittedPayload.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Open WhatsApp Chat</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEnquiry}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                        >
                          <Copy className="h-4 w-4" />
                          <span>Copy Message</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
