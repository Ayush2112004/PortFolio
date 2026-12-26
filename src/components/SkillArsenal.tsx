import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  getProjectById,
  SKILL_GROUPS,
  type PieceName,
  type ProjectId,
} from '../data/portfolio';
import { paintChessPiece } from '../lib/chessPieces';

interface DomainMeta {
  index: string;
  piece: PieceName;
  glyph: string;
  tagline: string;
  note: string;
}

const DOMAIN_META: Record<string, DomainMeta> = {
  Languages: {
    index: '01',
    piece: 'King',
    glyph: '♚',
    tagline: 'Core syntax & problem solving',
    note: 'Languages I reach for across full-stack web applications, REST services, computer vision experiments, and CS fundamentals.',
  },
  Frontend: {
    index: '02',
    piece: 'Bishop',
    glyph: '♝',
    tagline: 'Interfaces & motion',
    note: 'Responsive component architecture, editorial styling systems, accessibility, and fast, purposeful motion.',
  },
  Backend: {
    index: '03',
    piece: 'Rook',
    glyph: '♜',
    tagline: 'APIs, auth & reliability',
    note: 'Structured REST services, JWT authentication, MVC separation, and automated checks covering outages and shutdown paths.',
  },
  Databases: {
    index: '04',
    piece: 'Queen',
    glyph: '♛',
    tagline: 'Relational & document stores',
    note: 'Data modeling with both SQL/MySQL schemas and MongoDB documents managed via Mongoose.',
  },
  Cloud: {
    index: '05',
    piece: 'Knight',
    glyph: '♞',
    tagline: 'Compute, storage & identity',
    note: 'Cloud foundations across AWS core services (EC2, S3, IAM, VPC) and Microsoft Azure (AZ-900 certified).',
  },
  'DevOps & Tools': {
    index: '06',
    piece: 'Knight',
    glyph: '♞',
    tagline: 'Containers & delivery',
    note: 'Multi-stage Docker builds, GitHub Actions CI/CD pipelines, Kubernetes manifests, IaC tooling, and Linux workflows.',
  },
  'Machine Learning': {
    index: '07',
    piece: 'Pawn',
    glyph: '♟',
    tagline: 'Transfer learning & data',
    note: 'Applied computer vision with MobileNetV2 fine-tuning, separated augmentation pipelines, and scientific Python libraries.',
  },
};

/**
 * Strictly verified skill -> project mapping grounded only in the 3 listed repositories.
 */
const SKILL_PROJECTS: Record<string, ProjectId[]> = {
  Python: ['road-damage'],
  JavaScript: ['tripsphere', 'blogverse'],
  'React.js': ['tripsphere', 'blogverse'],
  HTML5: ['road-damage'],
  'Node.js': ['tripsphere', 'blogverse'],
  'Express.js': ['tripsphere', 'blogverse'],
  Flask: ['road-damage'],
  'REST APIs': ['tripsphere', 'blogverse'],
  'API Testing': ['tripsphere'],
  'JWT Authentication': ['tripsphere'],
  MongoDB: ['tripsphere', 'blogverse'],
  'Microsoft Azure': ['tripsphere'],
  Docker: ['tripsphere', 'blogverse'],
  Kubernetes: ['blogverse'],
  'GitHub Actions': ['tripsphere'],
  TensorFlow: ['road-damage'],
  Keras: ['road-damage'],
};

function WatermarkPiece({ piece }: { piece: PieceName }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (ref.current) {
      paintChessPiece(ref.current, piece);
    }
  }, [piece]);

  return (
    <canvas
      ref={ref}
      width={260}
      height={312}
      aria-hidden="true"
      className="pointer-events-none h-auto w-full select-none"
    />
  );
}

interface SkillArsenalProps {
  onOpenProject: (id: ProjectId) => void;
}

