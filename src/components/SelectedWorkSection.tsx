import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Eye,
  Layers,
  Palette,
  Rocket,
  X,
} from 'lucide-react';
import {
  DESIGN_PROJECTS,
  STARTUP_PROJECTS,
  type DesignProject,
  type StartupProject,
} from '../data/experienceData';

interface SelectedWorkSectionProps {
  onDiscussProject: (projectType: string, subject: string) => void;
}

type ModalItem =
  | { kind: 'startup'; item: StartupProject }
  | { kind: 'design'; item: DesignProject };

function StartupPreviewVisual({
  project,
  index,
}: {
  project: StartupProject;
  index: number;
}) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={project.screenshotAlt || `${project.name} screenshot`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="w-full h-full bg-[#080F1C] p-5 flex flex-col justify-between text-white select-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
        </div>
        <span className="text-[11px] font-medium text-[#3B82F6] tracking-wide">
          Startup {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="space-y-2.5 my-auto py-3">
        <div className="h-2.5 w-2/3 rounded bg-white/20" />
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04]" />
          <div className="h-10 rounded-lg border border-white/10 bg-[#2563EB]/25" />
          <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04]" />
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>{project.roleLabel}</span>
        <span>{project.technologies.slice(0, 2).join(' · ')}</span>
      </div>
    </div>
  );
}

