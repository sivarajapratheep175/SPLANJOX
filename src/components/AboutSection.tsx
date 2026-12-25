import React from "react";
import { Compass, Linkedin, Target, Telescope } from "lucide-react";
import { OFFICIAL_FOUNDER_LINKEDIN_URL } from "../config/contactInfo";

const PILLARS = [
  {
    title: "Purpose",
    icon: Compass,
    statement:
      "Technology should solve meaningful problems and create opportunities.",
  },
  {
    title: "Mission",
    icon: Target,
    statement:
      "To transform real-world challenges into practical and accessible software solutions.",
  },
  {
    title: "Vision",
    icon: Telescope,
    statement:
      "To build a globally recognised technology company through impactful products and innovation.",
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-[#F8FAFC] text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
                About SPLANJOX
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]">
                Building Technology With Purpose.
              </h2>
            </div>

            <p className="text-base text-[#64748B] leading-relaxed">
              SPLANJOX is an independent technology and software company
              originating from Sri Lanka with a long-term global perspective.
              Today, we focus on helping startups and entrepreneurs turn early
              ideas into dependable, well-engineered digital products.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                  <img
                    src="/assets/aistudio/ProfilePic_615d4b7a.jpg"
                    alt="Sivaraja Pratheep, Founder of SPLANJOX"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold text-[#080F1C]">
                    Sivaraja Pratheep
                  </h3>
                  <p className="text-sm font-medium text-[#2563EB]">Co-Founder</p>
                </div>
                <a
                  href={OFFICIAL_FOUNDER_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Sivaraja Pratheep's LinkedIn profile"
                  title="LinkedIn profile"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0A66C2] transition-colors hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <Linkedin aria-hidden="true" className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure className="rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3 shadow-sm">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#080F1C] flex items-center justify-center p-10 sm:p-16">
                <img
                  src="/assets/aistudio/Name.png"
                  alt="SPLANJOX"
                  className="w-full max-w-[320px] sm:max-w-[380px] h-auto object-contain select-none"
                />
                {/* <video
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="SPLANJOX introduction video"
                  className="h-full w-full object-contain"
                >
                  <source src="/assets/aistudio/SPLANJO.mp4" type="video/mp4" />
                  Your browser does not support embedded videos.
                </video> */}
              </div>
            </figure>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#2563EB]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-base font-medium text-[#080F1C] leading-relaxed">
                    {pillar.statement}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
