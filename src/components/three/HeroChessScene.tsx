import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { Pause, Play } from 'lucide-react';
import * as THREE from 'three';
import { createChessGeometries, type PieceGeometrySet } from './chessGeometry';
import { ErrorBoundary } from '../ErrorBoundary';
import { paintChessPiece } from '../../lib/chessPieces';
import type { PieceName } from '../../data/portfolio';

type MaterialKind = 'ivory' | 'wine';
type GridCoord = [col: number, row: number];

interface PieceState {
  name: PieceName;
  tone: MaterialKind;
  rotY: number;
  scale: number;
  start: GridCoord;
}

const INITIAL_PIECES: PieceState[] = [
  { name: 'King', tone: 'ivory', rotY: 0.1, scale: 0.96, start: [1, 1] },
  { name: 'Queen', tone: 'wine', rotY: 0.4, scale: 0.92, start: [2, 1] },
  { name: 'Knight', tone: 'ivory', rotY: -0.65, scale: 0.95, start: [2, 2] },
  { name: 'Rook', tone: 'wine', rotY: 0, scale: 0.9, start: [0, 2] },
  { name: 'Bishop', tone: 'ivory', rotY: 0.25, scale: 0.9, start: [3, 0] },
  { name: 'Pawn', tone: 'ivory', rotY: 0, scale: 0.86, start: [1, 3] },
];

/**
 * Endless choreographed loop of verified, non-colliding chess moves on the 4x4 plinth.
 * Start & end state: K[1,1], Q[2,1], N[2,2], R[0,2], B[3,0], P[1,3].
 */
const CHOREOGRAPHY: Array<{ piece: PieceName; to: GridCoord; arcHeight: number }> = [
  { piece: 'Knight', to: [0, 1], arcHeight: 1.05 }, // L-jump
  { piece: 'Rook', to: [0, 3], arcHeight: 0.42 },   // vertical slide
  { piece: 'Queen', to: [3, 2], arcHeight: 0.62 },  // diagonal sweep
  { piece: 'Bishop', to: [2, 1], arcHeight: 0.56 }, // diagonal glide
  { piece: 'King', to: [1, 0], arcHeight: 0.48 },   // royal step
  { piece: 'Knight', to: [2, 2], arcHeight: 1.05 }, // return L-jump
  { piece: 'Rook', to: [0, 2], arcHeight: 0.42 },   // return vertical
  { piece: 'Bishop', to: [3, 0], arcHeight: 0.56 }, // return diagonal
  { piece: 'Queen', to: [2, 1], arcHeight: 0.62 },  // return diagonal
  { piece: 'Pawn', to: [1, 2], arcHeight: 0.44 },   // step forward
  { piece: 'King', to: [2, 0], arcHeight: 0.48 },   // royal side step
  { piece: 'Pawn', to: [1, 3], arcHeight: 0.44 },   // step back
  { piece: 'King', to: [1, 1], arcHeight: 0.48 },   // return home
];

const TILE_SIZE = 0.94;
const BOARD_SIZE = 4;
const BOARD_OFFSET = ((BOARD_SIZE - 1) * TILE_SIZE) / 2;

