import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Box, RotateCcw, Square } from 'lucide-react';
import {
  getProjectById,
  SKILL_PIECES,
  type ChessSkillPiece,
  type PieceName,
  type ProjectId,
} from '../data/portfolio';
import {
  columnFor,
  FILES,
  getAvailableSquares,
  paintChessPiece,
  RANKS,
  rowFor,
  squareFor,
} from '../lib/chessPieces';

const INITIAL_POSITIONS: Record<PieceName, string> = Object.fromEntries(
  SKILL_PIECES.map((p) => [p.name, p.start])
) as Record<PieceName, string>;

function PieceCanvas({ name, width = 150, height = 180 }: { name: PieceName; width?: number; height?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (ref.current) {
      paintChessPiece(ref.current, name);
    }
  }, [name]);

  return <canvas ref={ref} width={width} height={height} aria-hidden="true" />;
}

interface SkillBoardProps {
  activePieceName: PieceName;
  onSelectPiece: (piece: PieceName) => void;
  onOpenProject: (projectId: ProjectId) => void;
}

export function SkillBoard({
  activePieceName,
  onSelectPiece,
  onOpenProject,
}: SkillBoardProps) {
  const [positions, setPositions] = useState<Record<PieceName, string>>(INITIAL_POSITIONS);
  const [lastMove, setLastMove] = useState<{ from: string; to: string; piece: PieceName } | null>(null);
  const [tilted3D, setTilted3D] = useState(false);
  const pieceButtonRefs = useRef<Partial<Record<PieceName, HTMLButtonElement | null>>>({});
  const indexRef = useRef<HTMLDivElement>(null);

  const activePiece: ChessSkillPiece = useMemo(
    () => SKILL_PIECES.find((p) => p.name === activePieceName) ?? SKILL_PIECES[4],
    [activePieceName]
  );

  const activeSquare = positions[activePiece.name];
  const destinations = useMemo(
    () => getAvailableSquares(activePiece.name, positions),
    [activePiece.name, positions]
  );
  const destinationSet = useMemo(() => new Set(destinations), [destinations]);

  const isModified = useMemo(
    () => SKILL_PIECES.some((p) => positions[p.name] !== p.start),
    [positions]
  );

  const relatedProject = getProjectById(activePiece.projectId);

  const handlePieceSelect = (name: PieceName, scrollOnMobile = false) => {
    const changed = name !== activePieceName;
    onSelectPiece(name);
    if (scrollOnMobile && changed && window.matchMedia('(max-width: 760px)').matches) {
      indexRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleMove = (square: string) => {
    const from = positions[activePiece.name];
    setPositions((prev) => ({
      ...prev,
      [activePiece.name]: square,
    }));
    setLastMove({ from, to: square, piece: activePiece.name });
    pieceButtonRefs.current[activePiece.name]?.focus({ preventScroll: true });
  };

  const handleReset = () => {
    setPositions(INITIAL_POSITIONS);
    setLastMove(null);
    pieceButtonRefs.current[activePiece.name]?.focus({ preventScroll: true });
  };

  return (
    <section
      id="board-section"
      aria-labelledby="board-title"
      className="editorial-wrap scroll-mt-24 pt-6 pb-16 lg:pb-20"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:gap-12">
        {/* Chessboard column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <div className="flex h-11 items-center justify-between gap-3 border-t border-[#cfc2b5]">
            <h2 id="board-title" className="eyebrow text-[#251b1c]">
              The skill board
            </h2>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setTilted3D((prev) => !prev)}
                aria-pressed={tilted3D}
                className="inline-flex items-center gap-1.5 border border-[#cfc2b5] bg-transparent px-2.5 py-1 text-[0.76rem] font-semibold tracking-[0.04em] text-[#251b1c] transition-colors hover:border-[#772d3e] hover:text-[#772d3e] aria-pressed:border-[#772d3e] aria-pressed:bg-[#772d3e] aria-pressed:text-[#fff2dd]"
              >
                {tilted3D ? (
                  <>
                    <Square size={12} aria-hidden="true" />
                    <span>Flat view</span>
                  </>
                ) : (
                  <>
                    <Box size={12} aria-hidden="true" />
                    <span>3D angle</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={!isModified}
                className="inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-[0.84rem] font-medium text-[#772d3e] underline underline-offset-4 transition-opacity hover:text-[#5a2030] disabled:cursor-default disabled:text-[#5d4f4c] disabled:no-underline disabled:opacity-65"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset board</span>
              </button>
            </div>
          </div>

          <div className={`board-stage mt-2 ${tilted3D ? 'py-5' : ''}`}>
            <div className={`board-frame ${tilted3D ? 'is-tilted' : ''}`}>
              {/* Rank coordinates */}
              <div className="board-ranks" aria-hidden="true">
                {RANKS.map((rank) => (
                  <span key={rank}>{rank}</span>
                ))}
              </div>

              {/* Interactive 8x8 grid */}
              <div
                className="board-grid"
                role="group"
                aria-label="Interactive chess skill board mapping pieces to engineering disciplines"
              >
                {Array.from({ length: 8 }).map((_, row) =>
                  Array.from({ length: 8 }).map((__, col) => {
                    const square = squareFor(row, col);
                    const isDark = (row + col) % 2 === 1;
                    const isActive = square === activeSquare;
                    const isDestination = destinationSet.has(square);
                    const isLastFrom =
                      lastMove?.from === square &&
                      lastMove.piece === activePiece.name &&
                      !isActive;

                    const className = [
                      'board-tile',
                      isDark ? 'is-dark' : '',
                      isActive ? 'is-active' : '',
                      isDestination ? 'is-destination' : '',
                      isLastFrom ? 'is-last-from' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');

                    return (
                      <div key={square} className={className} data-square={square}>
                        {isDestination && (
                          <button
                            type="button"
                            className="square-hit"
                            aria-label={`Move ${activePiece.name} to ${square}`}
                            onClick={() => handleMove(square)}
                          />
                        )}
                      </div>
                    );
                  })
                )}

                {/* Illustrated movable chess pieces */}
                {SKILL_PIECES.map((piece) => {
                  const square = positions[piece.name];
                  const row = rowFor(square);
                  const col = columnFor(square);
                  const isPressed = piece.name === activePiece.name;

                  return (
                    <button
                      key={piece.name}
                      ref={(el) => {
                        pieceButtonRefs.current[piece.name] = el;
                      }}
                      type="button"
                      className="chess-piece"
                      aria-label={`${piece.name} on ${square}, ${piece.title}`}
                      aria-pressed={isPressed}
                      onClick={() => handlePieceSelect(piece.name, true)}
                      style={
                        {
                          '--row': row,
                          '--column': col,
                        } as React.CSSProperties
                      }
                    >
                      <PieceCanvas name={piece.name} />
                    </button>
                  );
                })}
              </div>

              {/* File coordinates */}
              <div className="board-files" aria-hidden="true">
                {FILES.split('').map((file) => (
                  <span key={file}>{file}</span>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-3.5 flex items-baseline gap-2.5 text-[0.86rem] text-[#5d4f4c]">
            <span
              aria-hidden="true"
              className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#772d3e]"
            />
            <span>
              Select any piece to inspect its discipline — or tap a marked dot to move it. No chess
              knowledge required: use the piece index to navigate directly.
            </span>
          </p>
        </motion.div>

        {/* Accessible selector & dark wine detail rail */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <div className="flex h-11 items-center justify-between gap-3 border-t border-[#cfc2b5]">
            <span className="eyebrow text-[#251b1c]">Piece index</span>
            <span className="font-mono text-[0.8rem] text-[#5d4f4c]">
              {activePiece.name} / {activeSquare}
              {lastMove?.piece === activePiece.name ? ` · from ${lastMove.from}` : ''}
            </span>
          </div>

          {/* 6-button accessible index */}
          <div
            ref={indexRef}
            role="group"
            aria-label="Choose a discipline by piece"
            className="mt-2 grid grid-cols-3 border border-[#cfc2b5] sm:grid-cols-6"
          >
            {SKILL_PIECES.map((piece, idx) => {
              const isSelected = piece.name === activePiece.name;
              return (
                <button
                  key={piece.name}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handlePieceSelect(piece.name, false)}
                  className={[
                    'min-w-0 border-0 px-1.5 py-2.5 text-center transition-colors',
                    idx > 0 ? 'sm:border-l sm:border-[#cfc2b5]' : '',
                    idx % 3 !== 0 ? 'border-l border-[#cfc2b5]' : '',
                    idx >= 3 ? 'border-t border-[#cfc2b5] sm:border-t-0' : '',
                    isSelected
                      ? 'bg-[#772d3e] text-[#fff5e4]'
                      : 'bg-transparent text-[#251b1c] hover:bg-[#e8d9cc]',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span
                    aria-hidden="true"
                    className="block font-serif text-[1.72rem] leading-[1.05]"
                  >
                    {piece.icon}
                  </span>
                  <span className="mt-1 block text-[0.72rem] font-medium">{piece.name}</span>
                </button>
              );
            })}
          </div>

          {/* Dark wine skill detail card */}
          <div className="wine-panel mt-4 flex min-h-[390px] flex-col justify-between p-6 sm:p-9 lg:p-10">
            {/* Subtle watermark illustration */}
            <div
              className="pointer-events-none absolute -bottom-10 -right-5 z-[-1] w-[58%] -rotate-12 opacity-[0.14]"
              aria-hidden="true"
            >
              <PieceCanvas name={activePiece.name} width={250} height={300} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePiece.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="eyebrow text-[#e9ba93]">
                  The {activePiece.name} · {activePiece.discipline}
                </p>

                <h3 className="mt-4 max-w-[11ch] font-serif text-[clamp(2.4rem,4.4vw,3.9rem)] font-normal leading-[0.95] tracking-[-0.055em] text-[#fff2dd]">
                  {activePiece.title}
                </h3>

                <p className="mt-4 max-w-[38ch] text-[0.98rem] leading-[1.6] text-[#f3e0d5]">
                  {activePiece.description}
                </p>

                <ul
                  aria-label="Relevant technologies"
                  className="mt-6 flex list-none flex-wrap gap-2 p-0"
                >
                  {activePiece.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-[#d8b4a3]/45 px-2.5 py-1 text-[0.76rem] font-medium text-[#fdf0e0]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#e9ba93]/25 pt-5">
              <div>
                <p className="font-mono text-[0.72rem] tracking-[0.06em] text-[#e9ba93]/85 uppercase">
                  Related project
                </p>
                <p className="mt-1 font-serif text-[1.25rem] leading-tight text-[#fff2dd]">
                  {relatedProject.title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenProject(relatedProject.id)}
                className="inline-flex items-center gap-1.5 border-0 border-b border-[#e9ba93] bg-transparent pb-0.5 text-[0.9rem] font-semibold text-[#fff2dd] transition-colors hover:text-[#e9ba93]"
              >
                <span>Inspect project</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="mt-3 font-mono text-[0.74rem] text-[#5d4f4c]">
            {activePiece.icon} {activePiece.moveHint} · {destinations.length} open{' '}
            {destinations.length === 1 ? 'square' : 'squares'} from {activeSquare}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
