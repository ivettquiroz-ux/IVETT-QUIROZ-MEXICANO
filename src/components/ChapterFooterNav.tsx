import { SectionId } from '../data/portfolioData';

interface ChapterFooterNavProps {
  prevLabel: string;
  prevSection: SectionId;
  nextLabel: string;
  nextSection: SectionId;
  nextIcon?: string;
  onNavigate: (section: SectionId) => void;
}

export function ChapterFooterNav({
  prevLabel,
  prevSection,
  nextLabel,
  nextSection,
  nextIcon = 'arrow_forward',
  onNavigate,
}: ChapterFooterNavProps) {
  return (
    <section
      aria-label="Navegación entre secciones"
      className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2"
    >
      <button
        type="button"
        onClick={() => onNavigate(prevSection)}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-5 py-3 hover:bg-light-surface-container-high active:scale-95 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          arrow_back
        </span>
        <span className="font-label text-label-lg whitespace-nowrap">{prevLabel}</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate(nextSection)}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
      >
        {nextIcon === 'home' && (
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            home
          </span>
        )}
        <span className="font-label text-label-lg whitespace-nowrap">{nextLabel}</span>
        {nextIcon !== 'home' && (
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {nextIcon}
          </span>
        )}
      </button>
    </section>
  );
}
