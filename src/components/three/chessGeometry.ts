import * as THREE from 'three';

function createLathe(points: Array<[number, number]>, segments = 32): THREE.LatheGeometry {
  const vectors = points.map(([x, y]) => new THREE.Vector2(Math.max(0.002, x), y));
  const geo = new THREE.LatheGeometry(vectors, segments);
  geo.computeVertexNormals();
  return geo;
}

export interface PieceGeometrySet {
  kingBody: THREE.LatheGeometry;
  kingCrossV: THREE.BoxGeometry;
  kingCrossH: THREE.BoxGeometry;
  queenBody: THREE.LatheGeometry;
  queenFinial: THREE.SphereGeometry;
  rookBody: THREE.LatheGeometry;
  rookBattlement: THREE.BoxGeometry;
  bishopBody: THREE.LatheGeometry;
  bishopOrb: THREE.SphereGeometry;
  pawnBody: THREE.LatheGeometry;
  pawnHead: THREE.SphereGeometry;
  knightBase: THREE.LatheGeometry;
  knightHead: THREE.ExtrudeGeometry;
  knightEar: THREE.ConeGeometry;
  dispose: () => void;
}

export function createChessGeometries(): PieceGeometrySet {
  // Base profile shared aesthetic: wide turned Staunton plinth
  const kingBody = createLathe([
    [0.0, 0.0],
    [0.36, 0.0],
    [0.38, 0.05],
    [0.33, 0.11],
    [0.31, 0.16],
    [0.24, 0.24],
    [0.19, 0.45],
    [0.16, 0.72],
    [0.22, 0.88],
    [0.26, 0.94],
    [0.19, 0.99],
    [0.16, 1.05],
    [0.24, 1.24],
    [0.26, 1.38],
    [0.21, 1.48],
    [0.12, 1.54],
    [0.06, 1.58],
    [0.0, 1.6],
  ]);

  const kingCrossV = new THREE.BoxGeometry(0.075, 0.34, 0.075);
  const kingCrossH = new THREE.BoxGeometry(0.24, 0.075, 0.075);

  const queenBody = createLathe([
    [0.0, 0.0],
    [0.34, 0.0],
    [0.36, 0.05],
    [0.31, 0.11],
    [0.29, 0.16],
    [0.22, 0.25],
    [0.17, 0.46],
    [0.145, 0.72],
    [0.21, 0.84],
    [0.24, 0.89],
    [0.17, 0.95],
    [0.15, 1.02],
    [0.22, 1.22],
    [0.25, 1.32],
    [0.17, 1.36],
    [0.11, 1.41],
    [0.0, 1.42],
  ]);
  const queenFinial = new THREE.SphereGeometry(0.075, 18, 14);

  const rookBody = createLathe([
    [0.0, 0.0],
    [0.32, 0.0],
    [0.34, 0.05],
    [0.29, 0.11],
    [0.27, 0.16],
    [0.21, 0.25],
    [0.185, 0.56],
    [0.175, 0.74],
    [0.24, 0.82],
    [0.24, 0.98],
    [0.16, 0.98],
    [0.16, 0.86],
    [0.0, 0.86],
  ]);
  const rookBattlement = new THREE.BoxGeometry(0.11, 0.14, 0.085);

  const bishopBody = createLathe([
    [0.0, 0.0],
    [0.31, 0.0],
    [0.33, 0.05],
    [0.28, 0.1],
    [0.25, 0.15],
    [0.19, 0.25],
    [0.155, 0.48],
    [0.135, 0.72],
    [0.20, 0.78],
    [0.15, 0.85],
    [0.21, 0.98],
    [0.20, 1.12],
    [0.12, 1.25],
    [0.05, 1.3],
    [0.0, 1.31],
  ]);
  const bishopOrb = new THREE.SphereGeometry(0.068, 16, 12);

  const pawnBody = createLathe([
    [0.0, 0.0],
    [0.27, 0.0],
    [0.29, 0.045],
    [0.24, 0.095],
    [0.21, 0.15],
    [0.16, 0.24],
    [0.125, 0.45],
    [0.105, 0.56],
    [0.165, 0.6],
    [0.11, 0.66],
    [0.0, 0.68],
  ]);
  const pawnHead = new THREE.SphereGeometry(0.17, 22, 16);

  const knightBase = createLathe([
    [0.0, 0.0],
    [0.32, 0.0],
    [0.34, 0.05],
    [0.29, 0.11],
    [0.27, 0.16],
    [0.22, 0.22],
    [0.19, 0.29],
    [0.0, 0.3],
  ]);

  // Sculpted stylized Staunton knight profile
  const shape = new THREE.Shape();
  shape.moveTo(-0.18, 0.0);
  shape.quadraticCurveTo(-0.22, 0.28, -0.05, 0.46);
  shape.quadraticCurveTo(-0.15, 0.56, -0.25, 0.51);
  shape.lineTo(-0.33, 0.56);
  shape.quadraticCurveTo(-0.35, 0.65, -0.24, 0.72);
  shape.lineTo(-0.08, 0.86);
  shape.quadraticCurveTo(-0.03, 0.96, 0.02, 1.03);
  shape.lineTo(0.08, 0.94);
  shape.quadraticCurveTo(0.24, 0.88, 0.27, 0.62);
  shape.quadraticCurveTo(0.30, 0.36, 0.21, 0.0);
  shape.closePath();

  const knightHead = new THREE.ExtrudeGeometry(shape, {
    depth: 0.21,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.048,
    bevelThickness: 0.048,
  });
  knightHead.translate(0, 0, -0.105);
  knightHead.computeVertexNormals();

  const knightEar = new THREE.ConeGeometry(0.055, 0.16, 12);

  const all: THREE.BufferGeometry[] = [
    kingBody,
    kingCrossV,
    kingCrossH,
    queenBody,
    queenFinial,
    rookBody,
    rookBattlement,
    bishopBody,
    bishopOrb,
    pawnBody,
    pawnHead,
    knightBase,
    knightHead,
    knightEar,
  ];

  return {
    kingBody,
    kingCrossV,
    kingCrossH,
    queenBody,
    queenFinial,
    rookBody,
    rookBattlement,
    bishopBody,
    bishopOrb,
    pawnBody,
    pawnHead,
    knightBase,
    knightHead,
    knightEar,
    dispose: () => {
      all.forEach((g) => g.dispose());
    },
  };
}
