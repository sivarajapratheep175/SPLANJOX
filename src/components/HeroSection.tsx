import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreExperience: () => void;
}

const CORE_PILLARS = [
  {
    step: '01',
    title: 'Startup Digital Products',
    detail: 'Helping founders turn early concepts into practical, launch-ready web and mobile MVPs.',
  },
  {
    step: '02',
    title: 'Software, AI & Technology Solutions',
    detail: 'Reliable web applications, backend APIs, and intelligent workflow automation.',
  },
  {
    step: '03',
    title: 'Creative & Brand Design Services',
    detail: 'UI/UX interfaces, brand identity systems, logos, and campaign visuals.',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onExploreExperience,
}) => {
  return (
    <section
      id="home"
      className="relative bg-[#080F1C] text-white border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#3B82F6]">
              Technology &amp; Creative Solutions · Sri Lanka
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.08]">
              Beyond Innovation. Building the Future.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              SPLANJOX helps startups, entrepreneurs, and businesses transform
              ideas into practical digital products, reliable software systems,
              and thoughtful creative design.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Let&apos;s Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreExperience}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3.5 rounded-lg border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Selected Work
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div className="flex items-center gap-4 pb-5 sm:pb-6 border-b border-white/10">
                <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-2.5 shrink-0">
                  <img
                    src="/assets/aistudio/SVG-preview_7aa9f648.png"
                    alt="SPLANJOX official S-symbol emblem"
                    width={36}
                    height={36}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-lg font-bold tracking-wide text-white">
                    SPLANJOX
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400">
                    Technology &amp; Creative Solutions Company
                  </div>
                </div>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                {CORE_PILLARS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3.5 sm:gap-4 p-3.5 rounded-xl border border-white/5 bg-white/[0.02]"
                  >
                    <span className="text-xs font-semibold text-[#3B82F6] pt-0.5 tabular-nums shrink-0">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-white">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
