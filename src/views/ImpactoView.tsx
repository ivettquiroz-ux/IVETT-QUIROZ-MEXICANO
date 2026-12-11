import { ChapterFooterNav } from '../components/ChapterFooterNav';
import { SectionHeader } from '../components/SectionHeader';
import { SectionId } from '../data/portfolioData';

interface ImpactoViewProps {
  onNavigate: (section: SectionId) => void;
}

const DIMENSIONS = [
  {
    title: 'Autonomía e iniciativa',
    icon: 'emoji_people',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    description:
      'Los alumnos comenzaron a proponer soluciones y actuar por cuenta propia sin esperar la aprobación constante de la docente.',
    wide: false,
  },
  {
    title: 'Resolución de problemas',
    icon: 'build_circle',
    iconBg: 'bg-soft-yellow text-on-soft-yellow',
    description:
      'Analizaron el espacio real del charco y probaron diferentes acomodos de materiales hasta lograr un cruce seguro.',
    wide: false,
  },
  {
    title: 'Perseverancia y reconocimiento del error',
    icon: 'autorenew',
    iconBg: 'bg-soft-yellow text-on-soft-yellow',
    description:
      'Cuando un material se hundía o resbalaba, los niños identificaban el fallo y modificaban su estrategia en lugar de abandonar la tarea.',
    wide: false,
  },
  {
    title: 'Toma de decisiones',
    icon: 'alt_route',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    description:
      'Seleccionaron con criterio qué objetos eran más estables o firmes (piedras, bloques, bases de circuito) según las condiciones del reto.',
    wide: false,
  },
  {
    title: 'Comunicación y colaboración',
    icon: 'diversity_3',
    iconBg: 'bg-sage-tint text-on-sage-tint',
    description:
      'Compartieron ideas en voz alta, escucharon las propuestas de sus compañeros y acordaron turnos y apoyos mutuos para cruzar el camino construido.',
    wide: true,
  },
];

const INDICATORS = [
  {
    num: 'Indicador 01',
    title: 'Iniciativa ante el reto',
    evidence:
      'Los alumnos observaron el charco, exploraron los materiales y comenzaron a proponer maneras de cruzarlo sin esperar indicaciones específicas.',
    interpretation:
      'Se favoreció la autonomía y la iniciativa, ya que los niños comenzaron a buscar soluciones utilizando sus propias ideas.',
  },
  {
    num: 'Indicador 02',
    title: 'Selección de materiales',
    evidence:
      'Los alumnos exploraron y eligieron bloques, piedras y bolsas para construir un camino que les permitiera cruzar el charco.',
    interpretation:
      'Se fortaleció la toma de decisiones y la creatividad al permitirles seleccionar los materiales que consideraban más adecuados.',
  },
  {
    num: 'Indicador 03',
    title: 'Comprobación y ajuste de ideas',
    evidence:
      'Los alumnos probaron diferentes materiales. Al observar que algunas piedras estaban mal colocadas y se movían, decidieron reacomodarlas para conseguir mayor estabilidad y poder cruzar.',
    interpretation:
      'Se favoreció el pensamiento reflexivo y la resolución de problemas, al reconocer que podían modificar sus ideas cuando algo no funcionaba.',
  },
  {
    num: 'Indicador 04',
    title: 'Persistencia ante la dificultad',
    evidence:
      'Cuando sus primeros intentos no funcionaron, los alumnos continuaron explorando, realizaron cambios y volvieron a intentarlo.',
    interpretation:
      'Se fortaleció la perseverancia y la confianza en sus capacidades, comprendiendo que los errores forman parte del aprendizaje.',
  },
  {
    num: 'Indicador 05',
    title: 'Acuerdos y diálogos entre pares',
    evidence:
      'Los alumnos compartieron materiales, intercambiaron ideas y participaron en la organización del camino para cruzar el charco.',
    interpretation:
      'Se promovieron la comunicación, la colaboración y el respeto por las ideas de los compañeros.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      '«Al principio no sabía cómo cruzar, pero después puse diferentes materiales hasta encontrar cómo pasar».',
    interpretation:
      'Refleja cómo el alumno supera la incertidumbre inicial mediante la exploración autónoma y la iniciativa propia para buscar soluciones.',
    footer: 'Testimonio 01 · Iniciativa',
    wide: false,
  },
  {
    quote:
      '«La piedra se movía porque estaba mal acomodada, después la pusimos bien y pudimos pasar».',
    interpretation:
      'Evidencia pensamiento reflexivo y relación causa-efecto al identificar la causa de la inestabilidad y corregir el acomodo para lograr el cruce.',
    footer: 'Testimonio 02 · Ajuste de ideas',
    wide: false,
  },
  {
    quote: '«Me gustó probar los materiales para encontrar cómo cruzar el charco».',
    interpretation:
      'Muestra disfrute e interés genuino por la experimentación directa, consolidando la curiosidad y la toma de decisiones al comparar recursos.',
    footer: 'Testimonio 03 · Experimentación',
    wide: false,
  },
  {
    quote:
      '«Primero no pudimos pasar, pero lo intentamos otra vez y cambiamos las cosas de lugar».',
    interpretation:
      'Manifiesta perseverancia ante el error y disposición para replantear su estrategia sin desistir tras un primer intento fallido.',
    footer: 'Testimonio 04 · Persistencia',
    wide: false,
  },
  {
    quote:
      '«Entre todos pusimos las piedras y los bloques para hacer el camino y ayudarnos a pasar».',
    interpretation:
      'Demuestra trabajo colaborativo, acuerdos entre pares y sentido de ayuda mutua para alcanzar una meta común.',
    footer: 'Testimonio 05 · Colaboración',
    wide: true,
  },
];

