import { ReactNode, useEffect, useRef } from 'react';
import { PORTFOLIO_SECTIONS, SectionId } from '../data/portfolioData';

interface AppShellProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  drawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
  children: ReactNode;
}

export function AppShell({
  activeSection,
  onNavigate,
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  children,
}: AppShellProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  const handleNavClick = (id: SectionId) => {
    onNavigate(id);
    onCloseDrawer();
  };

  const isBottomMoreActive =
    activeSection !== 'inicio' &&
    activeSection !== 'el-proyecto' &&
    activeSection !== 'evidencias';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-background text-light-on-surface">
      {/* Desktop Persistent Navigation Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:h-screen bg-light-surface-container-lowest border-r border-light-outline-variant/60 p-6 justify-between sticky top-0">
        <div className="flex flex-col gap-6">
          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-3 text-left rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <div className="w-10 h-10 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                menu_book
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-primary">Portafolio Digital</p>
              <p className="font-label text-label-md text-light-on-surface-variant">
                Innovación Educativa
              </p>
            </div>
          </button>

          <nav aria-label="Secciones del portafolio" className="flex flex-col gap-1.5">
            {PORTFOLIO_SECTIONS.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'bg-sage-tint text-on-sage-tint'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      isActive ? 'material-icon-filled' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-lg whitespace-nowrap truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="rounded-xl bg-light-surface-container p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-soft-yellow text-on-soft-yellow flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-label text-label-md text-light-on-surface truncate">
              Ivett Quiroz Mexicano
            </p>
            <p className="font-label text-label-md text-light-on-surface-variant">
              3.° de Preescolar
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      <dialog
        ref={dialogRef}
        aria-labelledby="drawer-left-01-title"
        onClose={onCloseDrawer}
        onClick={(e) => {
          if (e.target === dialogRef.current) onCloseDrawer();
        }}
        className="m-0 min-h-screen w-80 max-w-[85vw] bg-light-surface-container-lowest text-light-on-surface p-5 rounded-r-xl shadow-lg backdrop:bg-light-inverse-surface/40"
      >
        <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant/60">
          <div className="flex flex-col">
            <h2 id="drawer-left-01-title" className="font-title text-title-md text-light-on-surface">
              Menú del portafolio
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant">
              8 secciones del proyecto
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label="Cerrar menú de navegación"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <nav aria-label="Navegación móvil" className="pt-4 flex flex-col gap-1.5">
          {PORTFOLIO_SECTIONS.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-sage-tint text-on-sage-tint'
                    : 'text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-title-md ${
                    isActive ? 'material-icon-filled' : 'text-light-primary'
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-label text-label-lg">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </dialog>

      {/* Main App Shell */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-12">
        {/* Mobile Top App Bar */}
        <header className="lg:hidden sticky top-0 z-20 bg-light-background/95 backdrop-blur-sm border-b border-light-outline-variant/50 px-5 py-3.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-2.5 min-w-0 text-left"
          >
            <div className="w-9 h-9 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                menu_book
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-primary truncate">
                Portafolio Digital
              </p>
              <p className="font-label text-label-md text-light-on-surface-variant truncate">
                Innovación Educativa
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Abrir menú de navegación"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high active:scale-95 transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              menu
            </span>
          </button>
        </header>

        {children}

        {/* Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Barra de navegación rápida"
          className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant/60 px-3 py-2 grid grid-cols-4 items-center"
        >
          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            aria-current={activeSection === 'inicio' ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-lg ${
              activeSection === 'inicio'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-headline-sm ${
                activeSection === 'inicio' ? 'material-icon-filled' : ''
              }`}
              aria-hidden="true"
            >
              home
            </span>
            <span className="font-label text-label-md">Inicio</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('el-proyecto')}
            aria-current={activeSection === 'el-proyecto' ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-lg ${
              activeSection === 'el-proyecto'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-headline-sm ${
                activeSection === 'el-proyecto' ? 'material-icon-filled' : ''
              }`}
              aria-hidden="true"
            >
              lightbulb
            </span>
            <span className="font-label text-label-md">Proyecto</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('evidencias')}
            aria-current={activeSection === 'evidencias' ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-lg ${
              activeSection === 'evidencias'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-headline-sm ${
                activeSection === 'evidencias' ? 'material-icon-filled' : ''
              }`}
              aria-hidden="true"
            >
              photo_library
            </span>
            <span className="font-label text-label-md">Evidencias</span>
          </button>

          <button
            type="button"
            onClick={onOpenDrawer}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-lg ${
              isBottomMoreActive
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-headline-sm ${
                isBottomMoreActive ? 'material-icon-filled' : ''
              }`}
              aria-hidden="true"
            >
              apps
            </span>
            <span className="font-label text-label-md">Secciones</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
