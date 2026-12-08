import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Laptop,
  MapPin,
  MessageCircle,
  MousePointerClick,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { BUSINESS_INFO, HERO_HIGHLIGHTS } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/links';
import { Reveal } from './Reveal';

export function Hero() {
  const heroWhatsappUrl = buildWhatsAppUrl(
    'Hello Pravi E-Seva Center, I saw your website and would like to know more about your Basic (₹2,500) and Advanced (₹5,000) E-Sevai courses.'
  );

  return (
    <section
      id="home"
      className="bg-mesh-hero relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-14"
    >
      {/* Subtle EdTech dot pattern */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45" />

      {/* Vibrant ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-pink-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Poster-Inspired Ribbon Banner Strip */}
        <Reveal immediate direction="down" className="mb-8 flex justify-center lg:justify-start">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-indigo-200/80 bg-white/95 p-1.5 pr-4 shadow-md shadow-indigo-500/10 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-800 via-indigo-700 to-purple-700 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-white shadow-xs sm:text-sm">
              <MousePointerClick className="h-3.5 w-3.5 text-yellow-300" />
              E-Sevai Course
            </span>
            <span className="rounded-xl bg-gradient-to-r from-amber-300 to-yellow-400 px-3 py-1 text-xs font-extrabold text-slate-900">
              Online &amp; Offline
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-pink-600" />
              Sivagiri, Tamil Nadu
            </span>
          </div>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <Reveal immediate direction="left" className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-pink-100/90 px-3.5 py-1 text-xs font-bold text-pink-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{BUSINESS_INFO.name} • {BUSINESS_INFO.subTagline}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              <span className="gradient-text-brand">Learn. Apply. Earn.</span>
            </h1>

            <p className="mt-4 font-display text-xl font-bold leading-snug text-slate-800 sm:text-2xl lg:text-[27px]">
              Learn Essential E-Sevai Digital Services and Build Your Digital Service Business.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Start your journey with practical E-Sevai training. Learn step by step with{' '}
              <span className="font-semibold text-slate-900 underline decoration-amber-400 decoration-2 underline-offset-4">
                online and offline
              </span>{' '}
              training options built for beginners, college students, and women entrepreneurs.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#courses"
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-purple-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/35"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-emerald-500 bg-emerald-500 px-7 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-emerald-600"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold text-slate-700">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Online &amp; Offline Classes
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                Certificate Provided
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-600" />
                Beginner-Friendly
              </span>
            </div>
          </Reveal>

          {/* Right Poster-Inspired EdTech Showcase */}
          <Reveal immediate direction="right" delay={120} className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Poster-inspired top-right "Grow Your Digital Service Business!" & green chart accent */}
              <div
                className="animate-float-slow absolute -right-2 -top-5 z-20 hidden items-center gap-2.5 rounded-2xl border border-pink-200 bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 px-4 py-2.5 text-white shadow-xl sm:flex"
                aria-hidden="true"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs">
                  <TrendingUp className="h-4 w-4 text-yellow-200" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-extrabold tracking-wide uppercase text-yellow-200">
                    Skill Growth
                  </p>
                  <p className="text-xs font-bold">Grow Your Digital Service Business!</p>
                </div>
              </div>

              {/* Main animated gradient showcase frame */}
              <div className="animate-gradient-flow relative overflow-hidden rounded-[2.1rem] bg-gradient-to-br from-blue-600 via-purple-600 via-pink-500 to-emerald-500 p-1.5 shadow-2xl shadow-indigo-500/25">
                <div className="overflow-hidden rounded-[1.8rem] bg-white">
                  <img
                    src="/images/hero-learner.jpg"
                    alt="Indian woman learning E-Sevai digital services on a laptop"
                    width="1200"
                    height="896"
                    fetchPriority="high"
                    decoding="async"
                    className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />

                  {/* Bottom bar inside showcase card */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 px-5 py-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold sm:text-sm">
                      <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span>Basic ₹2,500 • Advanced ₹5,000</span>
                    </div>
                    <span className="rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-extrabold text-slate-950">
                      Certificate Included
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Educational Icon Top-Left */}
              <div
                className="animate-float-slow absolute -left-4 top-8 z-20 hidden items-center gap-2.5 rounded-2xl border border-blue-100 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex"
                aria-hidden="true"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm">
                  <Laptop className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">Practical Learning</p>
                  <p className="text-[11px] font-medium text-slate-500">Live Workflow Demos</p>
                </div>
              </div>

              {/* Floating Educational Icon Middle-Right */}
              <div
                className="animate-float-delayed absolute -right-4 bottom-24 z-20 hidden items-center gap-2 rounded-2xl border border-amber-200 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex"
                aria-hidden="true"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">Certificate</p>
                  <p className="text-[11px] font-medium text-slate-500">On Course Completion</p>
                </div>
              </div>

              {/* Floating Service Topics Pill Bottom-Left */}
              <div
                className="animate-float-delayed absolute -bottom-4 left-4 z-20 hidden items-center gap-2.5 rounded-2xl border border-emerald-200 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-md sm:flex"
                aria-hidden="true"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white">
                  <FileCheck2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">10 Service Categories</p>
                  <p className="text-[11px] font-medium text-slate-500">Aadhaar, PAN, Ration &amp; More</p>
                </div>
              </div>

              {/* Floating Book Icon */}
              <div
                className="animate-pulse-soft absolute -bottom-3 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-pink-200 bg-gradient-to-br from-purple-600 to-pink-500 text-white shadow-xl"
                aria-hidden="true"
              >
                <BookOpen className="h-5 w-5" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Factual Highlight Strip (No invented business numbers) */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl">
                <div
                  className={`mb-3 h-1.5 w-14 rounded-full bg-gradient-to-r ${item.gradient} transition-all duration-300 group-hover:w-24`}
                />
                <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-xl font-extrabold text-slate-900">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">{item.sublabel}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
