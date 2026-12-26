import { useCallback, useState } from 'react';
import { getProjectById, SKILL_PIECES, type PieceName, type ProjectId } from './data/portfolio';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SkillBoard } from './components/SkillBoard';
import { EngineeringProcess } from './components/EngineeringProcess';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Credentials } from './components/Credentials';
import { ResumeSection } from './components/ResumeSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDialog } from './components/ProjectDialog';

export function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [activePiece, setActivePiece] = useState<PieceName>('Knight');
  const [openProjectId, setOpenProjectId] = useState<ProjectId | null>(null);

  const handleLoadingComplete = useCallback(() => {
    setLoadingDone(true);
  }, []);

  const cyclePiece = () => {
    const idx = SKILL_PIECES.findIndex((p) => p.name === activePiece);
    const next = SKILL_PIECES[(idx + 1) % SKILL_PIECES.length];
    setActivePiece(next.name);
  };

  const openProject = openProjectId ? getProjectById(openProjectId) : null;

  return (
    <div id="top" className="paper-grain min-h-screen bg-[#f4efe6] text-[#251b1c]">
      {!loadingDone && <LoadingScreen onComplete={handleLoadingComplete} />}

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero activePiece={activePiece} onCyclePiece={cyclePiece} />
        <SkillBoard
          activePieceName={activePiece}
          onSelectPiece={setActivePiece}
          onOpenProject={setOpenProjectId}
        />
        <EngineeringProcess onOpenProject={setOpenProjectId} />
        <Projects onOpenProject={setOpenProjectId} />
        <About activePiece={activePiece} />
        <Credentials onOpenProject={setOpenProjectId} />
        <ResumeSection />
      </main>

      <ContactFooter />

      <ProjectDialog project={openProject} onClose={() => setOpenProjectId(null)} />
    </div>
  );
}

export default App;
