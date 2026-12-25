import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface DivisionDetail {
  id: string;
  number: string;
  title: string;
  summary: string;
  projectType: string;
  services: string[];
}

const ACTIVE_DIVISIONS: DivisionDetail[] = [
  {
    id: 'technology-software',
    number: '01',
    title: 'Technology & Software',
    summary:
      'End-to-end product engineering for startups and growing organisations—from responsive websites and MVPs to resilient backend systems.',
    projectType: 'Technology & Software',
    services: [
      'Website Development',
      'Web Application Development',
      'Mobile Application Development',
      'Startup MVP Development',
      'Backend & API Development',
    ],
  },
  {
    id: 'ai-automation',
    number: '02',
    title: 'AI & Automation',
    summary:
      'Practical artificial intelligence and workflow automation built around measurable operational bottlenecks rather than hype.',
    projectType: 'AI & Automation',
    services: [
      'AI Integration',
      'AI Assistant Development',
      'Business Process Automation',
      'Intelligent Workflow Solutions',
    ],
  },
  {
    id: 'creative-design',
    number: '03',
    title: 'Creative & Design',
    summary:
      'Modern visual experiences and brand systems that help startups and businesses communicate clearly and connect with their audience.',
    projectType: 'Creative & Design',
    services: [
      'UI/UX Design',
      'Graphic Design',
      'Brand Identity Design',
      'Logo Design',
      'Posters, Flyers & Banners',
      'Social Media Design',
      'Website & App Interface Design',
    ],
  },
];

interface WhatWeDoSectionProps {
  onSelectService: (projectType: string, serviceTitle: string) => void;
}

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="what-we-do"
      aria-labelledby="services-heading"
      className="bg-[#F8FAFC] text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB] mb-3">
              Services
            </p>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C] text-balance"
            >
              Three Focused Divisions.
            </h2>
          </div>
          <p className="text-base text-[#64748B] leading-relaxed max-w-md">
            Practical software engineering, AI automation, and creative design
            built to help startups and businesses launch and grow.
          </p>
        </div>

        <div className="border-t border-slate-200 divide-y divide-slate-200">
          {ACTIVE_DIVISIONS.map((division) => (
            <article
              key={division.id}
              className="py-8 sm:py-10 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-semibold text-[#2563EB] tabular-nums shrink-0">
                      {division.number}
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-[#080F1C]">
                        {division.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
                        {division.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 lg:pt-0.5 pl-8 lg:pl-0">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2">
                    {division.services.map((service) => (
                      <li
                        key={service}
                        className="text-sm font-medium text-slate-700 leading-snug"
                      >
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 pl-8 lg:pl-0 flex items-center lg:justify-end lg:pt-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(division.projectType, division.title)
                    }
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg bg-[#080F1C] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    Enquire
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
