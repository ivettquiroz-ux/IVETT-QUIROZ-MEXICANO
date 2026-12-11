export type SectionId =
  | 'inicio'
  | 'el-proyecto'
  | 'implementacion'
  | 'evidencias'
  | 'evolucion'
  | 'impacto'
  | 'analisis'
  | 'reflexion';

export interface NavSection {
  id: SectionId;
  label: string;
  shortLabel?: string;
  icon: string;
  subtitle: string;
  accentVariant: 'sage' | 'yellow';
}

export const PORTFOLIO_SECTIONS: NavSection[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    icon: 'home',
    subtitle: 'Portada y panorama general',
    accentVariant: 'sage',
  },
  {
    id: 'el-proyecto',
    label: 'El proyecto',
    shortLabel: 'Proyecto',
    icon: 'lightbulb',
    subtitle: 'Contexto, grupo y reto del cuento',
    accentVariant: 'sage',
  },
  {
    id: 'implementacion',
    label: 'Implementación',
    icon: 'extension',
    subtitle: 'Sesiones y dinámicas en el aula',
    accentVariant: 'yellow',
  },
  {
    id: 'evidencias',
    label: 'Evidencias',
    icon: 'photo_library',
    subtitle: 'Galerías fotográficas y registros',
    accentVariant: 'sage',
  },
  {
    id: 'evolucion',
    label: 'Evolución del prototipo',
    icon: 'architecture',
    subtitle: 'Mejoras del puente paso a paso',
    accentVariant: 'yellow',
  },
  {
    id: 'impacto',
    label: 'Impacto pedagógico',
    icon: 'psychology',
    subtitle: 'Logros en autonomía infantil',
    accentVariant: 'sage',
  },
  {
    id: 'analisis',
    label: 'Análisis y aprendizajes',
    icon: 'insights',
    subtitle: 'Hallazgos y ajustes docentes',
    accentVariant: 'yellow',
  },
  {
    id: 'reflexion',
    label: 'Reflexión final',
    icon: 'auto_awesome',
    subtitle: 'Cierre de la experiencia y proyección educativa',
    accentVariant: 'sage',
  },
];

export const IMAGES = {
  microcuentoCover: '/assets/aistudio/Imagen1_27d8c932.png',
  patioCircuito: '/assets/aistudio/Imagen3_bb58cbf0.jpg',
  implV1: '/assets/aistudio/WhatsApp_Image_2026-11-20_at_9.07.54_PM_b566de63.jpeg',
  implV2: '/assets/aistudio/Imagen4_1aeea6ee.jpg',
  evidencia02: '/assets/aistudio/WhatsApp_Image_2026-11-20_at_9.07.54_PM__5__da701d77.jpeg',
  evidencia03: '/assets/aistudio/WhatsApp_Image_2026-11-20_at_9.07.54_PM__6__643a8e89.jpeg',
  evidencia04: '/assets/aistudio/Imagen2_b3cd21fe.jpg',
  evidencia06: '/assets/aistudio/Imagen5_97d30435.jpg',
  evidencia07: '/assets/aistudio/Imagen6_28679be1.jpg',
  evidencia08: '/assets/aistudio/Imagen7_cd8c1fe1.jpg',
  evidencia09: '/assets/aistudio/Imagen8_2e41c9db.jpg',
} as const;

export interface EvidenceItem {
  num: string;
  title: string;
  description: string;
  interpretation: string;
  imageUrl: string;
  imageAlt: string;
}

