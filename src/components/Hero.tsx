import { lazy, Suspense, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText } from 'lucide-react';
import { PROFILE, type PieceName } from '../data/portfolio';
import { paintChessPiece } from '../lib/chessPieces';

const HeroChessScene = lazy(() =>
  import('./three/HeroChessScene').then((m) => ({ default: m.HeroChessScene }))
);

function SceneLoaderFallback({ piece }: { piece: PieceName }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) paintChessPiece(ref.current, piece);
  }, [piece]);

  return (
    <div className="flex h-[320px] w-full flex-col items-center justify-center border border-[#cfc2b5] bg-[#351d29] text-[#fff2dd] sm:h-[380px] lg:h-[430px]">
      <canvas ref={ref} width={180} height={216} className="w-32 opacity-90" aria-hidden="true" />
      <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-[#e9ba93] uppercase">
        Preparing 3D board…
      </p>
    </div>
  );
}

interface HeroProps {
  activePiece: PieceName;
  onCyclePiece: () => void;
}

export function Hero({ activePiece, onCyclePiece }: HeroProps) {
  return (
    <section
      id="hero"
      aria-labelledby="intro-title"
      className="editorial-wrap grid grid-cols-1 items-center gap-10 pb-12 pt-10 md:pt-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 lg:pb-16 lg:pt-16"
    >
      {/* Editorial Typography Column */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow flex flex-wrap items-center gap-2.5 text-[#772d3e]">
          <span>{PROFILE.name}</span>
          <span className="inline-block h-px w-5 bg-current opacity-60" aria-hidden="true" />
          <span>{PROFILE.role}</span>
        </p>

        <h1
          id="intro-title"
          className="mt-5 font-serif text-[clamp(3.35rem,7.6vw,6.8rem)] font-normal leading-[0.88] tracking-[-0.075em] text-[#251b1c]"
        >
          Every piece
          <br />
          has a <em className="font-normal italic text-[#772d3e]">purpose.</em>
        </h1>

        <p className="mt-7 max-w-[44ch] font-serif text-[clamp(1.18rem,1.85vw,1.48rem)] leading-[1.36] tracking-[-0.015em] text-[#2e2223]">
          {PROFILE.heroIntro}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-[#772d3e] px-5 py-3 text-[0.9rem] font-semibold text-[#fff2dd] no-underline transition-colors hover:bg-[#5a2030]"
          >
            <span>Explore projects</span>
            <ArrowDownRight size={17} aria-hidden="true" />
          </a>

          <a
            href="#resume"
            className="inline-flex items-center gap-2 border border-[#b9a899] bg-transparent px-5 py-3 text-[0.9rem] font-semibold text-[#251b1c] no-underline transition-colors hover:border-[#772d3e] hover:text-[#772d3e]"
          >
            <FileText size={16} aria-hidden="true" />
            <span>Résumé</span>
          </a>

          <a
            href="#board-section"
            className="ml-1 border-b border-[#772d3e]/60 pb-0.5 text-[0.9rem] font-semibold text-[#772d3e] no-underline transition-colors hover:border-[#772d3e]"
          >
            Play the skill board
          </a>
        </div>
      </motion.div>

      {/* Interactive 3D Sculpted Chessboard Vignette */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="min-w-0"
      >
        <Suspense fallback={<SceneLoaderFallback piece={activePiece} />}>
          <HeroChessScene activePiece={activePiece} onCyclePiece={onCyclePiece} />
        </Suspense>
      </motion.div>
    </section>
  );
}
