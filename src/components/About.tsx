import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { PROFILE, type PieceName } from '../data/portfolio';

const AboutPieceScene = lazy(() =>
  import('./three/AboutPieceScene').then((m) => ({ default: m.AboutPieceScene }))
);

interface AboutProps {
  activePiece: PieceName;
}

export function About({ activePiece }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="editorial-wrap scroll-mt-24 border-t border-[#cfc2b5] py-14 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-center lg:gap-14">
        {/* Chess-inspired 3D sculpted plate instead of a fabricated portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="wine-panel flex flex-col justify-between p-6 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#e9ba93]/25 pb-3">
            <span className="font-mono text-[0.72rem] tracking-[0.14em] text-[#e9ba93] uppercase">
              Monogram · {PROFILE.shortMark}
            </span>
            <span className="font-mono text-[0.72rem] text-[#f3e0d5]/80">
              Study: {activePiece}
            </span>
          </div>

          <Suspense
            fallback={
              <div className="flex h-[270px] items-center justify-center font-serif text-7xl text-[#e9ba93]/40">
                ♞
              </div>
            }
          >
            <AboutPieceScene pieceName={activePiece} />
          </Suspense>

          <div className="border-t border-[#e9ba93]/25 pt-3.5">
            <p className="font-serif text-[1.15rem] italic text-[#fff2dd]">
              “Think several moves ahead, then keep every piece honest.”
            </p>
            <p className="mt-1 font-mono text-[0.7rem] tracking-[0.08em] text-[#e9ba93]/80 uppercase">
              {PROFILE.education.institution} · {PROFILE.education.period}
            </p>
          </div>
        </motion.div>

        {/* Editorial First-Person Biography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow text-[#772d3e]">About</p>
          <h2
            id="about-title"
            className="mt-2 font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-[1] tracking-[-0.055em] text-[#251b1c]"
          >
            Engineering with deliberate structure.
          </h2>

          <p className="mt-6 max-w-[56ch] font-serif text-[1.22rem] leading-[1.48] text-[#251b1c]">
            {PROFILE.aboutLead}
          </p>

          <div className="mt-5 space-y-4 text-[0.98rem] leading-[1.7] text-[#3a2d2e]">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="max-w-[60ch]">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[#cfc2b5] pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[0.72rem] tracking-[0.08em] text-[#5d4f4c] uppercase">
                Degree
              </dt>
              <dd className="mt-1 font-serif text-[1.12rem] text-[#251b1c]">
                B.Tech CSE ({PROFILE.education.period})
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.72rem] tracking-[0.08em] text-[#5d4f4c] uppercase">
                CGPA
              </dt>
              <dd className="mt-1 font-serif text-[1.12rem] text-[#251b1c]">
                {PROFILE.education.cgpa}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.72rem] tracking-[0.08em] text-[#5d4f4c] uppercase">
                Focus
              </dt>
              <dd className="mt-1 font-serif text-[1.12rem] text-[#251b1c]">
                Full-stack, DevOps &amp; ML
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
