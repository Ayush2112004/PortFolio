import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      {project && (
        <div>
          {/* Dark wine top bar */}
          <div className="wine-panel flex items-start justify-between gap-4 px-6 py-5 sm:px-9 sm:py-7">
            <div>
              <p className="eyebrow text-[#e9ba93]">
                Project {project.index} · {project.ownershipLabel}
              </p>
              <h2
                id="project-dialog-title"
                className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1] tracking-[-0.045em] text-[#fff2dd]"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-[0.95rem] text-[#f3e0d5]">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#e9ba93]/40 text-[#fff2dd] transition-colors hover:border-[#fff2dd] hover:bg-[#fff2dd]/10"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Content body */}
          <div className="px-6 py-6 sm:px-9 sm:py-8">
            <ProjectPreview projectId={project.id} />

            {/* Key verifiable highlights */}
            <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-[#cfc2b5] py-4 sm:grid-cols-3">
              {project.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[0.72rem] tracking-[0.06em] text-[#5d4f4c] uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-serif text-[1.12rem] font-medium text-[#251b1c]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-[0.98rem] leading-[1.68] text-[#251b1c]">{project.summary}</p>

            <h3 className="mt-6 font-serif text-[1.35rem] font-normal tracking-[-0.02em] text-[#772d3e]">
              Implementation &amp; verification
            </h3>
            <ul className="mt-3 space-y-2.5 pl-5 text-[0.94rem] leading-[1.62] text-[#2f2324] list-disc">
              {project.details.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="mt-6 border-l-2 border-[#772d3e] bg-[#ebe3d6]/70 px-4 py-3">
              <p className="eyebrow text-[#772d3e]">Architecture note</p>
              <p className="mt-1.5 text-[0.9rem] leading-[1.58] text-[#2f2324]">
                {project.architectureNote}
              </p>
            </div>

            <h3 className="mt-6 font-mono text-[0.74rem] font-medium tracking-[0.08em] text-[#5d4f4c] uppercase">
              Technologies
            </h3>
            <ul className="mt-2.5 flex list-none flex-wrap gap-2 p-0">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-[#cfc2b5] bg-[#f8f4ec] px-2.5 py-1 text-[0.78rem] font-medium text-[#251b1c]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#cfc2b5] pt-5">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#772d3e] px-5 py-2.5 text-[0.9rem] font-semibold text-[#fff2dd] no-underline transition-colors hover:bg-[#5a2030]"
              >
                <span>{project.repoLabel}</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="border-0 bg-transparent p-0 text-[0.9rem] font-medium text-[#772d3e] underline underline-offset-4 hover:text-[#5a2030]"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
