export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  category: string;
  title: string;
  description: string;
  readingTime: string;
  publishedAt: string;
  cityContext: string;
  sections: ArticleSection[];
}

export const articles: Article[] = [
  {
    slug: 'divorcio-buenos-términos-san-luis-potosí',
    category: 'Familiar',
    title: 'Divorcio en buenos términos: qué conviene acordar desde el inicio',
    description:
      'Guía práctica para preparar acuerdos claros en un divorcio y reducir conflictos futuros en San Luis Potosí.',
    readingTime: 'Lectura 5 min',
    publishedAt: '2026-01-20',
    cityContext: 'San Luis Potosí, México',
    sections: [
      {
        heading: 'Empieza por lo urgente',
        paragraphs: [
          'Antes de discutir todo, identifica tres temas base: custodia o convivencia, gastos inmediatos y uso temporal de vivienda.',
          'Este orden ayuda a bajar la tensión y evita acuerdos improvisados que después generan más conflicto.',
        ],
      },
      {
        heading: 'Documenta lo que ya existe',
        paragraphs: [
          'Reúne actas, estados de cuenta, comprobantes de gastos y cualquier comunicación relevante.',
          'Con evidencia clara, el acuerdo se vuelve más estable y fácil de defender si hay desacuerdo posterior.',
        ],
      },
      {
        heading: 'Define reglas operativas',
        paragraphs: [
          'Un buen convenio no solo dice "qué", también define "cómo" y "cuándo" se cumple cada punto.',
          'En San Luis Potosí, una redacción precisa reduce fricciones en juzgado y acelera la validación del acuerdo.',
        ],
      },
    ],
  },
  {
    slug: 'documentar-conflicto-laboral-san-luis-potosí',
    category: 'Laboral',
    title: 'Cómo documentar un conflicto laboral sin afectar tu posición legal',
    description:
      'Pasos concretos para ordenar evidencia laboral y tomar decisiones con mejor respaldo legal.',
    readingTime: 'Lectura 6 min',
    publishedAt: '2026-01-11',
    cityContext: 'San Luis Potosí, México',
    sections: [
      {
        heading: 'Guarda evidencia cronológica',
        paragraphs: [
          'Conserva contratos, recibos, mensajes y correos en orden de fecha. La cronología es clave para explicar el caso.',
          'Evita editar archivos originales; trabaja con copias y respaldos en la nube.',
        ],
      },
      {
        heading: 'Evita reacciones que te perjudiquen',
        paragraphs: [
          'No firmes documentos bajo presión sin revisión previa. Tampoco borres conversaciones relevantes.',
          'Cada acción durante el conflicto puede impactar la estrategia de conciliación o demanda.',
        ],
      },
      {
        heading: 'Prepara una ruta con tiempos',
        paragraphs: [
          'Antes de iniciar, define objetivos, costo aproximado y plazo esperable por etapa.',
          'Ese plan reduce incertidumbre y te permite negociar con mayor control del proceso.',
        ],
      },
    ],
  },
  {
    slug: 'convenio-particulares-cláusulas-clave',
    category: 'Prevención',
    title:
      'Convenio entre particulares: cláusulas clave para evitar conflictos',
    description:
      'Elementos que debe incluir un convenio privado para funcionar en la práctica y no solo en papel.',
    readingTime: 'Lectura 4 min',
    publishedAt: '2025-12-28',
    cityContext: 'San Luis Potosí, México',
    sections: [
      {
        heading: 'Objeto y alcance',
        paragraphs: [
          'Describe exactamente qué se va a hacer, qué se entrega y en qué condiciones.',
          'Mientras más preciso sea el alcance, menos espacio hay para interpretaciones conflictivas.',
        ],
      },
      {
        heading: 'Pagos, fechas y consecuencias',
        paragraphs: [
          'Define montos, medios de pago, fechas límite y qué ocurre si hay retraso.',
          'Las consecuencias por incumplimiento deben ser proporcionales y fáciles de ejecutar.',
        ],
      },
      {
        heading: 'Jurisdicción y prueba',
        paragraphs: [
          'Incluye dónde se resolverá la controversia y cómo se acreditarán hechos relevantes.',
          'En acuerdos entre particulares en San Luis Potosí, esta cláusula evita discusiones procesales innecesarias.',
        ],
      },
    ],
  },
];