function DesignPreviewVisual({ project }: { project: DesignProject }) {
  if (project.previewImage) {
    return (
      <img
        src={project.previewImage}
        alt={project.previewAlt || `${project.title} preview`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  if (project.category === 'Brand Identity') {
    return (
      <div className="w-full h-full bg-[#080F1C] p-5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Brand System</span>
          <span className="text-[#3B82F6]">Identity</span>
        </div>
        <div className="grid grid-cols-4 gap-2 my-auto">
          <div className="h-12 rounded-lg bg-[#080F1C] border border-white/20" />
          <div className="h-12 rounded-lg bg-[#2563EB]" />
          <div className="h-12 rounded-lg bg-[#3B82F6]" />
          <div className="h-12 rounded-lg bg-[#F8FAFC]" />
        </div>
        <div className="text-[11px] text-slate-300 font-medium">
          Mark · Typography · Palette
        </div>
      </div>
    );
  }

  if (project.category === 'Web Design') {
    return (
      <div className="w-full h-full bg-slate-100 p-4 flex flex-col gap-2.5">
        <div className="h-3 w-full rounded bg-white border border-slate-200 flex items-center px-2 gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
        </div>
        <div className="flex-1 rounded-lg bg-white border border-slate-200 p-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="h-2.5 w-3/4 rounded bg-[#080F1C]" />
            <div className="h-2 w-1/2 rounded bg-slate-200" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-8 rounded bg-[#2563EB]/15 border border-[#2563EB]/30" />
            <div className="h-8 rounded bg-slate-100 border border-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (project.category === 'Graphic Design') {
    return (
      <div className="w-full h-full bg-[#080F1C] p-5 flex items-center justify-center">
        <div className="w-28 h-32 rounded-lg bg-white p-3 flex flex-col justify-between shadow-sm">
          <div className="h-10 rounded bg-[#2563EB]" />
          <div className="space-y-1">
            <div className="h-2 w-full rounded bg-[#080F1C]" />
            <div className="h-1.5 w-2/3 rounded bg-slate-300" />
          </div>
          <div className="h-2 w-1/2 rounded bg-[#3B82F6]" />
        </div>
      </div>
    );
  }

  if (project.category === 'Social Media Design') {
    return (
      <div className="w-full h-full bg-slate-100 p-5 flex items-center justify-center gap-3">
        <div className="w-20 h-20 rounded-lg bg-[#080F1C] p-2.5 flex flex-col justify-between">
          <div className="w-4 h-4 rounded bg-[#2563EB]" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-white/80" />
            <div className="h-1.5 w-2/3 rounded bg-white/40" />
          </div>
        </div>
        <div className="w-20 h-20 rounded-lg bg-white border border-slate-200 p-2.5 flex flex-col justify-between">
          <div className="w-4 h-4 rounded bg-[#3B82F6]" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-[#080F1C]" />
            <div className="h-1.5 w-2/3 rounded bg-slate-300" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-100 p-4 flex items-center justify-center gap-3">
      <div className="w-16 h-28 rounded-xl bg-[#080F1C] p-2 flex flex-col justify-between">
        <div className="h-2 w-8 rounded bg-white/30 mx-auto" />
        <div className="space-y-1.5">
          <div className="h-6 rounded bg-[#2563EB]" />
          <div className="h-4 rounded bg-white/15" />
        </div>
      </div>
      <div className="w-28 h-24 rounded-xl bg-white border border-slate-200 p-2.5 flex flex-col justify-between">
        <div className="h-2 w-1/2 rounded bg-[#080F1C]" />
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-8 rounded bg-slate-100" />
          <div className="h-8 rounded bg-[#2563EB]/15" />
        </div>
      </div>
    </div>
  );
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onDiscussProject,
}) => {
  const [activeModal, setActiveModal] = useState<ModalItem | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activeModal) return;

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveModal(null);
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
      prevFocusRef.current?.focus();
    };
  }, [activeModal]);

  return (
    <section
      id="experience"
      className="bg-[#F8FAFC] text-[#080F1C] py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
            Selected Work · Our Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#080F1C]">
            Startup Collaborations &amp; Design Work.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed">
            A transparent overview of our {STARTUP_PROJECTS.length}+ startup
            contributions and {DESIGN_PROJECTS.length}+ completed real-world
            design projects.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2.5">
              <Rocket className="w-4 h-4 text-[#2563EB]" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#080F1C]">
                Startup Projects
              </h3>
            </div>
            <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
              {String(STARTUP_PROJECTS.length).padStart(2, '0')} Supported
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {STARTUP_PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200">
                    <StartupPreviewVisual project={project} index={index} />
                  </div>

                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#2563EB]">
                        {project.roleLabel}
                      </span>
                      <span className="text-xs text-[#64748B]">
                        {project.statusNote}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-[#080F1C]">
                      {project.name}
                    </h4>

                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="space-y-3 pt-2 text-sm">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                          Problem Solved
                        </p>
                        <p className="text-[#64748B] leading-relaxed">
                          {project.problemSolved}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                          SPLANJOX Contribution
                        </p>
                        <p className="text-slate-700 leading-relaxed">
                          {project.contribution}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-5 border-t border-slate-100 space-y-4">
                  <p className="text-xs font-medium text-[#64748B]">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveModal({ kind: 'startup', item: project })
                      }
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-semibold text-[#2563EB] hover:text-[#080F1C] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      View Project Breakdown
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-slate-700 hover:text-[#080F1C] transition-colors"
                      >
                        Live Project
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2.5">
              <Palette className="w-4 h-4 text-[#2563EB]" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#080F1C]">
                Creative &amp; Design Projects
              </h3>
            </div>
            <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
              {String(DESIGN_PROJECTS.length).padStart(2, '0')} Completed
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESIGN_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200">
                    <DesignPreviewVisual project={project} />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#2563EB]">
                        {project.category}
                      </span>
                      {project.clientOrOrganisation && (
                        <span className="text-[#64748B] truncate">
                          {project.clientOrOrganisation}
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-bold text-[#080F1C]">
                      {project.title}
                    </h4>

                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 space-y-3">
                  <p className="text-xs font-medium text-[#64748B]">
                    {project.tools.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveModal({ kind: 'design', item: project })
                    }
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-semibold text-[#2563EB] hover:text-[#080F1C] transition-colors cursor-pointer"
                  >
                    Preview Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}

            <article className="flex flex-col justify-between rounded-2xl border border-[#080F1C] bg-[#080F1C] text-white p-6 sm:p-7">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#3B82F6]">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold text-white leading-snug">
                  Need Design or Product Support?
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Whether you are launching an MVP or refreshing your brand
                  identity, let&apos;s plan the right visual and technical
                  approach together.
                </p>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() =>
                    onDiscussProject(
                      'Creative & Design',
                      'Brand Identity, UI/UX, or Design Project'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Let&apos;s Discuss Your Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080F1C]/70 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="experience-modal-title"
        >
          <div
            ref={dialogRef}
            className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-5 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {activeModal.kind === 'startup'
                    ? activeModal.item.roleLabel
                    : activeModal.item.category}
                </p>
                <h3
                  id="experience-modal-title"
                  className="text-xl font-bold text-[#080F1C] mt-1"
                >
                  {activeModal.kind === 'startup'
                    ? activeModal.item.name
                    : activeModal.item.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-11 h-11 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#080F1C] hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-6 space-y-5 text-sm">
              {activeModal.kind === 'startup' ? (
                <>
                  <p className="text-[#64748B] leading-relaxed">
                    {activeModal.item.description}
                  </p>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#080F1C] mb-1.5">
                      Problem Solved
                    </h4>
                    <p className="text-[#64748B] leading-relaxed">
                      {activeModal.item.problemSolved}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#080F1C] mb-1.5">
                      SPLANJOX Contribution
                    </h4>
                    <p className="text-slate-700 leading-relaxed">
                      {activeModal.item.contribution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#080F1C] mb-1.5">
                      Technologies Used
                    </h4>
                    <p className="text-[#64748B]">
                      {activeModal.item.technologies.join(' · ')}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200">
                    <DesignPreviewVisual project={activeModal.item} />
                  </div>
                  <p className="text-[#64748B] leading-relaxed">
                    {activeModal.item.description}
                  </p>
                  {activeModal.item.clientOrOrganisation && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#080F1C] mb-1">
                        Engagement Scope
                      </h4>
                      <p className="text-[#64748B]">
                        {activeModal.item.clientOrOrganisation}
                      </p>
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#080F1C] mb-1">
                      Tools Used
                    </h4>
                    <p className="text-[#64748B]">
                      {activeModal.item.tools.join(' · ')}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium text-[#64748B] hover:text-[#080F1C] transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = activeModal;
                  setActiveModal(null);
                  if (chosen.kind === 'startup') {
                    onDiscussProject('Startup MVP', chosen.item.name);
                  } else {
                    onDiscussProject('Creative & Design', chosen.item.title);
                  }
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Discuss Similar Project
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
