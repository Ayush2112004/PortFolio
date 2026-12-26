# Ayush Rathi — Portfolio

An editorial, chess-themed software engineering portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js / React Three Fiber**.

Preserves the burgundy-and-ivory editorial palette, dark wine panels, serif typography, and *"Every piece has a purpose."* interactive skill board concept, enhanced with procedural 3D chess scenes.

## Local Development

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npm run build
npm run preview
```

## Customization Guide

All personal information, projects, skills, certifications, chess-piece mappings, and résumé settings live in one file:

- **`src/data/portfolio.ts`**
  - `PROFILE` — name, role, email, GitHub, LinkedIn, education, bio copy
  - `PROJECTS` — TripSphere, Road Damage Detection System, and BlogVerse entries
  - `SKILL_PIECES` — chess piece to discipline mappings (`King`, `Queen`, `Rook`, `Bishop`, `Knight`, `Pawn`)
  - `SKILL_GROUPS` — categorized skills list (no fabricated proficiency percentages)
  - `CERTIFICATIONS` — verified certifications
  - `RESUME_CONFIG` — PDF availability flag and file path

## Updating the Résumé PDF

Replace `public/Ayush_Rathi_Resume.pdf` with your latest résumé PDF (keeping the same filename) and rebuild (`npm run build`). The download button and **Open PDF** link in the Résumé section automatically point to it.

## Theme & 3D Scenes

- Design tokens (ivory paper `#f4efe6`, burgundy `#772d3e`, dark wine `#351d29`, serif/sans/mono stacks): `src/index.css`
- Procedural 3D Staunton-inspired piece geometry: `src/components/three/chessGeometry.ts`
- Interactive 3D hero chessboard vignette: `src/components/three/HeroChessScene.tsx`
- Lazy-mounted 3D About piece pedestal: `src/components/three/AboutPieceScene.tsx`
- Canvas-illustrated 2D chess pieces & legal-move rules: `src/lib/chessPieces.ts`
- Project SVG architecture plates: `src/components/ProjectPreview.tsx`
