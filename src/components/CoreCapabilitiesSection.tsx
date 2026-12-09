import React from 'react';
import { Code2, Cpu, Palette } from 'lucide-react';

const CAPABILITIES = [
  {
    title: 'Technology & Software',
    description:
      'Responsive websites, digital products, startup MVPs, and reliable backend systems.',
    icon: Code2,
  },
  {
    title: 'AI & Automation',
    description:
      'Practical AI integrations and workflow automation built around real operational needs.',
    icon: Cpu,
  },
  {
    title: 'Creative & Design',
    description:
      'Thoughtful UI/UX, brand identity, and campaign design for growing businesses.',
    icon: Palette,
  },
];

export const CoreCapabilitiesSection: React.FC = () => (
  <section
    id="core-capabilities"
    aria-labelledby="core-capabilities-heading"
    className="bg-white text-[#080F1C] py-16 sm:py-20 border-b border-slate-200"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
          Core Capabilities
        </p>
        <h2
          id="core-capabilities-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]"
        >
          Capabilities for What&apos;s Next.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        {CAPABILITIES.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 transition-colors hover:border-blue-200"
          >
            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#2563EB]">
              <Icon aria-hidden="true" className="w-5 h-5" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#080F1C]">{title}</h3>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              {description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
