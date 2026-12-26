import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getProjectById, type ProjectId } from '../data/portfolio';

interface ProcessPhase {
  step: string;
  notation: string;
  phase: string;
  title: string;
  summary: string;
  evidence: string[];
  projectId: ProjectId;
}

const PHASES: ProcessPhase[] = [
  {
    step: '01',
    notation: '1. e4',
    phase: 'Opening',
    title: 'Define clear boundaries',
    summary:
      'Before writing endpoints or components, I separate concerns across frontend, API, and data layers so every responsibility has a predictable place.',
    evidence: [
      'Recalculated booking totals server-side across flights, hotels, and packages in TripSphere rather than trusting client payloads.',
      'BlogVerse cleanly splits React served by NGINX, an Express REST API, and MongoDB across three independent tiers.',
    ],
    projectId: 'tripsphere',
  },
  {
    step: '02',
    notation: '2. Nf3',
    phase: 'Middlegame',
    title: 'Verify failure paths early',
    summary:
      'Happy paths are easy to demo; reliable software handles outages, invalid tokens, and graceful shutdowns without silently corrupting state.',
    evidence: [
      '14 automated Node.js backend checks cover JWT handling, multi-night hotel pricing, and MongoDB outages.',
      'The Express API returns HTTP 503 when the database is unavailable, refuses to bind on startup failure, and closes connections cleanly on shutdown.',
    ],
    projectId: 'tripsphere',
  },
  {
    step: '03',
    notation: '3. O-O',
    phase: 'Endgame',
    title: 'Containerize and automate delivery',
    summary:
      'Reproducible builds matter as much as application code. I structure pipelines and Dockerfiles so builds, checks, and deployments run repeatably.',
    evidence: [
      'A 4-job GitHub Actions workflow builds the React frontend, runs backend checks, pushes 2 images to GHCR, and deploys to an Azure VM.',
      'BlogVerse defines 2 multi-stage Docker builds running as non-root users, accompanied by Kubernetes manifests and AWS EKS documentation.',
    ],
    projectId: 'blogverse',
  },
  {
    step: '04',
    notation: '4. Review',
    phase: 'Post-game',
    title: 'Evaluate and communicate honestly',
    summary:
      'In machine learning and engineering alike, surfacing uncertainty and keeping evaluation clean beats inflating headline metrics.',
    evidence: [
      'Kept training augmentation (rotation, shifts, zoom, flips) strictly separate from unaugmented validation preprocessing.',
      'Saved the best MobileNetV2 checkpoint by validation loss and flagged scores below 0.60 as uncertain in the Flask upload interface.',
    ],
    projectId: 'road-damage',
  },
];

interface EngineeringProcessProps {
  onOpenProject: (id: ProjectId) => void;
}

export function EngineeringProcess({ onOpenProject }: EngineeringProcessProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PHASES[activeIdx];
  const project = getProjectById(current.projectId);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="wine-panel scroll-mt-20 border-y border-[#26121b] py-16 lg:py-24"
    >
      <div className="editorial-wrap">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#e9ba93]/25 pb-8">
          <div>
            <p className="eyebrow text-[#e9ba93]">Methodology · How I work</p>
            <h2
              id="process-title"
              className="mt-2 font-serif text-[clamp(2.3rem,4.8vw,4.1rem)] font-normal leading-[0.98] tracking-[-0.05em] text-[#fff2dd]"
            >
              How I play the board.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[0.94rem] leading-[1.6] text-[#f3e0d5]">
            Four phases I follow across full-stack engineering, DevOps workflows, and applied ML —
            each illustrated with verified evidence from the repositories below.
          </p>
        </div>

        {/* Interactive 4-phase move selector */}
        <div
          role="tablist"
          aria-label="Engineering process phases"
          className="grid grid-cols-2 border-b border-[#e9ba93]/25 lg:grid-cols-4"
        >
          {PHASES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className="group relative border-0 bg-transparent px-3 py-5 text-left transition-colors hover:bg-[#fff2dd]/[0.04] sm:px-5"
              >
                {isActive && (
                  <motion.span
                    layoutId="process-active-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#e9ba93]"
                  />
                )}
                <div className="flex items-center justify-between gap-2 font-mono text-[0.72rem]">
                  <span className={isActive ? 'text-[#e9ba93]' : 'text-[#e2cbbc]/65'}>
                    {item.step} · {item.notation}
                  </span>
                </div>
                <span
                  className={`mt-2 block font-serif text-[1.4rem] leading-tight transition-colors ${
                    isActive ? 'text-[#fff2dd]' : 'text-[#f3e0d5]/70 group-hover:text-[#fff2dd]'
                  }`}
                >
                  {item.phase}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active phase detail stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-14"
          >
            <div>
              <p className="font-mono text-[0.78rem] tracking-[0.14em] text-[#e9ba93] uppercase">
                Phase {current.step} — {current.notation}
              </p>
              <h3 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.06] tracking-[-0.035em] text-[#fff2dd]">
                {current.title}
              </h3>
              <p className="mt-4 max-w-[50ch] text-[1.02rem] leading-[1.68] text-[#f3e0d5]">
                {current.summary}
              </p>

              <button
                type="button"
                onClick={() => onOpenProject(project.id)}
                className="mt-7 inline-flex items-center gap-2 border border-[#e9ba93]/60 bg-transparent px-4 py-2.5 text-[0.88rem] font-semibold text-[#fff2dd] transition-colors hover:border-[#e9ba93] hover:bg-[#e9ba93] hover:text-[#251b1c]"
              >
                <span>See in {project.title}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="border-l-2 border-[#e9ba93]/55 pl-6">
              <p className="eyebrow text-[#e9ba93]">Verified in code</p>
              <ul className="mt-4 list-none space-y-4 p-0">
                {current.evidence.map((point) => (
                  <li
                    key={point}
                    className="border-b border-[#e9ba93]/18 pb-4 text-[0.95rem] leading-[1.62] text-[#fff2dd]/92 last:border-b-0 last:pb-0"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
