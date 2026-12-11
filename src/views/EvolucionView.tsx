import { ChapterFooterNav } from '../components/ChapterFooterNav';
import { SectionHeader } from '../components/SectionHeader';
import { SectionId } from '../data/portfolioData';

interface EvolucionViewProps {
  onNavigate: (section: SectionId) => void;
}

interface ImprovementArea {
  areaNum: string;
  title: string;
  icon: string;
  iconBg: string;
  v1: string;
  v2: string;
}

const IMPROVEMENT_AREAS: ImprovementArea[] = [
  {
    areaNum: 'Área 01',
    title: 'Vinculación con el contexto real',
    icon: 'park',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    v1: 'Reto acotado al espacio de mesa con un río imaginario y un personaje de juguete.',
    v2: 'Conexión directa con un charco real del patio escolar, dando sentido práctico y cotidiano al problema.',
  },
  {
    areaNum: 'Área 02',
    title: 'Exploración de materiales',
    icon: 'toys',
    iconBg: 'bg-soft-yellow text-on-soft-yellow',
    v1: 'Uso exclusivo de bloques de construcción de un mismo tipo para armar la estructura.',
    v2: 'Diversidad de recursos (bloques, bolsas, material de circuitos y piedras) para comparar resistencia y estabilidad.',
  },
  {
    areaNum: 'Área 03',
    title: 'Acompañamiento docente',
    icon: 'psychology',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    v1: 'Intervención frecuente para orientar la consigna y validar si la estructura sostenía al personaje.',
    v2: 'Mediación mediante preguntas abiertas que invitan a probar, observar fallas y decidir ajustes propios.',
  },
  {
    areaNum: 'Área 04',
    title: 'Socialización de aprendizajes',
    icon: 'forum',
    iconBg: 'bg-soft-yellow text-on-soft-yellow',
    v1: 'Intercambio breve por equipo sobre si el puente resistió o no al finalizar la actividad.',
    v2: 'Diálogo grupal activo durante y después del cruce, compartiendo estrategias, acuerdos y hallazgos.',
  },
  {
    areaNum: 'Área 05',
    title: 'Evaluación del aprendizaje',
    icon: 'fact_check',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    v1: 'Observación centrada en el producto final: si el puente lograba sostener al conejito.',
    v2: 'Valoración formativa del proceso completo: iniciativa, perseverancia ante el error, autonomía y colaboración.',
  },
];

export function EvolucionView({ onNavigate }: EvolucionViewProps) {
  return (
    <main
      id="evolucion"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        chapterBadge="Capítulo 4"
        badgeIcon="architecture"
        metaLabel="V1.0 → V2.0"
        title="Evolución y refinamiento del prototipo"
        subtitle="Transformación de la propuesta desde la primera aplicación en mesa hacia una experiencia vivencial enriquecida en cinco áreas clave."
      />

      {/* Visual Timeline Summary (V1.0 -> Refinamiento -> V2.0) */}
      <section
        aria-label="Línea de tiempo de transformación"
        className="bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg bg-soft-yellow/50 p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-on-soft-yellow">Etapa 1</span>
              <span className="material-symbols-outlined text-title-md text-on-soft-yellow" aria-hidden="true">
                looks_one
              </span>
            </div>
            <h2 className="font-title text-title-md text-on-soft-yellow">Versión 1.0 · Aula</h2>
            <p className="font-body text-body-md text-on-soft-yellow text-pretty">
              Reto simbólico con bloques de construcción y conejito de plástico en mesa.
            </p>
          </div>

          <div className="rounded-lg bg-light-surface-container p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-primary">Etapa 2</span>
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                sync_alt
              </span>
            </div>
            <h2 className="font-title text-title-md text-light-on-surface">Análisis y ajuste</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Se detectó la oportunidad de llevar el problema a una situación física y real del patio.
            </p>
          </div>

          <div className="rounded-lg bg-sage-tint/70 p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-on-sage-tint">Etapa 3</span>
              <span className="material-symbols-outlined text-title-md text-on-sage-tint" aria-hidden="true">
                looks_two
              </span>
            </div>
            <h2 className="font-title text-title-md text-on-sage-tint">Versión 2.0 · Patio</h2>
            <p className="font-body text-body-md text-on-sage-tint text-pretty">
              Cruce vivencial de un charco con materiales diversos, diálogo y prueba corporal.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Areas of Improvement (Comparative Cards) */}
      <section aria-labelledby="areas-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 id="areas-heading" className="font-headline text-headline-sm text-light-on-surface">
            Cinco áreas de mejora
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            Comparativa V1.0 vs V2.0
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {IMPROVEMENT_AREAS.map((area) => (
            <article
              key={area.areaNum}
              className="bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3.5"
            >
              <header className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg ${area.iconBg} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {area.icon}
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-mono-sm text-light-primary">{area.areaNum}</span>
                  <h3 className="font-title text-title-md text-light-on-surface">{area.title}</h3>
                </div>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-lg bg-soft-yellow/40 p-3.5 flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-soft-yellow">Versión 1.0</span>
                  <p className="font-body text-body-md text-on-soft-yellow text-pretty">{area.v1}</p>
                </div>
                <div className="rounded-lg bg-sage-tint/55 p-3.5 flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-sage-tint">Versión 2.0</span>
                  <p className="font-body text-body-md text-on-sage-tint text-pretty">{area.v2}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ChapterFooterNav
        prevLabel="Regresar a Evidencias"
        prevSection="evidencias"
        nextLabel="Continuar a Impacto pedagógico"
        nextSection="impacto"
        onNavigate={onNavigate}
      />
    </main>
  );
}
