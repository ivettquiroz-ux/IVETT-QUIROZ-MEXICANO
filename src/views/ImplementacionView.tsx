import { ChapterFooterNav } from '../components/ChapterFooterNav';
import { PortfolioImage } from '../components/PortfolioImage';
import { SectionHeader } from '../components/SectionHeader';
import { IMAGES, SectionId } from '../data/portfolioData';

interface ImplementacionViewProps {
  onNavigate: (section: SectionId) => void;
}

export function ImplementacionView({ onNavigate }: ImplementacionViewProps) {
  return (
    <main
      id="implementacion"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        chapterBadge="Capítulo 2"
        badgeIcon="extension"
        metaLabel="2 Fases · 3.° Preescolar"
        title="Implementación en el aula"
        subtitle="Evolución de la propuesta didáctica desde el primer prototipo en mesa hasta la experiencia vivencial en el patio escolar."
      />

      {/* Two Large Implementation Cards */}
      <section aria-label="Versiones de implementación" className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Card 1: Primera Implementación: Versión 1.0 */}
        <article className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-4">
          <header className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-lg bg-soft-yellow text-on-soft-yellow flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  view_in_ar
                </span>
              </div>
              <div className="min-w-0">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  Primera implementación
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Versión 1.0
                </h2>
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-soft-yellow text-on-soft-yellow">
              <span className="font-label text-label-md">Aula</span>
            </span>
          </header>

          {/* Photo Slot */}
          <figure className="rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40">
            <PortfolioImage
              src={IMAGES.implV1}
              alt="Alumna de preescolar construyendo un puente con bloques de colores en la versión 1.0"
              className="w-full h-44 object-cover"
            />
          </figure>

          {/* Brief Description */}
          <div className="flex flex-col gap-1.5">
            <h3 className="font-label text-label-md text-light-primary">
              Descripción de la experiencia
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Se presentó el microcuento digital y se invitó a los alumnos a construir un puente
              utilizando bloques de construcción. Posteriormente, colocaron un conejito de plástico
              sobre las estructuras para comprobar si podían sostenerlo.
            </p>
          </div>

          {/* Materials Used */}
          <div className="flex flex-col gap-2">
            <h3 className="font-label text-label-md text-light-primary">Materiales utilizados</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface">
                <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                  tablet_mac
                </span>
                <span className="font-label text-label-md">Microcuento digital</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface">
                <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                  toys
                </span>
                <span className="font-label text-label-md">Bloques de construcción</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface">
                <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                  cruelty_free
                </span>
                <span className="font-label text-label-md">Conejito de plástico</span>
              </span>
            </div>
          </div>

          {/* Purpose */}
          <div className="mt-auto rounded-lg bg-light-surface-container-low p-3.5 flex items-start gap-2.5">
            <span
              className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              flag
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-md text-light-on-surface">
                Propósito de la actividad
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Explorar soluciones iniciales y verificar si las estructuras soportaban al personaje.
              </p>
            </div>
          </div>
        </article>

        {/* Card 2: Segunda Implementación: Versión 2.0 */}
        <article className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-4">
          <header className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-lg bg-sage-tint text-on-sage-tint flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  nature_people
                </span>
              </div>
              <div className="min-w-0">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  Segunda implementación
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Versión 2.0
                </h2>
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-sage-tint text-on-sage-tint">
              <span className="font-label text-label-md">Patio escolar</span>
            </span>
          </header>

          {/* Photo Slot */}
          <figure className="rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40">
            <PortfolioImage
              src={IMAGES.implV2}
              alt="Alumno cruzando el charco del patio escolar sobre piezas amarillas de circuito en la versión 2.0"
              className="w-full h-44 object-cover"
            />
          </figure>

          {/* Brief Description */}
          <div className="flex flex-col gap-1.5">
            <h3 className="font-label text-label-md text-light-primary">
              Descripción de la experiencia
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Se conservó el microcuento digital, pero se transformó el reto en una experiencia
              vivencial. Los alumnos tuvieron que encontrar una manera de cruzar un charco de agua
              ubicado en el patio escolar, utilizando bloques de construcción, bolsas, material
              deportivo y didáctico utilizado para circuitos, así como piedras.
            </p>
          </div>

          {/* Materials Used */}
          <div className="flex flex-col gap-2">
            <h3 className="font-label text-label-md text-light-primary">Materiales utilizados</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface">
                <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                  toys
                </span>
                <span className="font-label text-label-md">Bloques</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface">
                <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                  shopping_bag
                </span>
                <span className="font-label text-label-md">Bolsas</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface">
                <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                  directions_run
                </span>
                <span className="font-label text-label-md">Material de circuitos</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface">
                <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                  landscape
                </span>
                <span className="font-label text-label-md">Piedras</span>
              </span>
            </div>
          </div>

          {/* Purpose */}
          <div className="mt-auto rounded-lg bg-light-surface-container-low p-3.5 flex items-start gap-2.5">
            <span
              className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              flag
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-md text-light-on-surface">
                Propósito de la actividad
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Resolver un problema real en el patio mediante exploración física, selección de
                materiales y toma de decisiones autónoma.
              </p>
            </div>
          </div>
        </article>
      </section>

      {/* Visual Comparison & Principal Improvement */}
      <section
        aria-labelledby="comparison-heading"
        className="bg-light-surface-container rounded-xl p-5 lg:p-6 flex flex-col gap-4"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              compare_arrows
            </span>
          </div>
          <div>
            <h2 id="comparison-heading" className="font-headline text-headline-sm text-light-on-surface">
              Comparación entre versiones
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Evolución de la experiencia de aprendizaje
            </p>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant/50 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">Versión 1.0</span>
              <span className="font-mono text-mono-sm text-on-soft-yellow bg-soft-yellow px-2.5 py-0.5 rounded-full">
                Escala mesa
              </span>
            </div>
            <ul className="flex flex-col gap-1.5">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-label-lg text-light-on-surface-variant shrink-0" aria-hidden="true">
                  desk
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Construcción con bloques en el aula
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-label-lg text-light-on-surface-variant shrink-0" aria-hidden="true">
                  cruelty_free
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Prueba simbólica con conejito
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-light-surface-container-lowest rounded-lg p-4 border border-light-primary/40 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">Versión 2.0</span>
              <span className="font-mono text-mono-sm text-on-sage-tint bg-sage-tint px-2.5 py-0.5 rounded-full">
                Vivencial
              </span>
            </div>
            <ul className="flex flex-col gap-1.5">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-label-lg text-light-primary shrink-0" aria-hidden="true">
                  park
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Reto real en charco del patio escolar
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-label-lg text-light-primary shrink-0" aria-hidden="true">
                  diversity_3
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Múltiples materiales y prueba corporal
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Principal Mejora Callout */}
        <div className="rounded-lg bg-soft-yellow/65 p-4 flex items-start gap-3">
          <span
            className="material-symbols-outlined text-headline-sm text-on-soft-yellow shrink-0 mt-0.5 material-icon-filled"
            aria-hidden="true"
          >
            auto_awesome
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-md text-on-soft-yellow">Principal mejora</h3>
            <p className="font-body text-body-md text-on-soft-yellow text-pretty">
              La segunda aplicación permitió relacionar la historia con una situación concreta del
              entorno escolar, ampliando las oportunidades de exploración, experimentación y toma de
              decisiones.
            </p>
          </div>
        </div>
      </section>

      <ChapterFooterNav
        prevLabel="Regresar a El proyecto"
        prevSection="el-proyecto"
        nextLabel="Continuar a Evidencias"
        nextSection="evidencias"
        onNavigate={onNavigate}
      />
    </main>
  );
}