const coordToXZ = (col: number, row: number): [number, number] => [
  col * TILE_SIZE - BOARD_OFFSET,
  row * TILE_SIZE - BOARD_OFFSET,
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface AnimatedPieceMeshProps {
  spec: PieceState;
  material: THREE.MeshPhysicalMaterial;
  brassMaterial: THREE.MeshStandardMaterial;
  geos: PieceGeometrySet;
  isHighlighted: boolean;
  setGroupRef: (name: PieceName, el: THREE.Group | null) => void;
}

function AnimatedPieceMesh({
  spec,
  material,
  brassMaterial,
  geos,
  isHighlighted,
  setGroupRef,
}: AnimatedPieceMeshProps) {
  const [x, z] = coordToXZ(spec.start[0], spec.start[1]);

  return (
    <group
      ref={(el) => setGroupRef(spec.name, el)}
      position={[x, 0.18, z]}
      rotation={[0, spec.rotY, 0]}
      scale={isHighlighted ? spec.scale * 1.06 : spec.scale}
    >
      {spec.name === 'King' && (
        <>
          <mesh geometry={geos.kingBody} material={material} castShadow receiveShadow />
          <mesh geometry={geos.kingCrossV} material={brassMaterial} position={[0, 1.72, 0]} castShadow />
          <mesh geometry={geos.kingCrossH} material={brassMaterial} position={[0, 1.76, 0]} castShadow />
        </>
      )}

      {spec.name === 'Queen' && (
        <>
          <mesh geometry={geos.queenBody} material={material} castShadow receiveShadow />
          <mesh geometry={geos.queenFinial} material={brassMaterial} position={[0, 1.49, 0]} castShadow />
        </>
      )}

      {spec.name === 'Rook' && (
        <>
          <mesh geometry={geos.rookBody} material={material} castShadow receiveShadow />
          {Array.from({ length: 6 }).map((_, idx) => {
            const angle = (idx / 6) * Math.PI * 2;
            const r = 0.195;
            return (
              <mesh
                key={idx}
                geometry={geos.rookBattlement}
                material={material}
                position={[Math.cos(angle) * r, 1.03, Math.sin(angle) * r]}
                rotation={[0, -angle + Math.PI / 2, 0]}
                castShadow
              />
            );
          })}
        </>
      )}

      {spec.name === 'Bishop' && (
        <>
          <mesh geometry={geos.bishopBody} material={material} castShadow receiveShadow />
          <mesh geometry={geos.bishopOrb} material={brassMaterial} position={[0, 1.35, 0]} castShadow />
        </>
      )}

      {spec.name === 'Knight' && (
        <>
          <mesh geometry={geos.knightBase} material={material} castShadow receiveShadow />
          <mesh geometry={geos.knightHead} material={material} position={[0, 0.27, 0]} castShadow receiveShadow />
          <mesh
            geometry={geos.knightEar}
            material={brassMaterial}
            position={[0.04, 1.24, 0]}
            rotation={[0, 0, -0.22]}
            castShadow
          />
        </>
      )}

      {spec.name === 'Pawn' && (
        <>
          <mesh geometry={geos.pawnBody} material={material} castShadow receiveShadow />
          <mesh geometry={geos.pawnHead} material={material} position={[0, 0.78, 0]} castShadow receiveShadow />
        </>
      )}
    </group>
  );
}

function BrassMotes({ paused }: { paused: boolean }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 56;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 2.39996;
      const radius = 2.0 + (i % 7) * 0.36;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = 0.15 + ((i * 0.41) % 2.4);
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current || paused) return;
    ref.current.rotation.y += delta * 0.11;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#e0b27c"
        size={0.05}
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function ChessStage({
  paused,
  activeAccent,
}: {
  paused: boolean;
  activeAccent: PieceName;
}) {
  const stageRef = useRef<THREE.Group>(null);
  const targetRingRef = useRef<THREE.Mesh>(null);
  const originRingRef = useRef<THREE.Mesh>(null);
  const pieceRefs = useRef<Partial<Record<PieceName, THREE.Group | null>>>({});

  const simRef = useRef<{
    positions: Record<PieceName, GridCoord>;
    moveIndex: number;
    phase: 'moving' | 'holding';
    elapsed: number;
    from: GridCoord;
    to: GridCoord;
    activePiece: PieceName;
    arcHeight: number;
  }>({
    positions: Object.fromEntries(
      INITIAL_PIECES.map((p) => [p.name, [...p.start] as GridCoord])
    ) as Record<PieceName, GridCoord>,
    moveIndex: 0,
    phase: 'moving',
    elapsed: 0,
    from: [...INITIAL_PIECES[2].start] as GridCoord,
    to: [...CHOREOGRAPHY[0].to] as GridCoord,
    activePiece: CHOREOGRAPHY[0].piece,
    arcHeight: CHOREOGRAPHY[0].arcHeight,
  });

  const geos = useMemo(() => createChessGeometries(), []);

  const materials = useMemo(() => {
    const ivory = new THREE.MeshPhysicalMaterial({
      color: '#f6e7cd',
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.48,
      clearcoatRoughness: 0.2,
    });
    const wine = new THREE.MeshPhysicalMaterial({
      color: '#6d2337',
      roughness: 0.2,
      metalness: 0.08,
      clearcoat: 0.78,
      clearcoatRoughness: 0.16,
    });
    const brass = new THREE.MeshStandardMaterial({
      color: '#d9a972',
      roughness: 0.26,
      metalness: 0.88,
    });
    const lightTile = new THREE.MeshPhysicalMaterial({
      color: '#e5d4bc',
      roughness: 0.32,
      metalness: 0.02,
      clearcoat: 0.28,
      clearcoatRoughness: 0.3,
    });
    const darkTile = new THREE.MeshPhysicalMaterial({
      color: '#7c3849',
      roughness: 0.24,
      metalness: 0.05,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
    });
    const highlightTile = new THREE.MeshPhysicalMaterial({
      color: '#c99c61',
      roughness: 0.24,
      metalness: 0.28,
      clearcoat: 0.52,
      clearcoatRoughness: 0.2,
    });
    const frame = new THREE.MeshPhysicalMaterial({
      color: '#341c26',
      roughness: 0.36,
      metalness: 0.12,
      clearcoat: 0.38,
      clearcoatRoughness: 0.28,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#e9ba93',
      roughness: 0.28,
      metalness: 0.82,
      transparent: true,
      opacity: 0.8,
    });
    const originRingMat = new THREE.MeshStandardMaterial({
      color: '#f6ddab',
      roughness: 0.32,
      metalness: 0.7,
      transparent: true,
      opacity: 0.5,
    });
    return { ivory, wine, brass, lightTile, darkTile, highlightTile, frame, ringMat, originRingMat };
  }, []);

  useEffect(() => {
    return () => {
      geos.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geos, materials]);

  const setGroupRef = (name: PieceName, el: THREE.Group | null) => {
    pieceRefs.current[name] = el;
  };

  const MOVE_DURATION = 0.98;
  const HOLD_DURATION = 0.42;

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (stageRef.current && !paused) {
      stageRef.current.position.y = -0.1 + Math.sin(t * 0.9) * 0.08;
      stageRef.current.rotation.z = Math.sin(t * 0.55) * 0.025;
      stageRef.current.rotation.x = 0.06 + Math.sin(t * 0.4) * 0.03;
    }

    if (paused) return;

    const sim = simRef.current;
    sim.elapsed += delta;

    if (sim.phase === 'holding') {
      if (sim.elapsed >= HOLD_DURATION) {
        sim.moveIndex = (sim.moveIndex + 1) % CHOREOGRAPHY.length;
        const nextMove = CHOREOGRAPHY[sim.moveIndex];
        sim.activePiece = nextMove.piece;
        sim.from = [...sim.positions[nextMove.piece]] as GridCoord;
        sim.to = [...nextMove.to] as GridCoord;
        sim.arcHeight = nextMove.arcHeight;
        sim.phase = 'moving';
        sim.elapsed = 0;
      }
    } else {
      const progress = Math.min(1, sim.elapsed / MOVE_DURATION);
      const eased = easeInOutCubic(progress);
      const [fromX, fromZ] = coordToXZ(sim.from[0], sim.from[1]);
      const [toX, toZ] = coordToXZ(sim.to[0], sim.to[1]);
      const x = THREE.MathUtils.lerp(fromX, toX, eased);
      const z = THREE.MathUtils.lerp(fromZ, toZ, eased);
      const y = 0.18 + Math.sin(Math.PI * eased) * sim.arcHeight;

      const movingGroup = pieceRefs.current[sim.activePiece];
      const spec = INITIAL_PIECES.find((p) => p.name === sim.activePiece)!;
      if (movingGroup) {
        movingGroup.position.set(x, y, z);
        const dx = toX - fromX;
        const dz = toZ - fromZ;
        const tilt = Math.sin(Math.PI * eased) * 0.16;
        movingGroup.rotation.z = -Math.sign(dx || 0) * tilt * 0.65;
        movingGroup.rotation.x = Math.sign(dz || 0) * tilt * 0.65;
        movingGroup.rotation.y = spec.rotY + Math.sin(Math.PI * eased) * 0.35;
      }

      if (targetRingRef.current) {
        targetRingRef.current.visible = true;
        targetRingRef.current.position.set(toX, 0.19, toZ);
        const pulse = 0.8 + Math.sin(progress * Math.PI) * 0.32;
        targetRingRef.current.scale.set(pulse, 1, pulse);
        materials.ringMat.opacity = Math.sin(progress * Math.PI) * 0.9;
      }

      if (originRingRef.current) {
        originRingRef.current.visible = true;
        originRingRef.current.position.set(fromX, 0.188, fromZ);
        materials.originRingMat.opacity = (1 - progress) * 0.65;
      }

      if (progress >= 1) {
        sim.positions[sim.activePiece] = [...sim.to] as GridCoord;
        if (movingGroup) {
          movingGroup.position.set(toX, 0.18, toZ);
          movingGroup.rotation.set(0, spec.rotY, 0);
        }
        if (targetRingRef.current) targetRingRef.current.visible = false;
        if (originRingRef.current) originRingRef.current.visible = false;
        sim.phase = 'holding';
        sim.elapsed = 0;
      }
    }

    // Gentle hover breathing on non-moving pieces
    INITIAL_PIECES.forEach((p, idx) => {
      const grp = pieceRefs.current[p.name];
      if (!grp) return;
      if (sim.phase === 'moving' && sim.activePiece === p.name) return;
      const targetY =
        p.name === activeAccent
          ? 0.22 + Math.sin(t * 2.0 + idx) * 0.05
          : 0.18 + Math.sin(t * 1.15 + idx * 1.3) * 0.01;
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, 0.12);
    });
  });

  const activeSpec = INITIAL_PIECES.find((p) => p.name === activeAccent);

  return (
    <group ref={stageRef} rotation={[0.06, -0.35, 0]} position={[0, -0.1, 0]}>
      {/* Main carved frame plinth */}
      <mesh material={materials.frame} position={[0, -0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[BOARD_SIZE * TILE_SIZE + 0.52, 0.34, BOARD_SIZE * TILE_SIZE + 0.52]} />
      </mesh>
      {/* Antique brass inlay border */}
      <mesh material={materials.brass} position={[0, 0.148, 0]}>
        <boxGeometry args={[BOARD_SIZE * TILE_SIZE + 0.09, 0.025, BOARD_SIZE * TILE_SIZE + 0.09]} />
      </mesh>

      {/* 4x4 Alternating ivory & burgundy tiles */}
      {Array.from({ length: BOARD_SIZE }).map((_, row) =>
        Array.from({ length: BOARD_SIZE }).map((__, col) => {
          const isDark = (row + col) % 2 === 1;
          const isStartHighlight = activeSpec?.start[0] === col && activeSpec?.start[1] === row;
          const mat = isStartHighlight
            ? materials.highlightTile
            : isDark
              ? materials.darkTile
              : materials.lightTile;
          const [tx, tz] = coordToXZ(col, row);
          return (
            <mesh key={`${row}-${col}`} position={[tx, 0.155, tz]} material={mat} receiveShadow>
              <boxGeometry args={[TILE_SIZE - 0.015, 0.05, TILE_SIZE - 0.015]} />
            </mesh>
          );
        })
      )}

      {/* Subtle origin + target landing rings during every automatic move */}
      <mesh ref={originRingRef} visible={false} rotation={[-Math.PI / 2, 0, 0]} material={materials.originRingMat}>
        <ringGeometry args={[0.2, 0.25, 28]} />
      </mesh>
      <mesh ref={targetRingRef} visible={false} rotation={[-Math.PI / 2, 0, 0]} material={materials.ringMat}>
        <ringGeometry args={[0.27, 0.36, 32]} />
      </mesh>

      {/* Auto-moving sculpted chess pieces */}
      {INITIAL_PIECES.map((spec) => (
        <AnimatedPieceMesh
          key={spec.name}
          spec={spec}
          material={spec.tone === 'ivory' ? materials.ivory : materials.wine}
          brassMaterial={materials.brass}
          geos={geos}
          isHighlighted={spec.name === activeAccent}
          setGroupRef={setGroupRef}
        />
      ))}

      <BrassMotes paused={paused} />
    </group>
  );
}

