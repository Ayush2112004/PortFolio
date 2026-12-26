import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectId } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectsProps {
  onOpenProject: (id: ProjectId) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="editorial-wrap scroll-mt-24 border-t border-[#cfc2b5] py-14 lg:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-[#772d3e]">Selected work</p>
          <h2
            id="projects-title"
            className="mt-2 font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[0.98] tracking-[-0.055em] text-[#251b1c]"
          >
            Projects
          </h2>
        </div>
        <p className="max-w-[38ch] text-[0.92rem] text-[#5d4f4c]">
          Three repositories documented strictly from verifiable code, workflows, and tests. No
          fabricated live links or unmeasured claims.
        </p>
      </div>

      <div className="space-y-8">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 border border-[#cfc2b5] bg-[#f8f4ec]/65 p-5 transition-colors hover:border-[#b9a899] hover:bg-[#f8f4ec] sm:p-7 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-9"
          >
            {/* Original SVG Architectural Plate */}
            <div className="min-w-0">
              <ProjectPreview projectId={project.id} compact />
            </div>

            {/* Project Editorial Copy */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-[0.78rem] font-medium text-[#772d3e]">
                  {project.index}
                </span>
                <span className="h-px w-4 bg-[#cfc2b5]" aria-hidden="true" />
                <span className="eyebrow text-[#772d3e]">{project.category}</span>
              </div>

              <h3 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.08] tracking-[-0.04em] text-[#251b1c]">
                {project.title}
              </h3>

              <p className="mt-1 text-[0.88rem] font-medium text-[#5d4f4c]">
                {project.subtitle} · {project.ownershipLabel}
              </p>

              <p className="mt-4 max-w-[58ch] text-[0.95rem] leading-[1.64] text-[#2e2223]">
                {project.summary}
              </p>

              {/* Verifiable highlights strip */}
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#cfc2b5]/80 pt-3.5 text-[0.82rem]">
                {project.highlights.map((h) => (
                  <div key={h.label}>
                    <span className="text-[#5d4f4c]">{h.label}: </span>
                    <span className="font-semibold text-[#251b1c]">{h.value}</span>
                  </div>
                ))}
              </div>

              {/* Stack pills */}
              <ul className="mt-4 flex list-none flex-wrap gap-1.5 p-0" aria-label={`${project.title} technologies`}>
                {project.stack.slice(0, 7).map((tech) => (
                  <li
                    key={tech}
                    className="border border-[#cfc2b5] bg-[#f4efe6] px-2 py-0.5 font-mono text-[0.72rem] text-[#2f2324]"
                  >
                    {tech}
                  </li>
                ))}
                {project.stack.length > 7 && (
                  <li className="px-1.5 py-0.5 font-mono text-[0.72rem] text-[#5d4f4c]">
                    +{project.stack.length - 7} more
                  </li>
                )}
              </ul>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                  className="inline-flex items-center gap-1.5 border border-[#772d3e] bg-[#772d3e] px-4 py-2 text-[0.86rem] font-semibold text-[#fff2dd] transition-colors hover:bg-[#5a2030]"
                >
                  <span>Read case study</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#772d3e] no-underline hover:underline"
                >
                  <span>{project.repoLabel}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
