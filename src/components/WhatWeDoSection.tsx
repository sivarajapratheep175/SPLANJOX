import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Code2, Cpu, Palette, X } from 'lucide-react';

interface DivisionDetail {
  id: string;
  number: string;
  title: string;
  summary: string;
  projectType: string;
  icon: React.ComponentType<{ className?: string }>;
  services: string[];
  deliverables: string[];
}

const ACTIVE_DIVISIONS: DivisionDetail[] = [
  {
    id: 'technology-software',
    number: '01',
    title: 'Technology & Software',
    summary:
      'End-to-end product engineering for startups and growing organisations—from responsive websites and MVPs to resilient backend systems.',
    projectType: 'Technology & Software',
    icon: Code2,
    services: [
      'Website Development',
      'Web Application Development',
      'Mobile Application Development',
      'Startup MVP Development',
      'Backend & API Development',
    ],
    deliverables: [
      'Structured technical scoping & architecture plan',
      'Clean, maintainable TypeScript / React / Node.js codebases',
      'Responsive interfaces verified across mobile and desktop',
      'Deployment setup, documentation & post-launch support',
    ],
  },
  {
    id: 'ai-automation',
    number: '02',
    title: 'AI & Automation',
    summary:
      'Practical artificial intelligence and workflow automation built around measurable operational bottlenecks rather than hype.',
    projectType: 'AI & Automation',
    icon: Cpu,
    services: [
      'AI Integration',
      'AI Assistant Development',
      'Business Process Automation',
      'Intelligent Workflow Solutions',
    ],
    deliverables: [
      'Pragmatic feasibility review before build',
      'Secure server-side AI API and webhook integrations',
      'Structured validation, guardrails & reliable fallbacks',
      'Clear operational handoff & maintainability guide',
    ],
  },
  {
    id: 'creative-design',
    number: '03',
    title: 'Creative & Design',
    summary:
      'Modern visual experiences and brand systems that help startups and businesses communicate clearly and connect with their audience.',
    projectType: 'Creative & Design',
    icon: Palette,
    services: [
      'UI/UX Design',
      'Graphic Design',
      'Brand Identity Design',
      'Logo Design',
      'Posters, Flyers & Banners',
      'Social Media Design',
      'Website & App Interface Design',
    ],
    deliverables: [
      'User-friendly web & mobile interface designs',
      'Consistent brand marks, colour systems & typography guides',
      'Print-ready & digital campaign creatives',
      'Developer-ready design assets and layouts',
    ],
  },
];

interface WhatWeDoSectionProps {
  onSelectService: (projectType: string, serviceTitle: string) => void;
}

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({
  onSelectService,
}) => {
  const [selectedDivision, setSelectedDivision] = useState<DivisionDetail | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selectedDivision) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedDivision(null);
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedDivision]);

  return (
    <section
      id="what-we-do"
      className="bg-[#F8FAFC] text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
            Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]">
            Technology, AI &amp; Creative Solutions.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
            Practical software engineering, AI automation, and creative design
            services built to help startups and businesses launch and grow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {ACTIVE_DIVISIONS.map((division) => {
            const Icon = division.icon;
            return (
              <article
                key={division.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#2563EB]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                      {division.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#080F1C] mb-3">
                    {division.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mb-6">
                    {division.summary}
                  </p>

                  <ul className="space-y-2.5 border-t border-slate-100 pt-5 mb-8">
                    {division.services.map((service) => (
                      <li
                        key={service}
                        className="text-sm text-slate-700 flex items-start gap-2.5"
                      >
                        <span className="text-[#2563EB] font-semibold leading-5">
                          —
                        </span>
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDivision(division)}
                    className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-[#2563EB] hover:text-[#080F1C] rounded transition-colors cursor-pointer py-1"
                  >
                    Division Details
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(division.projectType, division.title)
                    }
                    className="text-xs font-semibold text-[#64748B] hover:text-[#080F1C] transition-colors cursor-pointer py-1"
                  >
                    Enquire
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedDivision && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080F1C]/70 backdrop-blur-sm"
          onClick={() => setSelectedDivision(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div
            ref={dialogRef}
            className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-5 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Division {selectedDivision.number}
                </p>
                <h3
                  id="service-modal-title"
                  className="text-xl font-bold text-[#080F1C] mt-1"
                >
                  {selectedDivision.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedDivision(null)}
                className="w-11 h-11 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#080F1C] hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close division details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-6 space-y-6">
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                {selectedDivision.summary}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#080F1C] mb-3">
                  Services Offered
                </h4>
                <ul className="space-y-2">
                  {selectedDivision.services.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-700 flex items-start gap-2.5"
                    >
                      <span className="text-[#2563EB] font-semibold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#080F1C] mb-3">
                  What You Receive
                </h4>
                <ul className="space-y-2">
                  {selectedDivision.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-700 flex items-start gap-2.5"
                    >
                      <span className="text-[#2563EB] font-semibold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedDivision(null)}
                className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium text-[#64748B] hover:text-[#080F1C] transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = selectedDivision;
                  setSelectedDivision(null);
                  onSelectService(chosen.projectType, chosen.title);
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Discuss {selectedDivision.title}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
