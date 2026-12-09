import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays, Quote } from 'lucide-react';
import {
  COMPANY_UPDATES,
  TESTIMONIALS,
  VERIFIED_PARTNERS,
} from '../data/homepageContent';

function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`homepage-scroll-reveal transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  label,
  title,
  description,
  headingId,
}: {
  label: string;
  title: string;
  description?: string;
  headingId: string;
}) {
  return (
    <div className="max-w-2xl mb-12 sm:mb-14">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
        {label}
      </p>
      <h2
        id={headingId}
        className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

function InfiniteMarquee<T extends { id: string }>({
  items,
  label,
  direction,
  speed,
  renderCard,
}: {
  items: readonly T[];
  label: string;
  direction: 'left' | 'right';
  speed: number;
  renderCard: (item: T) => React.ReactNode;
}) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const [copies, setCopies] = useState(1);
  const [animationDuration, setAnimationDuration] = useState(0);
  const [isMeasured, setIsMeasured] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const measure = measureRef.current;
    if (!viewport || !measure || items.length === 0) return;

    const updateCopies = () => {
      const viewportWidth = viewport.clientWidth;
      const itemGroupWidth = measure.getBoundingClientRect().width;
      if (viewportWidth <= 0 || itemGroupWidth <= 0) return;

      const nextCopies = Math.max(1, Math.ceil(viewportWidth / itemGroupWidth));
      setCopies(nextCopies);
      setAnimationDuration((itemGroupWidth * nextCopies) / speed);
      setIsMeasured(true);
    };

    updateCopies();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateCopies);
      observer.observe(viewport);
      observer.observe(measure);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateCopies);
    return () => window.removeEventListener('resize', updateCopies);
  }, [items.length, speed]);

  const renderItem = (item: T, key: string, copyIndex = 0) => (
    <div
      key={key}
      className="homepage-marquee-item shrink-0"
      data-marquee-copy={copyIndex}
    >
      {renderCard(item)}
    </div>
  );

  return (
    <div ref={viewportRef} className="homepage-marquee relative">
      <div role="list" aria-label={label} className="sr-only">
        {items.map((item) => (
          <div role="listitem" key={`accessible-${item.id}`}>
            {renderCard(item)}
          </div>
        ))}
      </div>

      <div
        ref={measureRef}
        aria-hidden="true"
        className="homepage-marquee-measure"
      >
        {items.map((item) => renderItem(item, `measure-${item.id}`))}
      </div>

      <div
        aria-hidden="true"
        className={`homepage-marquee-track homepage-marquee-track--${direction} ${
          isMeasured ? '' : 'homepage-marquee-track--waiting'
        }`}
        style={{ animationDuration: `${animationDuration}s` }}
      >
        {[0, 1].map((groupIndex) => (
          <div className="homepage-marquee-group" key={groupIndex}>
            {Array.from({ length: copies }, (_, copyIndex) =>
              items.map((item) =>
                renderItem(
                  item,
                  `group-${groupIndex}-${copyIndex}-${item.id}`,
                  copyIndex
                )
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export const UserFeedbackSection: React.FC = () => (
  <section
    id="feedback"
    aria-labelledby="feedback-heading"
    className="homepage-marquee-section bg-white text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        label="WHAT PEOPLE SAY"
        title="Feedback That Matters."
        description="Testimonials are placeholders until verified customer feedback is available."
        headingId="feedback-heading"
      />

      <InfiniteMarquee
        items={TESTIMONIALS.slice(0, 3)}
        label="Customer feedback"
        direction="left"
        speed={36}
        renderCard={(testimonial) => (
          <article className="homepage-marquee-card homepage-interactive-card h-full w-[min(82vw,360px)] min-h-64 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 transition-all duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5 motion-reduce:transform-none motion-reduce:transition-none">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#2563EB]">
                {testimonial.profileImage ? (
                  <img
                    src={testimonial.profileImage}
                    alt={`${testimonial.name} profile`}
                    className="w-full h-full rounded-xl object-cover"
                  />
                ) : (
                  <Quote aria-hidden="true" className="w-5 h-5" />
                )}
              </div>
              {testimonial.isPlaceholder && (
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                  Placeholder
                </span>
              )}
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed min-h-14">
              “{testimonial.feedback}”
            </p>

            <div className="mt-7 border-t border-slate-100 pt-5">
              <p className="text-sm font-bold text-[#080F1C]">
                {testimonial.name}
              </p>
              <p className="mt-1 text-sm text-[#64748B]">
                {testimonial.role} · {testimonial.company}
              </p>
            </div>
          </article>
        )}
      />
    </div>
  </section>
);

const CATEGORY_STYLES = {
  NEW: 'bg-blue-50 text-blue-700',
  UPDATE: 'bg-slate-100 text-slate-700',
  'COMING SOON': 'bg-amber-50 text-amber-700',
} as const;

export const LatestUpdatesSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const updates = showAll ? COMPANY_UPDATES : COMPANY_UPDATES.slice(0, 2);

  return (
    <section
      id="updates"
      aria-labelledby="updates-heading"
      className="homepage-marquee-section bg-[#F8FAFC] text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="LATEST UPDATES"
          title="What's New at SPLANJOX?"
          description="The entries shown are placeholders; company announcements will be added when confirmed."
          headingId="updates-heading"
        />

        <div id="updates-list">
          <InfiniteMarquee
            key={updates.length}
            items={updates}
            label="Latest company updates"
            direction="right"
            speed={40}
            renderCard={(update) => (
              <article className="homepage-marquee-card homepage-interactive-card h-full w-[min(82vw,360px)] min-h-56 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5 motion-reduce:transform-none motion-reduce:transition-none">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wider ${CATEGORY_STYLES[update.category]}`}
                  >
                    {update.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                    <CalendarDays aria-hidden="true" className="w-3.5 h-3.5" />
                    {update.publicationDate
                      ? new Date(`${update.publicationDate}T00:00:00`).toLocaleDateString(
                          'en',
                          { day: 'numeric', month: 'short', year: 'numeric' }
                        )
                      : 'Date to be announced'}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#080F1C]">
                  {update.title}
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  {update.description}
                </p>
                {update.isPlaceholder && (
                  <p className="mt-4 text-xs font-medium text-slate-500">
                    Placeholder update
                  </p>
                )}
              </article>
            )}
          />
        </div>

        {COMPANY_UPDATES.length > 2 && (
          <div className="mt-8">
            <a
              href="#updates-list"
              onClick={() => setShowAll((current) => !current)}
              aria-expanded={showAll}
              aria-controls="updates-list"
              className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-[#2563EB] hover:text-[#080F1C] transition-colors"
            >
              {showAll ? 'Show Fewer Updates' : 'View All Updates'}
              <ArrowRight
                aria-hidden="true"
                className={`w-4 h-4 transition-transform ${
                  showAll ? 'rotate-180' : ''
                }`}
              />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export const OurPartnersSection: React.FC = () => {
  const partners = VERIFIED_PARTNERS.filter((partner) => partner.verified);
  if (partners.length === 0) return null;

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="bg-white text-[#080F1C] py-16 sm:py-20 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="OUR PARTNERS"
          title="Building Together."
          headingId="partners-heading"
        />
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {partners.map((partner, index) => {
            const logo = (
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="homepage-partner-logo max-h-12 max-w-40 object-contain grayscale transition-all duration-300 hover:grayscale-0 motion-reduce:transition-none"
                loading="lazy"
              />
            );

            return (
              <ScrollReveal key={partner.id} delay={index * 75}>
                {partner.website ? (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg p-2 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {logo}
                  </a>
                ) : (
                  <div
                    className="inline-flex rounded-lg p-2 opacity-70 transition-opacity hover:opacity-100"
                  >
                    {logo}
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
