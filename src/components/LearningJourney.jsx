import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { LEARNING_STEPS } from '../data/siteData';
import { Reveal } from './Reveal';

export function LearningJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = LEARNING_STEPS[activeIndex];
  const progressPercent = ((activeIndex + 1) / LEARNING_STEPS.length) * 100;

  return (
    <section
      id="learning-experience"
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 py-16 text-white sm:py-24"
    >
      {/* Decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Step-by-Step Learning Experience
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            How Your{' '}
            <span className="bg-gradient-to-r from-amber-300 via-pink-400 to-emerald-300 bg-clip-text text-transparent">
              Training Journey
            </span>{' '}
            Works
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Explore the 5-stage classroom &amp; online training roadmap used to guide learners from basic
            awareness to practical readiness.
          </p>
        </Reveal>

        {/* Animated Progress Indicator */}
        <div className="mx-auto mt-10 max-w-4xl">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-300 sm:text-sm">
            <span>
              Training Roadmap Stage {currentStep.step} of {LEARNING_STEPS.length}
            </span>
            <span className="text-amber-300">{Math.round(progressPercent)}% of Roadmap</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${currentStep.color} transition-all duration-500 ease-out`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Interactive Step Tabs */}
        <div
          role="tablist"
          aria-label="Training Journey Steps"
          className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-2.5 sm:grid-cols-5"
        >
          {LEARNING_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isCompletedStage = idx < activeIndex;

            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition duration-300 ${
                  isActive
                    ? 'border-white/40 bg-white text-slate-900 shadow-xl'
                    : isCompletedStage
                    ? 'border-emerald-400/30 bg-emerald-500/15 text-white hover:bg-emerald-500/25'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold ${
                    isActive
                      ? `bg-gradient-to-br ${item.color} text-white`
                      : isCompletedStage
                      ? 'bg-emerald-400 text-slate-950'
                      : 'bg-white/15 text-white'
                  }`}
                >
                  {item.step}
                </span>
                <span className="mt-2 font-display text-xs font-bold leading-snug sm:text-sm">
                  {item.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Card */}
        <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-[2rem] border border-white/15 bg-white/95 p-6 text-slate-900 shadow-2xl backdrop-blur-md sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="flex-1">
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${currentStep.badgeColor}`}
              >
                Step {currentStep.step}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {currentStep.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {currentStep.description}
              </p>

              <div className="mt-6 space-y-2.5">
                {currentStep.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span className="text-sm font-semibold text-slate-800">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step Badge Visual */}
            <div
              className={`flex shrink-0 flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${currentStep.color} p-7 text-center text-white shadow-lg md:w-52`}
            >
              <span className="text-xs font-bold tracking-widest uppercase text-white/80">
                Stage
              </span>
              <span className="mt-1 font-display text-5xl font-extrabold">
                0{currentStep.step}
              </span>
              <span className="mt-2 text-xs font-semibold text-white/90">
                Guided Training Flow
              </span>
            </div>
          </div>

          {/* Step Navigation Controls */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous Step</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % LEARNING_STEPS.length)
              }
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${currentStep.color} px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:opacity-95`}
            >
              <span>
                {activeIndex === LEARNING_STEPS.length - 1 ? 'Restart Preview' : 'Next Step'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

