export interface FaqItem {
  question: string;
  answer: string;
}

export interface PracticeArea {
  slug: string;
  title: string;
  summary: string;
  solves: string;
  commonCases: string[];
  process: string[];
  faq: FaqItem[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'laboral',
    title: 'Laboral',
    summary:
      'Prevención y solución de conflictos entre trabajador y empleador con enfoque estratégico y documental.',
    solves:
      'Defiendo tus derechos en conflictos laborales individuales y en etapas de conciliación.',
    commonCases: [
      'Despido injustificado y cálculo de liquidación',
      'Convenios de terminación y ratificación',
      'Incumplimientos de contrato o prestaciones',
    ],
    process: [
      'Revisión de antecedentes, pruebas y contexto operativo',
      'Estrategia por escenarios con riesgos, tiempos y costos',
      'Negociación, conciliación o litigio con seguimiento escrito',
    ],
    faq: [
      {
        question: '¿Cuánto tarda un asunto laboral?',
        answer:
          'Depende de la etapa y de la carga del tribunal, pero siempre te doy un rango realista desde el inicio.',
      },
      {
        question: '¿Puedo resolver sin juicio?',
        answer:
          'Sí. Muchos casos se resuelven en conciliación bien preparada y con evidencia suficiente.',
      },
    ],
  },
  {
    slug: 'civil',
    title: 'Civil',
    summary:
      'Conflictos patrimoniales, obligaciones y responsabilidad con acciones concretas para proteger tu posición.',
    solves:
      'Atiendo incumplimientos, reclamaciones y controversias civiles con foco en proteger patrimonio y certidumbre.',
    commonCases: [
      'Incumplimiento de pago o entrega',
      'Responsabilidad civil por daños',
      'Cumplimiento o rescisión de contratos',
    ],
    process: [
      'Diagnóstico legal y documental del conflicto',
      'Ruta de negociación o acción judicial según viabilidad',
      'Ejecución y monitoreo continuo de cada etapa',
    ],
    faq: [
      {
        question: '¿Qué documentos necesito para iniciar?',
        answer:
          'Contrato, comprobantes de pago, comunicaciones y cualquier evidencia del incumplimiento.',
      },
      {
        question: '¿Puedo demandar y negociar al mismo tiempo?',
        answer:
          'En ciertos escenarios sí, con una estrategia clara para no debilitar tu posición.',
      },
    ],
  },
  {
    slug: 'familiar',
    title: 'Familiar',
    summary:
      'Asuntos familiares con trato humano y estrategia clara para proteger a las personas involucradas.',
    solves:
      'Acompaño procesos familiares priorizando acuerdos viables, claridad legal y bienestar de tu entorno.',
    commonCases: [
      'Guarda y custodia, convivencia y patria potestad',
      'Pensión alimenticia y actualización de montos',
      'Divorcio y convenios familiares',
    ],
    process: [
      'Diagnóstico legal y emocional del contexto familiar',
      'Estrategia por escenarios con enfoque en acuerdos o defensa',
      'Seguimiento puntual hasta resolución del asunto',
    ],
    faq: [
      {
        question: '¿Se puede iniciar con mediación antes de juicio?',
        answer:
          'Sí. Siempre revisamos primero la alternativa menos desgastante y más efectiva para tu caso.',
      },
      {
        question: '¿Cómo se protege a menores durante el proceso?',
        answer:
          'Cada acción se plantea con enfoque de interés superior del menor y soporte documental.',
      },
    ],
  },
  {
    slug: 'contractual',
    title: 'Contractual Personal',
    summary:
      'Contratos claros y ejecutables para relaciones personales, arrendamientos y servicios independientes.',
    solves:
      'Redacto y reviso contratos para prevenir conflictos, asignar responsabilidades y proteger tus intereses.',
    commonCases: [
      'Contratos de prestación de servicios',
      'Convenios entre particulares',
      'Rescisión y penalizaciones por incumplimiento',
    ],
    process: [
      'Levantamiento de objetivos y riesgos del acuerdo',
      'Diseño de cláusulas por escenarios reales',
      'Ajustes finales y guía de implementación',
    ],
    faq: [
      {
        question: '¿Un contrato corto puede ser seguro?',
        answer:
          'Sí, siempre que tenga cláusulas clave bien redactadas y alineadas al contexto real.',
      },
      {
        question: '¿Puedo usar plantillas de internet?',
        answer:
          'Solo como referencia inicial. Lo importante es adaptar cláusulas a tu situación real.',
      },
    ],
  },
  {
    slug: 'propiedad',
    title: 'Propiedad y Arrendamiento',
    summary:
      'Asesoría en rentas, uso de inmueble y cumplimiento de obligaciones para dueños e inquilinos.',
    solves:
      'Prevengo y resuelvo disputas de arrendamiento con rutas claras para proteger derechos y activos.',
    commonCases: [
      'Incumplimiento de renta y desocupación',
      'Daños al inmueble y garantías',
      'Renovación o terminación anticipada',
    ],
    process: [
      'Revisión del contrato y estado del inmueble',
      'Estrategia de requerimientos, negociación o juicio',
      'Seguimiento formal hasta cumplimiento',
    ],
    faq: [
      {
        question: '¿Cómo documento una deuda de renta?',
        answer:
          'Con contrato, recibos, estados de cuenta y comunicaciones por medios verificables.',
      },
      {
        question: '¿Cuánto tarda un desalojo?',
        answer:
          'Depende del tribunal y la calidad de la prueba, por eso se prepara bien desde el inicio.',
      },
    ],
  },
  {
    slug: 'sucesiones',
    title: 'Sucesiones y Herencias',
    summary:
      'Acompañamiento legal en procesos sucesorios para dar certidumbre y evitar conflictos familiares.',
    solves:
      'Te guío en herencias, testamentos y adjudicaciones con pasos claros y enfoque preventivo.',
    commonCases: [
      'Juicio sucesorio testamentario e intestamentario',
      'Partición y adjudicación de bienes',
      'Regularización documental de herederos',
    ],
    process: [
      'Revisión de testamento, actas y documentos patrimoniales',
      'Definición de ruta procesal y tiempos estimados',
      'Acompañamiento integral hasta adjudicación',
    ],
    faq: [
      {
        question: '¿Qué pasa si no hay testamento?',
        answer:
          'Se puede abrir sucesión intestamentaria con reglas claras de prelación de herederos.',
      },
      {
        question: '¿Cuánto tarda un proceso de herencia?',
        answer:
          'Depende de documentos y posibles controversias, pero se define una ruta realista desde el inicio.',
      },
    ],
  },
];
