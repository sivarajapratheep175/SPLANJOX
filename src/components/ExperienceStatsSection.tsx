import React, { useEffect, useRef, useState } from 'react';
import { EXPERIENCE_STATS } from '../data/experienceData';

function AnimatedCounter({
  target,
  suffix,
  shouldAnimate,
}: {
  target: number;
  suffix: string;
  shouldAnimate: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const durationMs = 850;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, shouldAnimate]);

  return (
    <span aria-label={`${target}${suffix}`}>
      {displayValue}
      {suffix}
    </span>
  );
}

export const ExperienceStatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEnteredView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEnteredView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  return (
    <section
      ref={sectionRef}
      id="experience-stats"
      aria-label="SPLANJOX Experience Highlights"
      className="bg-[#080F1C] text-white py-16 sm:py-20 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-2">
              Actual Experience
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Grounded in Real Delivery.
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed">
            Honest milestones from our active startup collaborations and
            real-world creative engagements—presented without inflated metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCE_STATS.map((stat) => (
            <article
              key={stat.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7"
            >
              <div className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B82F6] tabular-nums shrink-0 min-w-[4.5rem]">
                <AnimatedCounter
                  target={stat.count}
                  suffix={stat.suffix}
                  shouldAnimate={hasEnteredView}
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {stat.label}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
