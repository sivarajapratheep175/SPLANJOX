import React from 'react';
import { ArrowRight } from 'lucide-react';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the problem, business goals, and user requirements.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Define the technical architecture, scope, and visual direction.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Design, engineer, and thoroughly test the complete solution.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Launch cleanly with reliable handoff and ongoing support.',
  },
];

export const HowWeWorkSection: React.FC = () => {
  return (
    <section
      id="how-we-work"
      className="bg-white text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
            How We Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]">
            Discover, Plan, Build &amp; Deliver.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
            A clear, structured process from early problem discovery to final
            delivery.
          </p>
        </div>

        {/* Desktop 4-stage timeline / Mobile vertical timeline */}
        <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {/* Desktop connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-10 right-10 h-px bg-slate-200"
          />

          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.number}
              className="relative flex lg:flex-col items-start gap-4 lg:gap-5"
            >
              {/* Mobile vertical connecting line */}
              {index < PROCESS_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="sm:hidden absolute top-11 bottom-[-2rem] left-5 w-px bg-slate-200"
                />
              )}

              <div className="relative z-10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#080F1C] text-white flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
                  {step.number}
                </div>
                {index < PROCESS_STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden lg:inline-block w-4 h-4 text-[#2563EB] bg-white px-0.5 ml-auto"
                  />
                )}
              </div>

              <div className="pt-0.5 lg:pt-0">
                <h3 className="text-lg font-bold text-[#080F1C]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