export const EVIDENCES: EvidenceItem[] = [
  {
    num: 'Evidencia 01',
    title: 'Presentación del microcuento digital',
    description:
      'Los alumnos escuchan la historia del conejito que necesita cruzar el río y dialogan sobre posibles formas de ayudarlo.',
    interpretation:
      'El relato despertó empatía e interés genuino, motivando a expresar ideas propias sin esperar una respuesta única.',
    imageUrl: IMAGES.microcuentoCover,
    imageAlt: 'Portada del microcuento digital El conejo y el puente roto',
  },
  {
    num: 'Evidencia 02',
    title: 'Construcción inicial con bloques (V1.0)',
    description:
      'Cada equipo selecciona bloques de construcción en su mesa para armar un primer puente que cruce el espacio marcado.',
    interpretation:
      'Se observaron los primeros intentos autónomos de organización espacial y equilibrio sin intervención directa.',
    imageUrl: IMAGES.evidencia02,
    imageAlt: 'Alumnos de preescolar construyendo una estructura con bloques de colores en su mesa',
  },
  {
    num: 'Evidencia 03',
    title: 'Prueba de resistencia con el conejito',
    description:
      'Los alumnos colocan un conejito de plástico sobre su puente de bloques para comprobar si la estructura lo sostiene.',
    interpretation:
      'La comprobación inmediata permitió identificar fallas por sí mismos y buscar ajustes sin frustrarse.',
    imageUrl: IMAGES.evidencia03,
    imageAlt: 'Alumnos probando y ajustando sus puentes de bloques en equipo sobre las mesas',
  },
  {
    num: 'Evidencia 04',
    title: 'Observación del reto real en el patio (V2.0)',
    description:
      'El grupo sale al patio escolar y observa el charco de agua que deben cruzar sin mojarse los zapatos.',
    interpretation:
      'Trasladar el problema al entorno real generó mayor sentido de propósito y curiosidad por explorar soluciones.',
    imageUrl: IMAGES.evidencia04,
    imageAlt: 'Grupo de alumnos observando el charco de agua en el patio escolar',
  },
  {
    num: 'Evidencia 05',
    title: 'Selección libre de materiales diversos',
    description:
      'Los niños eligen entre bloques, bolsas, material deportivo de circuitos y piedras para diseñar su estrategia de cruce.',
    interpretation:
      'La variedad de recursos favoreció la toma de decisiones autónoma y el análisis de resistencia y tamaño.',
    imageUrl: IMAGES.patioCircuito,
    imageAlt: 'Alumnos de preescolar colocando barras y bases de circuito de colores para cruzar el charco del patio',
  },
  {
    num: 'Evidencia 06',
    title: 'Experimentación y ajuste de apoyo',
    description:
      'Al notar que algunas piezas se mueven en el agua, los alumnos reorganizan piedras y bases deportivas para dar estabilidad.',
    interpretation:
      'Se evidenció perseverancia ante el error, reemplazando la búsqueda de ayuda inmediata por pruebas propias.',
    imageUrl: IMAGES.evidencia06,
    imageAlt: 'Alumnos probando el equilibrio sobre bloques de piedra colocados en la zona húmeda del patio',
  },
  {
    num: 'Evidencia 07',
    title: 'Cruce colaborativo del charco',
    description:
      'Los alumnos comprueban su camino construido cruzando por turnos mientras sus compañeros sostienen o ajustan el trayecto.',
    interpretation:
      'La experiencia fortaleció la comunicación entre pares, el respeto de turnos y la confianza corporal.',
    imageUrl: IMAGES.evidencia07,
    imageAlt: 'Alumno cruzando por turnos el camino de piedras sobre la zona húmeda mientras sus compañeros observan',
  },
  {
    num: 'Evidencia 08',
    title: 'Diversidad de estrategias y materiales para cruzar',
    description:
      'Los alumnos exploran soluciones propias más allá de los bloques, como cubrir su calzado con bolsas plásticas para atravesar el charco sin mojarse.',
    interpretation:
      'El uso de recursos alternativos evidenció pensamiento divergente, creatividad funcional y autonomía en la resolución de problemas.',
    imageUrl: IMAGES.evidencia08,
    imageAlt: 'Alumna cruzando la zona húmeda del patio con bolsas plásticas cubriendo su calzado como estrategia alternativa',
  },
  {
    num: 'Evidencia 09',
    title: 'Diálogo y reflexión grupal',
    description:
      'Al finalizar, los niños comparten qué materiales funcionaron mejor y cómo lograron resolver el reto del patio.',
    interpretation:
      'Verbalizar su proceso consolidó la metacognición y el reconocimiento de sus propios logros.',
    imageUrl: IMAGES.evidencia09,
    imageAlt: 'Alumnos sentados en círculo en el patio compartiendo su reflexión grupal',
  },
];
