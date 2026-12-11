import { ChapterFooterNav } from '../components/ChapterFooterNav';
import { SectionHeader } from '../components/SectionHeader';
import { SectionId } from '../data/portfolioData';

interface ReflexionViewProps {
  onNavigate: (section: SectionId) => void;
}

const PILLARS = [
  {
    icon: 'face',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    title: 'Alumno al centro',
    description:
      'Colocar al estudiante como protagonista activo permite que construya aprendizajes duraderos a partir de sus propias decisiones.',
  },
  {
    icon: 'autorenew',
    iconBg: 'bg-soft-yellow text-on-soft-yellow',
    title: 'Aprender de los errores',
    description:
      'Tanto para los niños como para la docente, el error deja de ser un obstáculo y se convierte en el punto de partida para mejorar.',
  },
  {
    icon: 'fact_check',
    iconBg: 'bg-soft-yellow text-on-soft-yellow',
    title: 'Evaluar intervenciones',
    description:
      'Analizar lo que ocurre en cada aplicación brinda evidencias reales para ajustar materiales, consignas y espacios.',
  },
  {
    icon: 'trending_up',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    title: 'Mejora continua',
    description:
      'Refinar continuamente la práctica docente mantiene viva la innovación y responde mejor a las necesidades del grupo.',
  },
];

export function ReflexionView({ onNavigate }: ReflexionViewProps) {
  return (
    <main
      id="reflexion"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        chapterBadge="Capítulo 7"
        badgeIcon="auto_awesome"
        metaLabel="Cierre del portafolio"
        title="Reflexión final"
        subtitle="Balance docente sobre el proceso de innovación educativa y los aprendizajes construidos junto con el grupo de tercer grado."
      />

      {/* Teacher Reflection Card */}
      <section
        aria-labelledby="teacher-reflection-heading"
        className="bg-light-surface-container-lowest rounded-xl p-5 lg:p-6 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3.5"
      >
        <header className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-sage-tint text-on-sage-tint flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              edit_note
            </span>
          </div>
          <div>
            <h2
              id="teacher-reflection-heading"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              Reflexión docente
            </h2>
            <p className="font-label text-label-md text-light-on-surface-variant">
              Sobre la experiencia vivida en el aula y el patio escolar
            </p>
          </div>
        </header>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
          Diseñar e implementar esta propuesta permitió mirar la práctica docente desde una
          perspectiva más flexible y cercana. Al observar cómo los niños pasaban de esperar
          indicaciones a proponer soluciones reales, quedó claro que el verdadero valor de innovar
          reside en transformar cada reto en una oportunidad de autonomía.
        </p>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
          Asimismo, esta experiencia confirmó que la innovación educativa digital no consiste
          únicamente en integrar o utilizar materiales digitales en el aula, sino en emplearlos con
          una intencionalidad pedagógica clara y una finalidad significativa: despertar la
          curiosidad de los alumnos, movilizar su pensamiento reflexivo y vincular los recursos
          digitales con situaciones reales que fortalezcan su capacidad para resolver problemas.
        </p>
      </section>

      {/* Four Key Pillars of Teaching Practice */}
      <section aria-labelledby="pillars-heading" className="flex flex-col gap-4">
        <h2 id="pillars-heading" className="font-headline text-headline-sm text-light-on-surface">
          Pilares de la práctica educativa
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="h-full bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg ${pillar.iconBg} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{pillar.title}</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Closing Quote Card */}
      <section
        aria-label="Frase de cierre"
        className="rounded-xl bg-sage-tint p-6 lg:p-8 flex flex-col gap-4 border border-light-primary/20"
      >
        <div className="flex items-center gap-2 text-on-sage-tint">
          <span
            className="material-symbols-outlined text-headline-md material-icon-filled"
            aria-hidden="true"
          >
            format_quote
          </span>
          <span className="font-mono text-mono-sm">Síntesis de innovación</span>
        </div>

        <blockquote className="font-headline text-headline-sm lg:text-headline-md text-on-sage-tint text-balance">
          «Innovar significa aprender de la experiencia, mejorar la práctica docente y colocar al
          alumno en el centro de su aprendizaje».
        </blockquote>

        <footer className="flex items-center gap-3 pt-2 border-t border-on-sage-tint/15">
          <div className="w-9 h-9 rounded-full bg-soft-yellow text-on-soft-yellow flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person
            </span>
          </div>
          <div>
            <p className="font-label text-label-lg text-on-sage-tint">Ivett Quiroz Mexicano</p>
            <p className="font-label text-label-md text-on-sage-tint">
              Portafolio Digital de Innovación Educativa
            </p>
          </div>
        </footer>
      </section>

      <ChapterFooterNav
        prevLabel="Regresar a Análisis y aprendizajes"
        prevSection="analisis"
        nextLabel="Regresar al inicio"
        nextSection="inicio"
        nextIcon="home"
        onNavigate={onNavigate}
      />
    </main>
  );
}