function HeroCanvasFallback({ pieceName }: { pieceName: PieceName }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      paintChessPiece(canvasRef.current, pieceName);
    }
  }, [pieceName]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-sm bg-[#351d29] p-6 text-[#fff2dd]">
      <canvas ref={canvasRef} width={220} height={264} className="w-40 max-w-full opacity-95" />
      <p className="mt-3 font-mono text-xs tracking-widest text-[#e9ba93] uppercase">
        {pieceName} · Atelier study
      </p>
    </div>
  );
}

export function HeroChessScene({
  activePiece,
  onCyclePiece,
}: {
  activePiece: PieceName;
  onCyclePiece: () => void;
}) {
  // Always auto-play by default regardless of OS motion preset; user can pause cleanly anytime.
  const [userPaused, setUserPaused] = useState(false);

  return (
    <div className="w-full">
      <div className="relative h-[320px] w-full sm:h-[385px] lg:h-[430px]">
        {/* Subtle architectural plinth backdrop */}
        <div
          className="pointer-events-none absolute inset-2 rounded-sm border border-[#cfc2b5]/80 bg-gradient-to-br from-[#ede3d4]/80 via-[#f4efe6]/40 to-[#e3d2c2]/60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-1.5 -top-1.5 h-10 w-10 border-r border-t border-[#772d3e]/45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-10 w-10 border-b border-l border-[#772d3e]/45"
          aria-hidden="true"
        />

        <div className="relative h-full w-full" aria-hidden="true">
          <ErrorBoundary fallback={<HeroCanvasFallback pieceName={activePiece} />}>
            <Canvas
              shadows="percentage"
              dpr={[1, 1.75]}
              camera={{ position: [3.85, 4.15, 6.25], fov: 35 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <ambientLight intensity={0.48} color="#f9efe0" />
              <directionalLight
                position={[5, 9, 6]}
                intensity={1.75}
                color="#fff3dc"
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-bias={-0.0004}
              />
              <directionalLight position={[-5, 3, -4]} intensity={0.68} color="#b85d72" />
              <pointLight position={[0, 3.6, 2.2]} intensity={0.62} color="#f2c48f" distance={10} />

              <Environment resolution={128} frames={1}>
                <Lightformer
                  form="rect"
                  intensity={2.1}
                  color="#fff3dc"
                  position={[4, 6, 4]}
                  rotation={[Math.PI / 4, Math.PI / 4, 0]}
                  scale={[6, 6, 1]}
                />
                <Lightformer
                  form="ring"
                  intensity={1.2}
                  color="#b35c70"
                  position={[-5, 3, -2]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={[8, 8, 1]}
                />
                <Lightformer
                  form="rect"
                  intensity={0.9}
                  color="#e9ba93"
                  position={[0, -3, 0]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[12, 12, 1]}
                />
              </Environment>

              <ChessStage paused={userPaused} activeAccent={activePiece} />

              <ContactShadows
                position={[0, -0.58, 0]}
                opacity={0.34}
                scale={10}
                blur={2.5}
                far={4.2}
                color="#391722"
              />

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.055}
                minPolarAngle={Math.PI / 4.2}
                maxPolarAngle={Math.PI / 2.2}
                autoRotate={!userPaused}
                autoRotateSpeed={1.25}
              />
            </Canvas>
          </ErrorBoundary>
        </div>
      </div>

      {/* Clean control strip positioned cleanly below the 3D frame — zero overlap */}
      <div className="mt-3 flex items-center justify-between gap-3 px-2 text-[11px] font-medium tracking-[0.1em] text-[#5d4f4c] uppercase">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-pressed={userPaused}
          className="inline-flex items-center gap-1.5 border-0 bg-transparent p-0 font-mono text-[11px] tracking-[0.08em] text-[#5d4f4c] uppercase transition-colors hover:text-[#772d3e]"
        >
          {userPaused ? (
            <>
              <Play size={11} aria-hidden="true" />
              <span>Play animation</span>
            </>
          ) : (
            <>
              <Pause size={11} aria-hidden="true" />
              <span>Auto-playing</span>
            </>
          )}
        </button>

        <span className="hidden font-mono text-[10px] tracking-[0.1em] text-[#8a796e] sm:inline">
          Drag to orbit
        </span>

        <button
          type="button"
          onClick={onCyclePiece}
          className="border-b border-[#772d3e]/55 pb-0.5 font-sans text-[11px] font-semibold tracking-[0.1em] text-[#772d3e] uppercase transition-colors hover:border-[#772d3e] hover:text-[#5a2030]"
        >
          Lift: {activePiece} →
        </button>
      </div>
    </div>
  );
}
