import React from 'react';
import { Code2, Cpu, Palette } from 'lucide-react';

const FOCUS_HIGHLIGHTS = [
  {
    title: 'Build Digital Products for Startups',
    description:
      'From initial scoping to launch-ready websites, MVPs, and web applications built around real user problems.',
    icon: Code2,
  },
  {
    title: 'Software, AI & Technology Solutions',
    description:
      'Dependable backend APIs, scalable engineering practices, and practical AI automation that simplify operations.',
    icon: Cpu,
  },
  {
    title: 'Professional Creative & Design Services',
    description:
      'Clear UI/UX interfaces, brand identity systems, logos, posters, and marketing creatives that help businesses communicate.',
    icon: Palette,
  },
];

export const CompanyOverviewSection: React.FC = () => {
  return (
    <section
      id="overview"
      className="bg-white text-[#080F1C] py-16 sm:py-24 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              Company Overview
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]">
              Practical Engineering Meets Thoughtful Design.
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed">
              Originating in Sri Lanka and built with a global perspective,
              SPLANJOX is a Technology &amp; Creative Solutions Company
              committed to helping founders and businesses turn meaningful ideas
              into functional software and strong visual identities.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {FOCUS_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#2563EB]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#080F1C] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
