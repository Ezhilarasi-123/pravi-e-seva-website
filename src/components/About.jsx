import { CheckCircle2, Globe2, Layers, MapPin, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { Reveal } from './Reveal';

const ABOUT_PILLARS = [
  {
    icon: MapPin,
    title: 'Rooted in Sivagiri, Tamil Nadu',
    description:
      'Accessible local classroom training in Sivagiri paired with convenient online training options for learners across regions.',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    icon: Layers,
    title: 'Practical Application Processes',
    description:
      'Focused on real-world digital service workflows, accurate form filling, and required document verification.',
    color: 'from-purple-600 to-pink-600',
  },
  {
    icon: Globe2,
    title: 'Beginner-Friendly Pace',
    description:
      'Structured clearly for first-time learners, college students, and women entrepreneurs building digital confidence.',
    color: 'from-emerald-600 to-teal-500',
  },
  {
    icon: ShieldCheck,
    title: 'Clear Portal Awareness',
    description:
      'Honest guidance distinguishing citizen portal steps, eligibility rules, and official authorisation requirements.',
    color: 'from-amber-500 to-orange-500',
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <Reveal direction="left" className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-bold tracking-wider text-indigo-700 uppercase">
              About {BUSINESS_INFO.name}
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Practical E-Sevai Training Built for{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Real-World Confidence
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              <strong className="font-semibold text-slate-900">{BUSINESS_INFO.name}</strong> is an
              E-Sevai training centre in{' '}
              <strong className="font-semibold text-slate-900">Sivagiri, Tamil Nadu</strong>{' '}
              dedicated to helping learners understand essential digital service application
              processes through clear, practical learning.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you want to start your own digital service desk, support your community with
              online applications, or learn valuable computer-based citizen workflows, our training
              breaks complex portals into easy, repeatable steps.
            </p>

            <div className="mt-6 space-y-3">
              {[
                'Beginner-friendly instruction — no prior E-Sevai background needed',
                'Learn through practical examples and live process demonstrations',
                'Flexible Online and Offline training options to suit your schedule',
                'Course completion certificate provided upon finishing the training',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="text-sm font-medium text-slate-700 sm:text-base">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Cards Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 90}>
                  <div className="group h-full rounded-3xl border border-slate-200/80 bg-slate-50/75 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:bg-white hover:shadow-xl">
                    <div
                      className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
