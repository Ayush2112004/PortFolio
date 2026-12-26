import type { PieceName } from '../data/portfolio';

export const FILES = 'abcdefgh';
export const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'] as const;

export const squareFor = (row: number, column: number): string =>
  `${FILES[column]}${8 - row}`;

export const rowFor = (square: string): number => 8 - Number(square[1]);

export const columnFor = (square: string): number => FILES.indexOf(square[0]);

const STRAIGHT: ReadonlyArray<readonly [number, number]> = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

const DIAGONAL: ReadonlyArray<readonly [number, number]> = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];

const KNIGHT_MOVES: ReadonlyArray<readonly [number, number]> = [
  [-2, -1],
  [-2, 1],
  [-1, -2],
  [-1, 2],
  [1, -2],
  [1, 2],
  [2, -1],
  [2, 1],
];

const DIRECTIONS: Record<PieceName, ReadonlyArray<readonly [number, number]>> = {
  Pawn: [[-1, 0]],
  Knight: KNIGHT_MOVES,
  King: [...STRAIGHT, ...DIAGONAL],
  Queen: [...STRAIGHT, ...DIAGONAL],
  Bishop: DIAGONAL,
  Rook: STRAIGHT,
};

export function getAvailableSquares(
  pieceName: PieceName,
  positions: Record<PieceName, string>
): string[] {
  const from = positions[pieceName];
  const occupied = new Set(Object.values(positions));
  const destinations: string[] = [];
  const depth = pieceName === 'Queen' || pieceName === 'Bishop' || pieceName === 'Rook' ? 7 : 1;
  const startRow = rowFor(from);
  const startCol = columnFor(from);

  for (const [rowStep, colStep] of DIRECTIONS[pieceName]) {
    for (let dist = 1; dist <= depth; dist++) {
      const row = startRow + rowStep * dist;
      const col = startCol + colStep * dist;
      if (row < 0 || row > 7 || col < 0 || col > 7) break;
      const square = squareFor(row, col);
      if (occupied.has(square)) break;
      destinations.push(square);
    }
  }
  return destinations;
}

const PIECE_FORMS: Record<PieceName, string> = {
  King: 'M37 51 Q27 42 18 54 Q11 65 26 83 L34 92 H66 L74 83 Q89 65 82 54 Q73 42 63 51 L56 59 L54 37 H66 V29 H55 V18 H45 V29 H34 V37 H46 L44 59Z',
  Queen:
    'M34 87 L20 51 L35 62 L34 39 L46 57 L50 30 L55 57 L67 39 L66 62 L80 51 L66 87 L64 95 H36Z',
  Rook: 'M22 44 H35 V52 H43 V44 H57 V52 H65 V44 H78 V63 L69 72 L66 90 H34 L31 72 L22 63Z',
  Bishop:
    'M32 92 Q37 79 40 76 Q24 67 33 54 Q39 45 50 34 Q59 42 65 49 L53 60 L58 64 L69 54 Q76 69 60 76 Q63 79 68 92Z',
  Knight:
    'M28 94 Q28 76 45 62 Q41 65 34 65 L24 72 Q18 75 15 70 L12 63 L27 43 L37 39 L41 25 L52 37 L64 30 L64 41 Q81 52 79 74 L74 94Z',
  Pawn: 'M33 92 Q39 82 42 68 Q34 64 34 55 Q34 43 50 41 Q66 43 66 55 Q66 64 58 68 Q61 82 67 92Z',
};

const PIECE_DETAILS: Record<PieceName, string> = {
  King: 'M22 59 Q28 49 40 62 M60 62 Q72 49 78 59 M28 80 Q50 84 72 80',
  Queen: 'M33 76 Q50 81 67 76 M39 88 Q50 90 61 88',
  Rook: 'M24 63 H76 M33 73 Q50 77 67 73 M37 84 H63',
  Bishop: 'M40 76 Q50 80 60 76 M37 86 Q50 88 63 86',
  Knight:
    'M49 41 Q67 46 71 60 Q75 73 68 89 M28 50 L36 48 M17 64 L21 63 M41 65 Q49 61 54 54',
  Pawn: 'M39 55 Q39 47 49 46 M41 70 Q50 73 59 70',
};

/**
 * Renders the illustrated ivory-and-amber chess piece from the reference design onto a 2D canvas.
 */
export function paintChessPiece(canvas: HTMLCanvasElement, name: PieceName): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(canvas.width / 100, canvas.height / 120);

  const ivory = ctx.createLinearGradient(21, 32, 78, 106);
  ivory.addColorStop(0, '#fff4d6');
  ivory.addColorStop(0.37, '#f4dbb2');
  ivory.addColorStop(0.67, '#c69364');
  ivory.addColorStop(1, '#8c563d');

  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.fillStyle = ivory;
  ctx.strokeStyle = '#673e38';
  ctx.lineWidth = 1.75;

  const drawShape = (outline: string) => {
    const path = new Path2D(outline);
    ctx.fill(path);
    ctx.stroke(path);
  };

  drawShape(PIECE_FORMS[name]);

  if (name === 'Queen' || name === 'Bishop') {
    const orbs: Array<[number, number]> =
      name === 'Queen'
        ? [
            [20, 49],
            [34, 38],
            [50, 28],
            [67, 38],
            [80, 49],
          ]
        : [[50, 33]];

    for (const [x, y] of orbs) {
      ctx.beginPath();
      ctx.arc(x, y, 4.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Plinth base
  drawShape(
    'M33 89 Q50 92 67 89 L69 96 Q76 99 79 106 L84 110 V114 H16 V110 L21 106 Q24 99 31 96Z'
  );

  ctx.strokeStyle = '#fff5d0ad';
  ctx.lineWidth = 1.4;
  ctx.stroke(
    new Path2D('M34 94 Q50 97 66 94 M25 105 Q50 108 75 105 M22 110 H78')
  );
  ctx.stroke(new Path2D(PIECE_DETAILS[name]));

  if (name === 'Knight') {
    ctx.fillStyle = '#5e3633';
    ctx.beginPath();
    ctx.arc(35, 51, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