export function SkillArsenal({ onOpenProject }: SkillArsenalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const activeGroup = SKILL_GROUPS[activeIndex];
  const activeMeta = DOMAIN_META[activeGroup.category];
  const currentSkill =
    selectedSkill && activeGroup.items.includes(selectedSkill)
      ? selectedSkill
      : activeGroup.items.find((item) => (SKILL_PROJECTS[item]?.length ?? 0) > 0) ??
        activeGroup.items[0];
  const linkedProjects = SKILL_PROJECTS[currentSkill] ?? [];

  const selectDomain = (idx: number) => {
    setActiveIndex(idx);
    setSelectedSkill(null);
  };

  const stepDomain = (delta: number) => {
    const next = (activeIndex + delta + SKILL_GROUPS.length) % SKILL_GROUPS.length;
    selectDomain(next);
  };

  const totalCount = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div>
      {/* Editorial Section Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-[#772d3e]">Capabilities · Opening Repertoire</p>
          <h2
            id="skills-title"
            className="mt-2 font-serif text-[clamp(2.35rem,4.6vw,4rem)] font-normal leading-[1] tracking-[-0.05em] text-[#251b1c]"
          >
            Technical skills
          </h2>
        </div>

        <p className="max-w-[38ch] text-[0.92rem] text-[#5d4f4c]">
          {totalCount} tools organized across {SKILL_GROUPS.length} disciplines. Hover or select a
          row to inspect technologies and linked repositories.
        </p>
      </div>

      {/* Single-viewport Balanced Interactive Split */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        {/* Left: Refined Editorial Ledger Rows */}
        <div
          role="tablist"
          aria-label="Technical skill domains"
          className="flex flex-col justify-between border-t border-[#cfc2b5]"
        >
          {SKILL_GROUPS.map((group, idx) => {
            const meta = DOMAIN_META[group.category];
            const isActive = idx === activeIndex;

            return (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={() => selectDomain(idx)}
                onFocus={() => selectDomain(idx)}
                onClick={() => selectDomain(idx)}
                className="group relative flex w-full items-center justify-between gap-4 border-0 border-b border-[#cfc2b5] bg-transparent px-3 py-4 text-left transition-colors sm:px-4 sm:py-[18px]"
              >
                {/* Sliding tactile active highlight bar */}
                {isActive && (
                  <motion.span
                    layoutId="repertoire-active-row"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 border-l-[3px] border-[#772d3e] bg-[#eae0d2]"
                  />
                )}

                <div className="relative z-10 flex min-w-0 items-center gap-4">
                  <span
                    className={`w-6 shrink-0 font-mono text-[0.74rem] transition-colors ${
                      isActive ? 'text-[#772d3e]' : 'text-[#655653]'
                    }`}
                  >
                    {meta.index}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`w-7 shrink-0 text-center font-serif text-[1.45rem] leading-none transition-all duration-200 ${
                      isActive
                        ? 'scale-110 text-[#772d3e]'
                        : 'text-[#8c7a70] group-hover:scale-110 group-hover:text-[#772d3e]'
                    }`}
                  >
                    {meta.glyph}
                  </span>

                  <div className="min-w-0">
                    <span
                      className={`block font-serif text-[1.35rem] leading-[1.15] tracking-[-0.025em] transition-colors sm:text-[1.52rem] ${
                        isActive ? 'text-[#251b1c]' : 'text-[#3c2f30] group-hover:text-[#251b1c]'
                      }`}
                    >
                      {group.category}
                    </span>
                    <span className="mt-0.5 block truncate text-[0.78rem] text-[#655653]">
                      {meta.tagline}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 flex shrink-0 items-center gap-3">
                  <span className="hidden font-mono text-[0.74rem] text-[#655653] sm:inline">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className={`transition-all duration-200 ${
                      isActive
                        ? 'translate-x-0.5 text-[#772d3e] opacity-100'
                        : '-translate-x-1 text-[#655653] opacity-40 group-hover:translate-x-0 group-hover:text-[#772d3e] group-hover:opacity-100'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Single Sculpted Dark-Wine Repertoire Plate */}
        <div
          role="tabpanel"
          aria-live="polite"
          className="wine-panel flex min-h-[420px] flex-col justify-between p-7 sm:p-9 lg:p-10"
        >
          {/* Subtle illustrated chess piece watermark matching reference aesthetic */}
          <div className="pointer-events-none absolute -bottom-10 -right-8 z-[-1] w-[54%] -rotate-12 opacity-[0.12]">
            <WatermarkPiece piece={activeMeta.piece} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col"
            >
              {/* Top metadata */}
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow text-[#e9ba93]">
                  Rank {activeMeta.index} · {activeGroup.items.length} technologies
                </p>
                <span className="font-mono text-[0.72rem] text-[#e9ba93]/80">
                  {activeMeta.index} / {String(SKILL_GROUPS.length).padStart(2, '0')}
                </span>
              </div>

              {/* Domain Title & description */}
              <h3 className="mt-4 font-serif text-[clamp(2.3rem,4vw,3.35rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#fff2dd]">
                {activeGroup.category}
              </h3>

              <p className="mt-3 max-w-[40ch] text-[0.94rem] leading-[1.6] text-[#f3e0d5]">
                {activeMeta.note}
              </p>

              {/* Interactive Skill Chips */}
              <div className="mt-7 flex flex-wrap gap-2">
                {activeGroup.items.map((skill) => {
                  const isSelected = skill === currentSkill;
                  const hasRepo = (SKILL_PROJECTS[skill]?.length ?? 0) > 0;
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={isSelected}
                      onMouseEnter={() => setSelectedSkill(skill)}
                      onFocus={() => setSelectedSkill(skill)}
                      onClick={() => setSelectedSkill(skill)}
                      className={[
                        'inline-flex items-center gap-2 border px-3.5 py-2 text-[0.86rem] font-medium transition-all duration-150',
                        isSelected
                          ? 'border-[#f6ddab] bg-[#f4efe6] text-[#251b1c] shadow-[0_6px_18px_rgba(18,6,12,0.28)]'
                          : 'border-[#e9ba93]/35 bg-[#2a1520]/55 text-[#fff2dd] hover:border-[#e9ba93] hover:bg-[#772d3e]/70',
                      ].join(' ')}
                    >
                      <span>{skill}</span>
                      {hasRepo && (
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected ? 'bg-[#772d3e]' : 'bg-[#e9ba93]'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Clean single-line project connection readout */}
              <div className="mt-auto pt-8">
                <div className="border-t border-[#e9ba93]/25 pt-4">
                  <p className="font-mono text-[0.7rem] tracking-[0.1em] text-[#e9ba93] uppercase">
                    Selected: {currentSkill}
                  </p>

                  {linkedProjects.length > 0 ? (
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                      {linkedProjects.map((pid) => {
                        const project = getProjectById(pid);
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => onOpenProject(pid)}
                            className="inline-flex items-center gap-1.5 border-0 border-b border-[#e9ba93]/70 bg-transparent pb-0.5 font-serif text-[1.12rem] text-[#fff2dd] transition-colors hover:border-[#fff2dd] hover:text-[#e9ba93]"
                          >
                            <span>{project.title}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-2 text-[0.86rem] text-[#f3e0d5]/85">
                      Part of my core engineering toolkit across coursework and practice.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Subtle plate stepper controls */}
          <div className="mt-6 flex items-center justify-between border-t border-[#e9ba93]/20 pt-3.5 text-[0.78rem]">
            <button
              type="button"
              onClick={() => stepDomain(-1)}
              className="inline-flex items-center gap-1.5 border-0 bg-transparent p-0 font-mono text-[0.74rem] text-[#e2cbbc] transition-colors hover:text-[#fff2dd]"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Previous</span>
            </button>

            <span className="font-mono text-[0.68rem] text-[#e9ba93]/75">
              Dot = used in featured repo
            </span>

            <button
              type="button"
              onClick={() => stepDomain(1)}
              className="inline-flex items-center gap-1.5 border-0 bg-transparent p-0 font-mono text-[0.74rem] text-[#e2cbbc] transition-colors hover:text-[#fff2dd]"
            >
              <span>Next</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
