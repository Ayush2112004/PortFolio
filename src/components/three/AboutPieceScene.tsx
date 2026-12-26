import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { createChessGeometries } from './chessGeometry';
import { ErrorBoundary } from '../ErrorBoundary';
import { paintChessPiece } from '../../lib/chessPieces';
import type { PieceName } from '../../data/portfolio';

function SculptedPedestalPiece({
  pieceName,
}: {
  pieceName: PieceName;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const geos = useMemo(() => createChessGeometries(), []);

  const materials = useMemo(() => {
    const ivory = new THREE.MeshPhysicalMaterial({
      color: '#f7ead1',
      roughness: 0.24,
      metalness: 0.05,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
    });
    const brass = new THREE.MeshStandardMaterial({
      color: '#e0b07a',
      roughness: 0.25,
      metalness: 0.88,
    });
    const plinth = new THREE.MeshStandardMaterial({
      color: '#26121b',
      roughness: 0.55,
      metalness: 0.12,
    });
    return { ivory, brass, plinth };
  }, []);

  useEffect(() => {
    return () => {
      geos.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geos, materials]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.72;
    groupRef.current.position.y = -0.6 + Math.sin(state.clock.getElapsedTime() * 1.35) * 0.06;
  });

  return (
    <group ref={groupRef} position={[0, -0.62, 0]} scale={1.12}>
      {/* Circular dark pedestal */}
      <mesh material={materials.plinth} position={[0, -0.09, 0]}>
        <cylinderGeometry args={[0.56, 0.62, 0.18, 40]} />
      </mesh>
      <mesh material={materials.brass} position={[0, 0.005, 0]}>
        <cylinderGeometry args={[0.52, 0.52, 0.02, 40]} />
      </mesh>

      {pieceName === 'Knight' && (
        <group position={[0, 0.02, 0]}>
          <mesh geometry={geos.knightBase} material={materials.ivory} />
          <mesh geometry={geos.knightHead} material={materials.ivory} position={[0, 0.27, 0]} />
          <mesh
            geometry={geos.knightEar}
            material={materials.brass}
            position={[0.04, 1.24, 0]}
            rotation={[0, 0, -0.22]}
          />
        </group>
      )}
      {pieceName === 'King' && (
        <group position={[0, 0.02, 0]}>
          <mesh geometry={geos.kingBody} material={materials.ivory} />
          <mesh geometry={geos.kingCrossV} material={materials.brass} position={[0, 1.72, 0]} />
          <mesh geometry={geos.kingCrossH} material={materials.brass} position={[0, 1.76, 0]} />
        </group>
      )}
      {pieceName === 'Queen' && (
        <group position={[0, 0.02, 0]}>
          <mesh geometry={geos.queenBody} material={materials.ivory} />
          <mesh geometry={geos.queenFinial} material={materials.brass} position={[0, 1.49, 0]} />
        </group>
      )}
      {pieceName === 'Rook' && (
        <group position={[0, 0.02, 0]}>
          <mesh geometry={geos.rookBody} material={materials.ivory} />
          {Array.from({ length: 6 }).map((_, idx) => {
            const angle = (idx / 6) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                geometry={geos.rookBattlement}
                material={materials.ivory}
                position={[Math.cos(angle) * 0.195, 1.03, Math.sin(angle) * 0.195]}
                rotation={[0, -angle + Math.PI / 2, 0]}
              />
            );
          })}
        </group>
      )}
      {pieceName === 'Bishop' && (
        <group position={[0, 0.02, 0]}>
          <mesh geometry={geos.bishopBody} material={materials.ivory} />
          <mesh geometry={geos.bishopOrb} material={materials.brass} position={[0, 1.35, 0]} />
        </group>
      )}
      {pieceName === 'Pawn' && (
        <group position={[0, 0.02, 0]}>
          <mesh geometry={geos.pawnBody} material={materials.ivory} />
          <mesh geometry={geos.pawnHead} material={materials.ivory} position={[0, 0.78, 0]} />
        </group>
      )}
    </group>
  );
}

function PieceFallback({ pieceName }: { pieceName: PieceName }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) paintChessPiece(ref.current, pieceName);
  }, [pieceName]);
  return (
    <div className="flex h-full w-full items-center justify-center">
      <canvas ref={ref} width={200} height={240} className="w-40 opacity-90" />
    </div>
  );
}

export function AboutPieceScene({ pieceName }: { pieceName: PieceName }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { rootMargin: '160px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative h-[270px] w-full" aria-hidden="true">
      {inView ? (
        <ErrorBoundary fallback={<PieceFallback pieceName={pieceName} />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0.3, 1.25, 3.3], fov: 36 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.45} color="#fff1dc" />
            <directionalLight position={[3, 5, 4]} intensity={1.7} color="#fff4df" />
            <directionalLight position={[-3, 1.5, -3]} intensity={0.75} color="#d48998" />
            <Environment resolution={64} frames={1}>
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#fff1dc"
                position={[3, 4, 3]}
                scale={[5, 5, 1]}
              />
              <Lightformer
                form="ring"
                intensity={1.0}
                color="#9e4d60"
                position={[-4, 2, -2]}
                scale={[6, 6, 1]}
              />
            </Environment>
            <SculptedPedestalPiece pieceName={pieceName} />
          </Canvas>
        </ErrorBoundary>
      ) : (
        <PieceFallback pieceName={pieceName} />
      )}
    </div>
  );
}
