import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { paintChessPiece } from '../lib/chessPieces';

const NOTATION_STEPS = ['1. e4', '1... e5', '2. Nf3', '2... Nc6', 'Board ready'];

// 4x4 mini chess coordinate loop for the hopping knight indicator
const KNIGHT_PATH = [
  { col: 0, row: 1 },
  { col: 2, row: 0 },
  { col: 3, row: 2 },
  { col: 1, row: 3 },
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [hopIdx, setHopIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const knightRef = useRef<HTMLCanvasElement>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    if (knightRef.current) {
      paintChessPiece(knightRef.current, 'Knight');
    }
  }, []);

  const dismiss = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    setVisible(false);
    window.setTimeout(() => {
      onComplete();
    }, 680);
  };

  useEffect(() => {
    const durationMs = 2150;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);

      const nextStep = Math.min(
        NOTATION_STEPS.length - 1,
        Math.floor((pct / 100) * NOTATION_STEPS.length)
      );
      setStepIdx(nextStep);

      if (pct < 100 && !finishedRef.current) {
        rafId = requestAnimationFrame(tick);
      } else if (!finishedRef.current) {
        finishedRef.current = true;
        window.setTimeout(() => {
          setVisible(false);
          window.setTimeout(onComplete, 650);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);

    const hopTimer = window.setInterval(() => {
      setHopIdx((prev) => (prev + 1) % KNIGHT_PATH.length);
    }, 460);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(hopTimer);
    };
  }, [onComplete]);

  const knightPos = KNIGHT_PATH[hopIdx];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Ayush Rathi portfolio"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#351d29] px-6 text-[#fff2dd]"
        >
          {/* Warm editorial radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 35%, rgba(122, 54, 72, 0.55) 0%, rgba(53, 29, 41, 0) 68%)',
            }}
          />

          {/* Subtle brass corner framing lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 border border-[#e9ba93]/18 sm:inset-8"
          />

          {/* Skip intro button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-8 top-8 z-10 border-0 border-b border-[#e9ba93]/45 bg-transparent pb-0.5 font-mono text-[0.72rem] tracking-[0.14em] text-[#e9ba93] uppercase transition-colors hover:border-[#fff2dd] hover:text-[#fff2dd]"
          >
            Skip intro
          </button>

          {/* Centerpiece miniature animated chess board + hopping Knight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative border-[4px] border-[#26121b] bg-[#26121b] p-1 shadow-[0_24px_60px_rgba(12,4,9,0.55)]">
              <div className="relative grid h-[132px] w-[132px] grid-cols-4 grid-rows-4">
                {Array.from({ length: 16 }).map((_, i) => {
                  const row = Math.floor(i / 4);
                  const col = i % 4;
                  const isDark = (row + col) % 2 === 1;
                  const isLanding = knightPos.col === col && knightPos.row === row;
                  return (
                    <div
                      key={i}
                      className="transition-colors duration-300"
                      style={{
                        backgroundColor: isLanding
                          ? '#c59a61'
                          : isDark
                            ? '#7d3a4b'
                            : '#e5d4bc',
                        boxShadow: isLanding ? 'inset 0 0 0 2px #f6ddab' : undefined,
                      }}
                    />
                  );
                })}

                {/* Hopping illustrated Knight */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    left: `${knightPos.col * 25}%`,
                    top: `${knightPos.row * 25}%`,
                    y: [0, -10, 0],
                  }}
                  transition={{
                    left: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                    top: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 0.36, ease: 'easeInOut' },
                  }}
                  className="pointer-events-none absolute flex h-1/4 w-1/4 items-center justify-center"
                >
                  <canvas
                    ref={knightRef}
                    width={90}
                    height={108}
                    className="h-[118%] w-[92%] -translate-y-1 drop-shadow-[0_4px_4px_rgba(24,8,14,0.65)]"
                  />
                </motion.div>
              </div>
            </div>

            {/* Editorial Wordmark */}
            <p className="mt-8 font-mono text-[0.72rem] tracking-[0.22em] text-[#e9ba93] uppercase">
              {PROFILE.role}
            </p>
            <h1 className="mt-2 font-serif text-[clamp(2.4rem,5vw,3.6rem)] font-normal leading-none tracking-[-0.045em] text-[#fff2dd]">
              {PROFILE.name}
            </h1>
            <p className="mt-2.5 font-serif text-[1.08rem] italic text-[#f3e0d5]/85">
              {PROFILE.heroTagline}
            </p>

            {/* Hairline Brass Progress Bar */}
            <div className="mt-8 w-[min(280px,76vw)]">
              <div className="h-[2px] w-full overflow-hidden bg-[#e9ba93]/20">
                <div
                  className="h-full bg-[#e9ba93] transition-[width] duration-100 ease-out"
                  style={{ width: `${Math.round(progress)}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono text-[0.72rem] text-[#e2cbbc]/85">
                <span className="tracking-[0.08em]">{NOTATION_STEPS[stepIdx]}</span>
                <span>{String(Math.round(progress)).padStart(3, '0')}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
