import { useEffect, useRef, useState } from 'react';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import { PortfolioImage } from '../components/PortfolioImage';
import { SectionHeader } from '../components/SectionHeader';
import { EVIDENCES, EvidenceItem, SectionId } from '../data/portfolioData';

interface EvidenciasViewProps {
  onNavigate: (section: SectionId) => void;
}

export function EvidenciasView({ onNavigate }: EvidenciasViewProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  const selectedEvidence: EvidenceItem | null =
    selectedIndex !== null ? EVIDENCES[selectedIndex] ?? null : null;

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (selectedIndex === null && dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % EVIDENCES.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + EVIDENCES.length) % EVIDENCES.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const closeLightbox = () => setSelectedIndex(null);

  return (
    <main
      id="evidencias"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      {/* Evidence Lightbox Modal */}
      <dialog
        ref={lightboxRef}
        aria-labelledby="lightbox-title"
        onClose={closeLightbox}
        onClick={(e) => {
          if (e.target === lightboxRef.current) closeLightbox();
        }}
        className="m-auto w-[92vw] max-w-2xl bg-light-surface-container-lowest text-light-on-surface p-5 lg:p-6 rounded-xl shadow-lg border border-light-outline-variant/60 backdrop:bg-light-inverse-surface/50"
      >
        {selectedEvidence && (
          <>
            <header className="flex items-start justify-between gap-3 pb-4 border-b border-light-outline-variant/60">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-light-primary">
                  {selectedEvidence.num}
                </span>
                <h2 id="lightbox-title" className="font-headline text-headline-sm text-light-on-surface">
                  {selectedEvidence.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Cerrar vista ampliada"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="pt-4 flex flex-col gap-4">
              <PortfolioImage
                src={selectedEvidence.imageUrl}
                alt={selectedEvidence.imageAlt}
                fallbackLabel={selectedEvidence.title}
                className="w-full h-64 sm:h-80 object-contain rounded-lg bg-light-surface-container border border-light-outline-variant/60"
              />

              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-primary">
                  Descripción de la actividad
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {selectedEvidence.description}
                </p>
              </div>

              <div className="rounded-lg bg-sage-tint/50 p-3.5 flex flex-col gap-1">
                <span className="font-label text-label-md text-on-sage-tint">
                  Interpretación pedagógica
                </span>
                <p className="font-body text-body-md text-on-sage-tint text-pretty">
                  {selectedEvidence.interpretation}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant/40">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      ((selectedIndex ?? 0) - 1 + EVIDENCES.length) % EVIDENCES.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_left
                  </span>
                  <span className="font-label text-label-md whitespace-nowrap">Anterior</span>
                </button>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {(selectedIndex ?? 0) + 1} / {EVIDENCES.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(((selectedIndex ?? 0) + 1) % EVIDENCES.length)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change"
                >
                  <span className="font-label text-label-md whitespace-nowrap">Siguiente</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>

      <SectionHeader
        chapterBadge="Capítulo 3"
        badgeIcon="photo_library"
        metaLabel="9 Evidencias originales"
        title="Evidencias de implementación"
        subtitle="Galería con nueve evidencias de la intervención en 3.° de preescolar. Toca cualquier fotografía o espacio para ampliarlo."
      />

      {/* 9 Evidence Cards Grid (1 col mobile, 2 cols desktop) */}
      <section aria-label="Galería de nueve evidencias" className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {EVIDENCES.map((item, idx) => (
          <article
            key={item.num}
            className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3.5"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-soft-yellow text-on-soft-yellow">
                {item.num}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container text-light-primary hover:bg-sage-tint transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  zoom_in
                </span>
                <span className="font-label text-label-md">Ampliar</span>
              </button>
            </header>

            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Ampliar fotografía de ${item.num}: ${item.title}`}
              className="group w-full h-44 rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant/50 hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <PortfolioImage
                src={item.imageUrl}
                alt={item.imageAlt}
                fallbackLabel={item.title}
                className="w-full h-full object-cover"
              />
            </button>

            <h2 className="font-title text-title-md text-light-on-surface text-balance">
              {item.title}
            </h2>

            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-primary">
                Descripción de la actividad
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </div>

            <div className="mt-auto rounded-lg bg-sage-tint/50 p-3 flex flex-col gap-0.5">
              <span className="font-label text-label-md text-on-sage-tint">
                Interpretación pedagógica
              </span>
              <p className="font-body text-body-md text-on-sage-tint text-pretty">
                {item.interpretation}
              </p>
            </div>
          </article>
        ))}
      </section>

      <ChapterFooterNav
        prevLabel="Regresar a Implementación"
        prevSection="implementacion"
        nextLabel="Continuar a Evolución del prototipo"
        nextSection="evolucion"
        onNavigate={onNavigate}
      />
    </main>
  );
}
