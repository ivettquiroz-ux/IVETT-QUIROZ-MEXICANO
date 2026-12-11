import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { PORTFOLIO_SECTIONS, SectionId } from './data/portfolioData';
import { AnalisisView } from './views/AnalisisView';
import { ElProyectoView } from './views/ElProyectoView';
import { EvidenciasView } from './views/EvidenciasView';
import { EvolucionView } from './views/EvolucionView';
import { ImpactoView } from './views/ImpactoView';
import { ImplementacionView } from './views/ImplementacionView';
import { InicioView } from './views/InicioView';
import { ReflexionView } from './views/ReflexionView';

const VALID_SECTIONS = new Set<SectionId>(PORTFOLIO_SECTIONS.map((s) => s.id));

function getInitialSection(): SectionId {
  const hash = window.location.hash.replace(/^#/, '') as SectionId;
  return VALID_SECTIONS.has(hash) ? hash : 'inicio';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialSection);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigateTo = useCallback((section: SectionId) => {
    setActiveSection(section);
    setDrawerOpen(false);
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, '', `#${section}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialSection();
      setActiveSection(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const sectionMeta = PORTFOLIO_SECTIONS.find((s) => s.id === activeSection);
    if (activeSection === 'inicio') {
      document.title = '¿Cómo ayudarías al personaje? — Portafolio Digital de Innovación Educativa';
    } else if (sectionMeta) {
      document.title = `${sectionMeta.label} — ¿Cómo ayudarías al personaje?`;
    }
  }, [activeSection]);

  return (
    <AppShell
      activeSection={activeSection}
      onNavigate={navigateTo}
      drawerOpen={drawerOpen}
      onOpenDrawer={() => setDrawerOpen(true)}
      onCloseDrawer={() => setDrawerOpen(false)}
    >
      {activeSection === 'inicio' && <InicioView onNavigate={navigateTo} />}
      {activeSection === 'el-proyecto' && <ElProyectoView onNavigate={navigateTo} />}
      {activeSection === 'implementacion' && <ImplementacionView onNavigate={navigateTo} />}
      {activeSection === 'evidencias' && <EvidenciasView onNavigate={navigateTo} />}
      {activeSection === 'evolucion' && <EvolucionView onNavigate={navigateTo} />}
      {activeSection === 'impacto' && <ImpactoView onNavigate={navigateTo} />}
      {activeSection === 'analisis' && <AnalisisView onNavigate={navigateTo} />}
      {activeSection === 'reflexion' && <ReflexionView onNavigate={navigateTo} />}
    </AppShell>
  );
}
