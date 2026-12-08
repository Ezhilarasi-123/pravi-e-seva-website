import { WHY_CHOOSE_FEATURES, WHO_CAN_JOIN } from '../data/siteData';
import { DynamicIcon } from './IconBadge';
import { Reveal } from './Reveal';

export function BenefitsAndAudience() {
  return (
    <>
      {/* Why Choose Us / Benefits */}
      <section
        id="benefits"
        className="relative bg-gradient-to-b from-white via-indigo-50/35 to-slate-50 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-bold tracking-wider text-emerald-700 uppercase">
              Why Choose Us
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Course Highlights &amp;{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Learner Benefits
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Focused on clarity, real-world demonstrations, and supportive instruction from start
              to completion.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 70}>
                <div className="group h-full rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl">
                  <div
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                  >
                    <DynamicIcon name={feature.iconName} className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Join */}
      <section className="relative bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-1.5 text-xs font-bold tracking-wider text-pink-700 uppercase">
              Who Can Join
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Built for Every{' '}
              <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Aspiring Learner
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Whether you are starting fresh, studying in college, or planning an independent
              digital service venture, you are welcome here.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHO_CAN_JOIN.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 80} className="flex">
                <div
                  className={`group flex w-full flex-col justify-between rounded-3xl border border-slate-200/80 ${card.bgSoft} p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl`}
                >
                  <div>
                    <div
                      className={`mb-5 inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <DynamicIcon name={card.iconName} className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-block w-fit rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-xs">
                    {card.tag}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
