import { ChapterFooterNav } from '../components/ChapterFooterNav';
import { SectionHeader } from '../components/SectionHeader';
import { SectionId } from '../data/portfolioData';

interface ElProyectoViewProps {
  onNavigate: (section: SectionId) => void;
}

const SKILLS = [
  'Autonomía',
  'Resolución de problemas',
  'Creatividad',
  'Perseverancia',
  'Toma de decisiones',
  'Comunicación y colaboración',
];

export function ElProyectoView({ onNavigate }: ElProyectoViewProps) {
  return (
    <main
      id="el-proyecto"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        chapterBadge="Capítulo 1"
        badgeIcon="lightbulb"
        metaLabel="3.° de Preescolar"
        title="El proyecto"
        subtitle='Fundamentos pedagógicos de la intervención "¿Cómo ayudarías al personaje?", orientada a fortalecer la autonomía y la resolución de problemas.'
      />

      {/* Four Core Project Cards */}
      <section aria-label="Ejes del proyecto" className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Card 1: Problemática identificada */}
        <article className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3.5">
          <header className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-soft-yellow text-on-soft-yellow flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                psychology_alt
              </span>
            </div>
            <div className="min-w-0">
              <h2 className="font-title text-title-md text-light-on-surface">
                Problemática identificada
              </h2>
              <p className="font-label text-label-md text-light-on-surface-variant">
                Diagnóstico inicial del grupo
              </p>
            </div>
          </header>
          <div className="flex flex-col gap-2">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Se identificó que algunos alumnos de tercer grado de educación preescolar presentaban
              dificultades para resolver situaciones problemáticas de manera autónoma. En algunas
              ocasiones esperaban indicaciones de la docente, solicitaban ayuda rápidamente o
              abandonaban la actividad cuando sus primeros intentos no funcionaban.
            </p>
          </div>
        </article>

        {/* Card 2: Propósito de la intervención */}
        <article className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3.5">
          <header className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-sage-tint text-on-sage-tint flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                track_changes
              </span>
            </div>
            <div className="min-w-0">
              <h2 className="font-title text-title-md text-light-on-surface">
                Propósito de la intervención
              </h2>
              <p className="font-label text-label-md text-light-on-surface-variant">
                Meta educativa central
              </p>
            </div>
          </header>
          <div className="flex flex-col gap-2">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Fortalecer la autonomía y la resolución de problemas mediante una experiencia vivencial
              que permita a los alumnos proponer soluciones, seleccionar materiales, experimentar,
              comprobar sus ideas y realizar modificaciones.
            </p>
          </div>
        </article>

        {/* Card 3: Descripción de la propuesta */}
        <article className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3.5">
          <header className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-sage-tint text-on-sage-tint flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                auto_stories
              </span>
            </div>
            <div className="min-w-0">
              <h2 className="font-title text-title-md text-light-on-surface">
                Descripción de la propuesta
              </h2>
              <p className="font-label text-label-md text-light-on-surface-variant">
                Estrategia didáctica
              </p>
            </div>
          </header>
          <div className="flex flex-col gap-2">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Se diseñó un microcuento digital titulado «¿Cómo ayudarías al personaje?», en el que
              un conejito necesita cruzar un río sin contar con un puente. La historia se utilizó
              como punto de partida para presentar un reto que posteriormente se relacionó con una
              situación real del patio escolar.
            </p>
          </div>
        </article>

        {/* Card 4: Habilidades que se busca fortalecer */}
        <article className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3.5">
          <header className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-soft-yellow text-on-soft-yellow flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                school
              </span>
            </div>
            <div className="min-w-0">
              <h2 className="font-title text-title-md text-light-on-surface">
                Habilidades que se busca fortalecer
              </h2>
              <p className="font-label text-label-md text-light-on-surface-variant">
                Competencias clave
              </p>
            </div>
          </header>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SKILLS.map((skill) => (
              <li key={skill} className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {skill}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <ChapterFooterNav
        prevLabel="Regresar al inicio"
        prevSection="inicio"
        nextLabel="Continuar a Implementación"
        nextSection="implementacion"
        onNavigate={onNavigate}
      />
    </main>
  );
}
