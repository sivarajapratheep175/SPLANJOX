import React from 'react';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import { SELECTED_PROJECTS } from '../data/projectData';

export const SelectedProjectsSection: React.FC = () => (
  <section
    id="projects"
    aria-labelledby="selected-projects-heading"
    className="bg-[#F8FAFC] text-[#080F1C] py-20 sm:py-24 border-b border-slate-200"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12 sm:mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
          Selected Projects
        </p>
        <h2
          id="selected-projects-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]"
        >
          Work Built With Purpose.
        </h2>
        {SELECTED_PROJECTS.length > 0 && (
          <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
            A selection of SPLANJOX projects and work.
          </p>
        )}
      </div>

      {SELECTED_PROJECTS.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SELECTED_PROJECTS.map((project) => {
            const content = (
              <>
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                    {project.category}
                  </p>
                  <div className="mt-2 flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold text-[#080F1C]">
                      {project.name}
                    </h3>
                    {project.href && (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-5 h-5 shrink-0 text-[#64748B]"
                      />
                    )}
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </>
            );

            return (
              <article
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5 motion-reduce:transform-none motion-reduce:transition-none"
              >
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 sm:px-10 sm:py-12 text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#2563EB]">
            <BriefcaseBusiness aria-hidden="true" className="w-5 h-5" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-[#080F1C]">
            Project showcases are being prepared.
          </h3>
          <p className="mt-2 mx-auto max-w-xl text-sm sm:text-base text-[#64748B] leading-relaxed">
            Verified project details and approved screenshots will appear here
            when they are ready to share.
          </p>
        </div>
      )}
    </div>
  </section>
);