export function ImpactoView({ onNavigate }: ImpactoViewProps) {
  return (
    <main
      id="impacto"
      className="w-full max-w-5xl mx-auto px-5 lg:px-10 pt-5 lg:pt-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
    >
      <SectionHeader
        chapterBadge="Capítulo 5"
        badgeIcon="psychology"
        metaLabel="Valoración cualitativa"
        title="Impacto pedagógico"
        subtitle="Logros cualitativos observados en los alumnos de tercer grado de preescolar durante la experiencia vivencial."
      />

      {/* Five Pedagogical Impact Cards */}
      <section aria-labelledby="impact-cards-heading" className="flex flex-col gap-4">
        <h2 id="impact-cards-heading" className="font-headline text-headline-sm text-light-on-surface">
          Cinco dimensiones de logro
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {DIMENSIONS.map((dim) => (
            <article
              key={dim.title}
              className={`${
                dim.wide ? 'md:col-span-2' : 'h-full'
              } bg-light-surface-container-lowest rounded-xl p-5 border border-light-outline-variant/60 shadow-sm flex flex-col gap-3`}
            >
              <header className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg ${dim.iconBg} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {dim.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{dim.title}</h3>
              </header>
              <p
                className={`font-body text-body-md text-light-on-surface-variant text-pretty ${
                  dim.wide ? 'max-w-prose' : ''
                }`}
              >
                {dim.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Matrix of 5 Qualitative Learning Indicators */}
      <section
        aria-labelledby="matrix-heading"
        className="bg-light-surface-container rounded-xl p-5 lg:p-6 flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="matrix-heading" className="font-headline text-headline-sm text-light-on-surface">
              Matriz de indicadores cualitativos
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Cinco indicadores de observación directa registrados durante la experiencia
            </p>
          </div>
          <span className="font-mono text-mono-sm px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant/60 tabular-nums">
            5 indicadores
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {INDICATORS.map((ind) => (
            <div
              key={ind.num}
              className="bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant/50 grid grid-cols-1 lg:grid-cols-3 gap-3"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-light-primary">{ind.num}</span>
                <p className="font-title text-title-md text-light-on-surface">{ind.title}</p>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Evidencia
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {ind.evidence}
                </p>
              </div>
              <div className="rounded-md bg-sage-tint/45 p-3 flex flex-col gap-0.5">
                <span className="font-label text-label-md text-on-sage-tint">
                  Interpretación pedagógica
                </span>
                <p className="font-body text-body-md text-on-sage-tint text-pretty">
                  {ind.interpretation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Five Student Testimonials */}
      <section aria-labelledby="testimonials-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 id="testimonials-heading" className="font-headline text-headline-sm text-light-on-surface">
            Testimonios de alumnos
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            5 voces del aula
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.footer}
              className={`${
                item.wide ? 'md:col-span-2' : 'h-full'
              } bg-soft-yellow/45 rounded-xl p-5 flex flex-col gap-3`}
            >
              <span className="material-symbols-outlined text-headline-sm text-on-soft-yellow" aria-hidden="true">
                format_quote
              </span>
              <p
                className={`font-body text-body-md text-on-soft-yellow text-pretty ${
                  item.wide ? 'max-w-prose' : ''
                }`}
              >
                {item.quote}
              </p>
              <div className="rounded-lg bg-light-surface-container-lowest/85 p-3 flex flex-col gap-0.5">
                <span className="font-label text-label-md text-light-primary">
                  Interpretación pedagógica
                </span>
                <p
                  className={`font-body text-body-md text-light-on-surface text-pretty ${
                    item.wide ? 'max-w-prose' : ''
                  }`}
                >
                  {item.interpretation}
                </p>
              </div>
              <footer className="mt-auto pt-2 border-t border-on-soft-yellow/15">
                <span className="font-label text-label-md text-on-soft-yellow">{item.footer}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <ChapterFooterNav
        prevLabel="Regresar a Evolución del prototipo"
        prevSection="evolucion"
        nextLabel="Continuar a Análisis y aprendizajes"
        nextSection="analisis"
        onNavigate={onNavigate}
      />
    </main>
  );
}
