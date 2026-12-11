import { IMAGES, PORTFOLIO_SECTIONS, SectionId } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';

interface InicioViewProps {
  onNavigate: (section: SectionId) => void;
}

export function InicioView({ onNavigate }: InicioViewProps) {
  const chapters = PORTFOLIO_SECTIONS.filter((s) => s.id !== 'inicio');

  const scrollToSections = () => {
    const el = document.getElementById('secciones-portafolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main
      id="inicio"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      {/* Hero Card: Illustration + Title + Author + CTA */}
      <section
        aria-labelledby="hero-title"
        className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 shadow-sm overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Illustration Frame */}
          <div className="lg:col-span-6 bg-light-surface-container p-4 lg:p-6">
            <div className="relative rounded-lg overflow-hidden bg-light-surface-container-low">
              <PortfolioImage
                src={IMAGES.microcuentoCover}
                alt="Portada del microcuento digital El conejo y el puente roto"
                className="w-full h-56 sm:h-64 lg:h-72 object-cover"
              />
              <div className="absolute bottom-3 left-3">
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-yellow text-on-soft-yellow shadow-sm"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    school
                  </span>
                  <span className="font-label text-label-md">3.° de Preescolar</span>
                </span>
              </div>
            </div>
          </div>

          {/* Hero Copy & Primary Action */}
          <div className="lg:col-span-6 p-5 lg:p-8 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-light-primary">
                Portafolio Digital de Innovación Educativa
              </span>

              <h1
                id="hero-title"
                className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
              >
                ¿Cómo ayudarías al personaje?
              </h1>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                Intervención pedagógica enfocada en fortalecer la autonomía y la resolución de
                problemas mediante retos creativos en el aula.
              </p>
            </div>

            {/* Author Row */}
            <div className="flex items-center gap-3 py-2.5 px-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant/40">
              <div className="w-9 h-9 rounded-full bg-sage-tint text-on-sage-tint flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  person
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Autora del proyecto
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Ivett Quiroz Mexicano
                </span>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToSections}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 shadow-sm hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:scale-95 transition-transform duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_stories
                </span>
                <span className="font-label text-label-lg whitespace-nowrap">
                  Explorar portafolio
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Focus Cards (Autonomía & Resolución de problemas) */}
      <section aria-label="Propósitos de la intervención" className="grid grid-cols-2 gap-3 lg:gap-4">
        <div className="bg-sage-tint/70 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              emoji_people
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-title text-title-md text-on-sage-tint">Autonomía</p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Toma de decisiones
            </p>
          </div>
        </div>

        <div className="bg-soft-yellow/60 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-tertiary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              build_circle
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-title text-title-md text-on-soft-yellow">Resolución</p>
            <p className="font-body text-body-md text-light-on-surface-variant">Retos prácticos</p>
          </div>
        </div>
      </section>

      {/* Quick Gallery Preview */}
      <section
        id="evidencias"
        aria-labelledby="gallery-heading"
        className="bg-light-surface-container rounded-xl p-5 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="gallery-heading" className="font-headline text-headline-sm text-light-on-surface">
              Galería del proyecto
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Registro vivencial del proceso de exploración, toma de decisiones y resolución de
              problemas en 3.° de preescolar
            </p>
          </div>
          <span
            role="status"
            className="shrink-0 inline-flex items-center justify-center px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant/60"
          >
            <span className="font-label text-label-md tabular-nums whitespace-nowrap">1 álbum</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('evidencias')}
          className="group text-left bg-light-surface-container-lowest rounded-lg p-3 border border-light-outline-variant/50 hover:border-light-primary transition-colors duration-state-change flex flex-col gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <figure className="flex flex-col gap-2.5 w-full">
            <PortfolioImage
              src={IMAGES.patioCircuito}
              alt="Alumnos de preescolar colocando barras y bases de circuito para cruzar el charco del patio escolar"
              className="w-full h-52 sm:h-64 object-cover rounded-md"
            />
            <figcaption className="flex flex-col gap-1.5 px-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-title-md text-light-on-surface">
                  Construcción colaborativa de soluciones en el patio escolar
                </span>
                <span className="inline-flex items-center gap-1 text-light-primary shrink-0">
                  <span className="font-label text-label-md whitespace-nowrap">Ver galería</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Los alumnos trasladan el reto del microcuento digital a una situación real,
                seleccionando materiales, probando estrategias y colaborando entre pares para cruzar
                el charco.
              </p>
            </figcaption>
          </figure>
        </button>
      </section>

      {/* Portfolio Sections Grid (All 7 chapters as app cards) */}
      <section
        id="secciones-portafolio"
        aria-labelledby="sections-heading"
        className="flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h2 id="sections-heading" className="font-headline text-headline-sm text-light-on-surface">
            Recorrido del portafolio
          </h2>
          <span className="font-label text-label-md text-light-on-surface-variant">
            7 capítulos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {chapters.map((chapter) => {
            const isFeatured = chapter.id === 'reflexion';
            const badgeColors =
              chapter.accentVariant === 'sage'
                ? 'bg-sage-tint text-on-sage-tint'
                : 'bg-soft-yellow text-on-soft-yellow';

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigate(chapter.id)}
                className={`${
                  isFeatured ? 'sm:col-span-2' : ''
                } text-left bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant/60 shadow-sm hover:bg-light-surface-container-low transition-colors duration-state-change flex items-center gap-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary`}
              >
                <div
                  className={`w-11 h-11 rounded-md ${badgeColors} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    {chapter.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {chapter.label}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {chapter.subtitle}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
