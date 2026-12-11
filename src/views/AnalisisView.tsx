import { ChapterFooterNav } from '../components/ChapterFooterNav';
import { SectionHeader } from '../components/SectionHeader';
import { SectionId } from '../data/portfolioData';

interface AnalisisViewProps {
  onNavigate: (section: SectionId) => void;
}

const MULTIMEDIA_PRINCIPLES = [
  {
    icon: 'perm_media',
    title: 'Principio Multimedia',
    description:
      'Combinación de ilustraciones claras del conejito y narración breve para facilitar la comprensión en preescolar.',
  },
  {
    icon: 'filter_none',
    title: 'Principio de Coherencia',
    description:
      'Eliminación de estímulos distractores en el microcuento digital para mantener la atención en el problema central.',
  },
  {
    icon: 'view_agenda',
    title: 'Principio de Segmentación',
    description:
      'Presentación del relato por escenas breves que permiten pausar, dialogar y anticipar soluciones en grupo.',
  },
  {
    icon: 'record_voice_over',
    title: 'Personalización',
    description:
      'Lenguaje cercano y pregunta directa al alumno («¿Cómo ayudarías al personaje?») para involucrarlo activamente.',
  },
];

export function AnalisisView({ onNavigate }: AnalisisViewProps) {
  return (
    <main
      id="analisis"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        chapterBadge="Capítulo 6"
        badgeIcon="insights"
        metaLabel="Sustento teórico-práctico"
        title="Análisis y aprendizajes"
        subtitle="Articulación entre el mapa de empatía, el diseño instruccional multimedia y el prototipado rápido en el aula."
      />

      {/* Síntesis central */}
      <section
        aria-label="Idea central del análisis"
        className="bg-sage-tint/55 rounded-xl p-5 flex items-start gap-3"
      >
        <span
          className="material-symbols-outlined text-headline-sm text-on-sage-tint shrink-0 mt-0.5"
          aria-hidden="true"
        >
          center_focus_strong
        </span>
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-sage-tint">El alumno al centro</span>
          <p className="font-body text-body-md text-on-sage-tint text-pretty max-w-prose">
            La relación entre estos tres elementos me permitió comprender la importancia de colocar
            al alumno en el centro de la innovación educativa.
          </p>
        </div>
      </section>

      {/* Apartado 1: Mapa de Empatía y Resultados */}
      <section
        aria-labelledby="empathy-heading"
        className="bg-light-surface-container-lowest rounded-xl p-5 lg:p-6 border border-light-outline-variant/60 shadow-sm flex flex-col gap-4"
      >
        <header className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-lg bg-sage-tint text-on-sage-tint flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              favorite
            </span>
          </div>
          <div className="min-w-0">
            <span className="font-mono text-mono-sm text-light-primary">Apartado 01</span>
            <h2 id="empathy-heading" className="font-headline text-headline-sm text-light-on-surface">
              Mapa de empatía y necesidades del grupo
            </h2>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-lg bg-light-surface-container-low p-4 flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-light-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                hearing
              </span>
              <span className="font-label text-label-lg">Necesidad identificada</span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              El mapa de empatía me ayudó a identificar las necesidades de los niños,
              principalmente fortalecer su autonomía y resolución de problemas.
            </p>
          </div>

          <div className="rounded-lg bg-soft-yellow/45 p-4 flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-on-soft-yellow">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                wb_sunny
              </span>
              <span className="font-label text-label-lg">Respuesta del diseño</span>
            </div>
            <p className="font-body text-body-md text-on-soft-yellow text-pretty">
              A partir de ello se diseñó una propuesta lúdica y cercana que invitara a cada niño a
              pensar y actuar por sí mismo.
            </p>
          </div>

          <div className="rounded-lg bg-sage-tint/55 p-4 flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-on-sage-tint">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                trending_up
              </span>
              <span className="font-label text-label-lg">Resultado observado</span>
            </div>
            <p className="font-body text-body-md text-on-sage-tint text-pretty">
              Mayor disposición para proponer ideas, experimentar con materiales y resolver retos
              sin depender del adulto.
            </p>
          </div>
        </div>
      </section>

      {/* Apartado 2: Diseño instruccional multimedia */}
      <section
        aria-labelledby="clark-mayer-heading"
        className="bg-light-surface-container rounded-xl p-5 lg:p-6 flex flex-col gap-4"
      >
        <header className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-lg bg-soft-yellow text-on-soft-yellow flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              smart_display
            </span>
          </div>
          <div className="min-w-0">
            <span className="font-mono text-mono-sm text-light-primary">Apartado 02</span>
            <h2
              id="clark-mayer-heading"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              Diseño instruccional multimedia
            </h2>
          </div>
        </header>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
          A partir de las necesidades detectadas, el diseño instruccional multimedia permitió crear un
          microcuento digital atractivo que despertara su interés y los motivara a participar.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {MULTIMEDIA_PRINCIPLES.map((item) => (
            <article
              key={item.title}
              className="bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant/50 flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-2 text-light-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Apartado 3: Prototipado rápido y aprendizaje docente */}
      <section
        aria-labelledby="prototyping-heading"
        className="bg-light-surface-container-lowest rounded-xl p-5 lg:p-6 border border-light-outline-variant/60 shadow-sm flex flex-col gap-4"
      >
        <header className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-lg bg-sage-tint text-on-sage-tint flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              cycle
            </span>
          </div>
          <div className="min-w-0">
            <span className="font-mono text-mono-sm text-light-primary">Apartado 03</span>
            <h2
              id="prototyping-heading"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              Prototipado rápido en el aula y aprendizaje
            </h2>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-lg bg-light-surface-container-low p-4 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-primary">1. Llevar al aula</span>
            <h3 className="font-title text-title-md text-light-on-surface">Observación inicial</h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Mediante el prototipado rápido llevé la propuesta al aula y observé los resultados
              reales de los alumnos frente al reto.
            </p>
          </div>

          <div className="rounded-lg bg-light-surface-container-low p-4 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-primary">
              2. Incorporar mejoras
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">Conexión con lo real</h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Relacioné el reto del cuento con una situación real, donde los alumnos experimentaron
              y buscaron soluciones para cruzar un charco de agua.
            </p>
          </div>

          <div className="rounded-lg bg-soft-yellow/55 p-4 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-on-soft-yellow">
              3. Aprendizaje clave
            </span>
            <h3 className="font-title text-title-md text-on-soft-yellow">
              Sentido de la innovación
            </h3>
            <p className="font-body text-body-md text-on-soft-yellow text-pretty">
              Innovar no consiste solamente en utilizar tecnología, sino en diseñar experiencias
              significativas a partir de las necesidades de los alumnos, observar sus respuestas y
              mejorar para favorecer su aprendizaje y autonomía.
            </p>
          </div>
        </div>
      </section>

      <ChapterFooterNav
        prevLabel="Regresar a Impacto pedagógico"
        prevSection="impacto"
        nextLabel="Continuar a Reflexión final"
        nextSection="reflexion"
        onNavigate={onNavigate}
      />
    </main>
  );
}
