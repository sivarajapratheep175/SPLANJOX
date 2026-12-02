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
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    if (!shouldAnimate || hasCompletedRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      hasCompletedRef.current = true;
      setDisplayValue(target);
      return;
    }

    const durationMs = 1500;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(1, Math.max(0, elapsed / durationMs));
      const eased = 1 - Math.pow(1 - progress, 2);
      const nextValue = Math.min(target, Math.floor(eased * (target + 0.2)));

      setDisplayValue((prev) => (nextValue > prev ? nextValue : prev));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        hasCompletedRef.current = true;
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [target, shouldAnimate]);

  const formattedValue = String(displayValue).padStart(2, '0');
  const formattedTarget = String(target).padStart(2, '0');

  return (
    <span
      className="inline-flex items-baseline tabular-nums"
      aria-label={`${formattedTarget}${suffix}`}
    >
      <span>{formattedValue}</span>
      <span>{suffix}</span>
    </span>
  );
}

export const ExperienceStatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasTriggeredRef = useRef(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasTriggeredRef.current) return;

    let observer: IntersectionObserver | null = null;
    let rafId = 0;

    const cleanupListeners = () => {
      observer?.disconnect();
      observer = null;
      window.removeEventListener('scroll', handleVisibilityCheck);
      window.removeEventListener('resize', handleVisibilityCheck);
    };

    const triggerOnce = () => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      setHasEnteredView(true);
      cleanupListeners();
    };

    const isElementInViewport = () => {
      const rect = el.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
      return rect.top <= viewportHeight * 0.92 && rect.bottom >= 0;
    };

    const handleVisibilityCheck = () => {
      if (hasTriggeredRef.current) return;
      if (isElementInViewport()) {
        triggerOnce();
      }
    };

    if (isElementInViewport()) {
      rafId = window.requestAnimationFrame(() => {
        triggerOnce();
      });
      return () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
      };
    }

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.intersectionRatio > 0) {
              triggerOnce();
              break;
            }
          }
        },
        {
          threshold: [0, 0.1, 0.25],
          rootMargin: '0px 0px -24px 0px',
        }
      );
      observer.observe(el);
    }

    window.addEventListener('scroll', handleVisibilityCheck, { passive: true });
    window.addEventListener('resize', handleVisibilityCheck, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      cleanupListeners();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience-stats"
      aria-label="Actual Experience"
      className="bg-[#080F1C] text-white py-14 sm:py-16 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-6 sm:mb-8">
          Actual Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCE_STATS.map((stat, index) => (
            <article
              key={stat.id}
              className={`rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-7 sm:px-8 sm:py-8 flex items-center gap-5 sm:gap-7 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                index === 1 ? 'delay-150' : ''
              } ${
                hasEnteredView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3B82F6] tabular-nums shrink-0 min-w-[5.25rem] sm:min-w-[6rem]">
                <AnimatedCounter
                  target={stat.count}
                  suffix={stat.suffix}
                  shouldAnimate={hasEnteredView}
                />
              </div>
              <h3
                className={`text-lg sm:text-xl font-bold text-white transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                  index === 1 ? 'delay-200' : 'delay-75'
                } ${
                  hasEnteredView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2'
                }`}
              >
                {stat.label}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
