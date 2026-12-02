import React from 'react';
import {
  ArrowRight,
  Compass,
  Image,
  Layout,
  Palette,
  PenTool,
  Share2,
} from 'lucide-react';

interface CreativeDesignSectionProps {
  onSelectDesignService: (serviceTitle?: string) => void;
}

const DESIGN_SERVICES = [
  {
    number: '01',
    title: 'UI/UX Design',
    description: 'User-friendly website and mobile application interfaces.',
    icon: Layout,
  },
  {
    number: '02',
    title: 'Graphic Design',
    description: 'Posters, flyers, banners and promotional materials.',
    icon: Image,
  },
  {
    number: '03',
    title: 'Brand Identity',
    description: 'Logo design, colour systems and brand guidelines.',
    icon: Palette,
  },
  {
    number: '04',
    title: 'Social Media Design',
    description: 'Professional social media posts and marketing creatives.',
    icon: Share2,
  },
  {
    number: '05',
    title: 'Web Design',
    description: 'Modern, responsive and visually engaging website layouts.',
    icon: PenTool,
  },
];

export const CreativeDesignSection: React.FC<CreativeDesignSectionProps> = ({
  onSelectDesignService,
}) => {
  return (
    <section
      id="creative-design"
      className="bg-[#F8FAFC] text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
            Creative &amp; Design
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]">
            Creative ideas. Thoughtful design. Stronger brands.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
            We create modern visual experiences that help businesses communicate
            clearly, build their identity, and connect with their audience.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#080F1C]">
            Our Services
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESIGN_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#2563EB]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-[#080F1C] mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectDesignService(service.title)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-semibold text-[#2563EB] hover:text-[#080F1C] rounded transition-colors cursor-pointer"
                  >
                    Inquire about {service.title}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}

          <article className="flex flex-col justify-between rounded-2xl border border-[#080F1C] bg-[#080F1C] text-white p-6 sm:p-7">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#3B82F6]">
                <Compass className="w-5 h-5" />
              </div>

              <h4 className="text-xl font-bold text-white leading-snug">
                Let&apos;s create something meaningful.
              </h4>

              <p className="text-sm text-slate-300 leading-relaxed">
                Need visual design support for a new startup launch, brand
                refresh, or digital product? Share what you&apos;re building.
              </p>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onSelectDesignService()}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start a Design Project
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
