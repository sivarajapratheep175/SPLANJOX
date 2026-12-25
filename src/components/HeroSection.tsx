import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreOurWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onExploreOurWork,
}) => {
  return (
    <section
      id="home"
      className="relative bg-[#080F1C] text-white border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="max-w-4xl space-y-6 sm:space-y-7">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#3B82F6]">
            Technology &amp; Creative Solutions
          </p>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.08]">
            Turning Ideas Into Digital Solutions.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            We help startups, entrepreneurs, and businesses transform ideas into
            practical digital products, reliable software systems, and
            thoughtful creative design.
          </p>

          {/* <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a Project
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onExploreOurWork}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3.5 rounded-lg border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Our Work
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
};
