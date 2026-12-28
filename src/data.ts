export interface CandidateFortaleza {
  req: string;
  level: string;
  analysis?: string;
  ev: string;
}

export interface CandidateArea {
  title: string;
  desc: string;
}

export interface CandidateFit {
  label: string;
  score: string;
  desc: string;
}

export interface ScorecardSubItem {
  name?: string;
  text?: string;
  status?: string;
  val?: string;
  ob?: string;
}

export interface ScorecardRow {
  r: string;
  req: string;
  ob: string;
  subItems?: ScorecardSubItem[];
}

export interface CmmsSubItem {
  label: string;
  text: string;
}

export interface CmmsItem {
  title: string;
  desc: string;
  subItems?: CmmsSubItem[];
}

export interface CandidateCmms {
  interviewUrl?: string;
  items?: CmmsItem[];
  conclusion?: {
    dictamen: string;
    text: string;
  };
}

export interface TrayectoriaItem {
  title: string;
  desc: string;
}

export interface Candidate {
  id: string;
  name: string;
  age?: string;
  location?: string;
  disponibilidad?: string;
  trabajoLabel?: string;
  empresaActual?: string;
  experienciaResumen?: string;
  title: string;
  school?: string;
  sub?: string;
  avatar?: string;
  cv?: string;
  theme?: 'gold' | 'danger' | 'rose' | 'amber' | 'emerald' | string;
  dictamen?: 'CUMPLE' | 'CUMPLE CON BRECHAS SUBSANABLES' | 'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN' | 'NO CUMPLE' | string;
  badge?: string;
  status?: string;
  calificacion?: 'ALTA' | 'MEDIA' | 'BAJA' | string;
  score?: string;
  salarioActual?: string;
  expectativaSalarial?: string;
  trayectoriaDestacada?: TrayectoriaItem[];
  analisisIntegral?: string;
  fortalezas: CandidateFortaleza[];
  areas?: CandidateArea[];
  fit: CandidateFit[];
  scorecard: ScorecardRow[];
  cmms?: CandidateCmms;
  gaps: string;
}

export interface CriteriaItemInfo {
  icon: string;
  badgeClass: string;
  description: string;
}

export const DICTAMEN_INFO: Record<string, CriteriaItemInfo> = {
  'CUMPLE': {
    icon: '🟢',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    description:
      'El candidato acredita documentalmente todos los requisitos técnicos, normativos y de experiencia indispensables del puesto sin brechas críticas ni riesgos operativos relevantes.'
  },
  'CUMPLE CON BRECHAS SUBSANABLES': {
    icon: '🟡',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
    description:
      'El candidato cubre la base técnica medular del puesto, pero presenta desviaciones menores en herramientas específicas, certificaciones o contexto sectorial mitigables en la curva de aprendizaje.'
  },
  'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN': {
    icon: '🟠',
    badgeClass: 'bg-orange-50 text-orange-800 border-orange-300',
    description:
      'Existe coincidencia parcial en trayectoria, pero persisten incógnitas técnicas o documentales relevantes que exigen validación práctica, técnica o documental antes de emitir oferta.'
  },
  'NO CUMPLE': {
    icon: '🔴',
    badgeClass: 'bg-red-50 text-red-800 border-red-300',
    description:
      'El perfil carece de requisitos excluyentes o muestra desalineación estructural frente a la complejidad técnica, operativa o normativa exigida por la posición.'
  }
};

export const CALIFICACION_INFO: Record<string, CriteriaItemInfo> = {
  'ALTA': {
    icon: '🟢',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description:
      'Alineación sobresaliente con las responsabilidades clave, complejidad operativa, entorno sectorial y nivel de autonomía requerido por la vacante.'
  },
  'MEDIA': {
    icon: '🟡',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    description:
      'Alineación funcional adecuada en competencias troncales, aunque requiere acompañamiento inicial, ajuste de escala o refuerzo técnico en áreas específicas.'
  },
  'BAJA': {
    icon: '🔴',
    badgeClass: 'bg-red-100 text-red-800 border-red-300',
    description:
      'Baja afinidad frente al alcance técnico del perfil, con brechas significativas en entorno industrial, volumen operativo o autonomía de gestión.'
  }
};

export const METODOLOGIA_COMPETENCIAS_INFO = {
  dimensiones: [
    {
      titulo: 'Complejidad y Rigor Técnico',
      peso: 'Nivel Alto',
      puntos: 30,
      descripcion:
        'Evalúa la profundidad técnica de las operaciones, normativas, especificaciones y procesos ejecutados directamente por el candidato.',
      evidencias: [
        'Manejo de especificaciones técnicas y normatividad aplicable',
        'Resolución de incidencias críticas en operación real'
      ]
    },
    {
      titulo: 'Autonomía y Toma de Decisiones',
      peso: 'Nivel Alto',
      puntos: 25,
      descripcion:
        'Mide el grado de independencia operativa para diagnosticar, negociar, aprobar o ejecutar soluciones sin escalamiento constante.',
      evidencias: [
        'Decisiones propias documentadas bajo presión operativa',
        'Gestión directa ante proveedores, autoridades o inspectores'
      ]
    },
    {
      titulo: 'Evidencia Fáctica y Resultados (STAR)',
      peso: 'Nivel Alto',
      puntos: 25,
      descripcion:
        'Verifica que las respuestas conductuales incluyan situación concreta, acciones ejecutadas personalmente y resultados verificables.',
      evidencias: [
        'Evidencia de ahorro, tiempos de entrega o cumplimiento',
        'Coincidencia entre narrativa STAR y soporte documental'
      ]
    },
    {
      titulo: 'Alcance, Tramo de Control y Continuidad',
      peso: 'Nivel Medio',
      puntos: 20,
      descripcion:
        'Analiza el volumen de recursos, presupuesto, equipos o proyectos administrados de manera sostenida en la trayectoria laboral.',
      evidencias: [
        'Estabilidad y progresión comprobable en el rol',
        'Coordinación transversal con áreas técnicas y operativas'
      ]
    }
  ],
  niveles: [
    {
      nivel: 'Nivel 3',
      titulo: 'Dominio Autónomo / Experto',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      rango: 'Dominio Superior',
      porcentaje: 100,
      definicion:
        'Acredita ejecución autónoma sostenida en escenarios de alta exigencia técnica, con resultados comprobables y capacidad de liderar procesos o resolver contingencias sin supervisión directa.',
      criterioDecision:
        'Evidencia situaciones STAR complejas ejecutadas de principio a fin con impacto verificable y respaldo documental sólido.',
      ejemplo:
        'Lidera de forma integral el control administrativo de sitio, suministros críticos y conciliaciones ante contratistas con autonomía total.'
    },
    {
      nivel: 'Nivel 2',
      titulo: 'Competente / Operativo Funcional',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
      rango: 'Dominio Funcional',
      porcentaje: 75,
      definicion:
        'Ejecuta la competencia con soltura en condiciones estándar y comprende los controles técnicos esenciales, requiriendo validación o guía únicamente ante casos atípicos de alta complejidad.',
      criterioDecision:
        'Demuestra práctica real y consistente, aunque con aspectos específicos pendientes de validación o bajo lineamientos de una jefatura superior.',
      ejemplo:
        'Gestiona programación de pagos, remesas y amortización de anticipos en ERP siguiendo controles establecidos y escalando validaciones específicas.'
    },
    {
      nivel: 'Nivel 1',
      titulo: 'Básico / En Desarrollo',
      badgeClass: 'bg-red-50 text-red-800 border-red-300',
      rango: 'Brecha Detectada',
      porcentaje: 40,
      definicion:
        'Presenta conocimiento teórico, exposición tangencial o participación auxiliar sin autonomía comprobable ni evidencia suficiente de resultados propios en el entorno requerido.',
      criterioDecision:
        'Predominan funciones de alcance acotado, desactualización normativa o ausencia de responsabilidad directa sobre el proceso evaluado.',
      ejemplo:
        'Participa únicamente en costos indirectos de sitio sin injerencia contable directa en el avance financiero ni actualización en normativa contable vigente.'
    }
  ]
};

export const candidates: Candidate[] = [
  {
    id: 'norman-javier-morales-hernandez',
    name: 'NORMAN JAVIER MORALES HERNÁNDEZ',
    age: '46 años',
    location: 'Tula, Hidalgo',
    disponibilidad: 'Inmediata (dispuesto a reubicarse)',
    trabajoLabel: 'ÚLTIMO TRABAJO:',
    empresaActual: 'en AZVI / Construcciones Urales, S.A. de C.V.',
    experienciaResumen: 'Amplia trayectoria continua en administración contable y gerencia administrativa de obra pesada, energía e hidrocarburos',
    title: 'Administrador de Obra',
    cv: './cv%20-%20norja.pdf',
    school: 'Licenciatura en Contaduría Pública (ESCA Unidad Tepepan, IPN — créditos concluidos) • Titulación en proceso por Memoria de Experiencia Profesional',
    sub: 'Sólida trayectoria continua en administración contable y gerencia administrativa de obra e hidrocarburos, con cobertura total de competencias técnicas; apto bajo excepción documental autorizada por el área.',
    theme: 'emerald',
    dictamen: 'CUMPLE CON BRECHAS SUBSANABLES',
    calificacion: 'ALTA',
    trayectoriaDestacada: [
      {
        title: 'Operación Contable y Depuraciones en Hidrocarburos',
        desc: 'Administrador Contador de Obra en Avanzia Instalaciones (Grupo Cobra) en proyecto de tanques separadores para Hokchi con plantilla de gran escala incluyendo subcontratos, ejecutando depuraciones colectivas mensuales, amortización de anticipos y supervisión de cajas chicas.'
      },
      {
        title: 'Control Presupuestal y Cash Flow Semanal',
        desc: 'Gestión de CAPEX y OPEX, tesorería, conciliaciones bancarias, cuentas por pagar y por cobrar; detección oportuna de desviaciones en pagos de acarreos mediante flujo de efectivo semanal en el proyecto de rompeolas del Corredor Interoceánico en Salina Cruz.'
      },
      {
        title: 'Gestión Administrativa Integral de Obra',
        desc: 'Dirección y coordinación administrativa en compras, subcontratos, nómina, maquinaria, almacén, campamentos y enlace sindical en firmas como AZVI, Rubau México, Grupo Constructor Oil & Gas, Regiomontana de Construcción, Acciona y Grupo Constructor Anaya.'
      }
    ],
    analisisIntegral:
      'Dictamen Apto: Sobresale por su trayectoria continua y sólida en administración contable y gerencia administrativa de obra pesada, infraestructura e hidrocarburos, cubriendo integralmente las tres competencias técnicas del perfil y superando ampliamente la escala de plantilla requerida. Demuestra ejecución autónoma inmediata en depuraciones colectivas mensuales, amortización de anticipos, control presupuestal con cash flow semanal y supervisión administrativa transversal de compras y recursos humanos. Avanza bajo excepción documental autorizada mientras concluye la revisión con sinodales de su Memoria de Experiencia Profesional para obtener Título y Cédula; conviene completar en una breve sesión la validación de dispersión de nóminas, criterios NIF y Excel avanzado, ajustar condiciones al tabulador e integrar los cursos obligatorios pendientes en su onboarding.',
    fortalezas: [
      {
        req: 'Competencia: Administración de Operaciones Contables (Giro Petrolero)',
        level: 'Nivel 3 — Dominio Autónomo (Cumple)',
        analysis:
          'Acredita dominio autónomo en proyecto de hidrocarburos (Avanzia Instalaciones – Grupo Cobra, tanques separadores para Hokchi) con plantilla de gran volumen incluyendo subcontratos, superando holgadamente la escala requerida por el puesto.\n\nEn entrevista STAR demostró ejecución rigurosa de depuraciones colectivas mensuales cruzando estados de cuenta de subcontratistas y proveedores contra saldos del sistema contable y controles en Excel, amortización de anticipos y supervisión directa de cajas chicas de obra en Salina Cruz. Garantiza autonomía contable y control interno en sitio.',
        ev: 'Proyecto de tanques separadores de hidrocarburos para Hokchi con gran escala de personal incluyendo subcontratos; cruces mensuales de cuentas contables contra Excel para depurar saldos, amortizaciones de anticipos y supervisión de cajas chicas en obra.'
      },
      {
        req: 'Competencia: Administración de Programas de Pago (Giro Petrolero)',
        level: 'Nivel 3 — Dominio Autónomo (Cumple con Validación Complementaria)',
        analysis:
          'Cubre control presupuestal (CAPEX y OPEX), flujo de efectivo, tesorería, conciliaciones bancarias, cuentas por pagar, cuentas por cobrar y presupuestos. En entrevista presentó caso STAR sobre cash flow semanal en el proyecto de rompeolas del Corredor Interoceánico en Salina Cruz, identificando desviaciones en pagos de acarreos tras el cambio de banco de materiales y escalando oportunamente a dirección de obra.\n\nAsegura prevención temprana de sobrecostos y trazabilidad financiera; únicamente resta confirmar su ejecución en dispersión bancaria directa de nóminas debido al corte de la grabación.',
        ev: 'Control presupuestal (CAPEX/OPEX), tesorería, conciliaciones bancarias, CXP y CXC; en entrevista demostró elaboración semanal de cash flow para detectar desviaciones en acarreos y alertar a dirección de obra.'
      },
      {
        req: 'Competencia: Gestión Administrativa',
        level: 'Nivel 3 — Dominio Autónomo (Cumple)',
        analysis:
          'Acredita una trayectoria extensa e ininterrumpida en administración integral de obra pesada, infraestructura y energía: compras, subcontratos, nómina, maquinaria, supervisión de almacén, coordinación de campamentos y enlace sindical.\n\nEn entrevista confirmó liderazgo transversal supervisando los departamentos de compras y recursos humanos, así como personal administrativo a cargo en AZVI. Su capacidad de ejecución administrativa en campo es autónoma e inmediata.',
        ev: 'Experiencia continua como Gerente Administrativo y Administrador Contador de Obra en AZVI, Rubau México, Grupo Constructor Oil & Gas, Regiomontana de Construcción, Grupo Cobra, Acciona y Grupo Constructor Anaya, supervisando compras, recursos humanos y personal a cargo.'
      },
      {
        req: 'Capacitación Acreditada, Disponibilidad y Apertura Salarial',
        level: 'Nivel 3 — Apto (Con Excepción Documental Autorizada)',
        analysis:
          'Acredita capacitación directa en Sueldos y Salarios (cálculo y elaboración de nóminas) y Actualización fiscal (corrección de obra ante IMSS con SIROC y REPSE, así como declaración anual de personas físicas y morales). Cuenta con disponibilidad inmediata y apertura total para reubicarse.\n\nRespecto a su compensación previa, expresó disposición a negociar dentro del tabulador de la vacante. Se otorga estatus Apto bajo excepción documental autorizada por el área solicitante en virtud de su sólido ajuste técnico-contable.',
        ev: 'Disponibilidad inmediata, disposición para reubicarse por trabajo y expectativa salarial abierta a negociación; acredita capacitación en elaboración de nóminas, SIROC/REPSE y declaraciones anuales.'
      }
    ],
    areas: [
      {
        title: 'Título y Cédula Profesional en Trámite (Excepción Documental Autorizada)',
        desc: 'Confirmó en entrevista y CV haber concluido la totalidad de créditos en la ESCA Unidad Tepepan (IPN) y tener terminada su Memoria de Experiencia Profesional en revisión con sinodales, estimando obtener Título y Cédula hacia mayo. Avanza con estatus Apto bajo excepción documental autorizada por el líder del área, dando seguimiento al cierre de su titulación.'
      },
      {
        title: 'Validación Complementaria Pendiente por Interrupción de Grabación',
        desc: 'Debido a que el audio de la entrevista se interrumpió antes de finalizar, quedaron pendientes de validar de forma complementaria su experiencia directa en dispersión bancaria de nóminas, aplicación práctica de Normas de Información Financiera (NIF) y dominio real de Excel avanzado.'
      },
      {
        title: 'Adaptación al Liderazgo en Sitio y Ajuste Salarial',
        desc: 'Su salida de AZVI respondió a falta de coordinación en el esquema de manejo de gastos con el área de compras durante su periodo de prueba; conviene acompañar su integración inicial en gobernanza de gastos y formalizar el ajuste al tabulador salarial autorizado.'
      },
      {
        title: 'Cursos Obligatorios Pendientes (Brecha Subsanable de Onboarding)',
        desc: 'Acredita Sueldos y Salarios y Actualización fiscal. Quedan pendientes de cursar o certificar: Normas de Información Financiera (NIF), Excel avanzado (reporta nivel intermedio-avanzado aplicado a costos sin constancia avanzada) y Básicos de Universidad Protexa (Brecha de Onboarding Subsanable).'
      }
    ],
    fit: [
      {
        label: 'Alineación de Trayectoria y Experiencia',
        score: 'Excede',
        desc: 'Supera ampliamente la experiencia mínima requerida con trayectoria sostenida de casi dos décadas en administración contable y gerencia administrativa de obra pesada, energía e hidrocarburos.'
      },
      {
        label: 'Operaciones Contables en Hidrocarburos',
        score: 'Excede',
        desc: 'Acreditó ejecución autónoma en proyecto de hidrocarburos (Hokchi / Grupo Cobra) de gran escala incluyendo subcontratos, depuraciones colectivas mensuales, amortización de anticipos y cajas chicas.'
      },
      {
        label: 'Programas de Pago y Control Presupuestal',
        score: 'Excede',
        desc: 'Dominio de CAPEX/OPEX, tesorería, conciliaciones bancarias, CXP/CXC y cash flow semanal con detección de desviaciones en acarreos; pendiente confirmar dispersión bancaria directa de nóminas.'
      },
      {
        label: 'Autonomía en Gestión Administrativa',
        score: 'Excede',
        desc: 'Gestión transversal comprobada de compras, recursos humanos, subcontratos, almacén, campamentos, maquinaria y sindicatos con personal administrativo a cargo.'
      },
      {
        label: 'Estatus Documental y Titulación',
        score: 'Excepción Autorizada',
        desc: 'Créditos concluidos al cien por ciento en el IPN (ESCA Tepepan); Memoria de Experiencia Profesional en revisión con sinodales. Se otorga estatus Apto con excepción documental autorizada.'
      },
      {
        label: 'Disponibilidad, Logística y Salario',
        score: 'Cumple',
        desc: 'Disponibilidad inmediata, apertura total para reubicación y disposición explícita para negociar su compensación al tabulador de la posición.'
      }
    ],
    scorecard: [
      {
        r: 'Escolaridad',
        req: 'Licenciatura requerida — Acredita créditos concluidos en Licenciatura en Contaduría Pública (ESCA Unidad Tepepan, IPN)',
        ob: 'Cumple'
      },
      {
        r: 'Especialidad',
        req: 'Administración, Contabilidad o Finanzas — Coincidencia directa con Licenciatura en Contaduría Pública',
        ob: 'Cumple'
      },
      {
        r: 'Experiencia',
        req: 'Experiencia comprobada en puesto o similar en administración contable y de obra',
        ob: 'Excede',
        subItems: [
          { name: 'AZVI / CONSTRUCCIONES URALES — Administrador de Obra', status: 'Tren de Pasajeros Saltillo–Nuevo Laredo (supervisión de compras y RH)', ob: 'Cumple' },
          { name: 'RUBAU MÉXICO — Administrador de Obra', status: 'Administración integral de obra', ob: 'Cumple' },
          { name: 'GRUPO CONSTRUCTOR OIL & GAS — Auditor y Coordinador Administrativo', status: 'Coordinación administrativa y auditoría en giro energético', ob: 'Cumple' },
          { name: 'REGIOMONTANA DE CONSTRUCCIÓN / CONSORCIO GRI — Gerente Administrativo de Obra', status: 'Proyecto de rompeolas en Salina Cruz (cash flow semanal)', ob: 'Supera' },
          { name: 'AVANZIA INSTALACIONES – GRUPO COBRA — Administrador Contador de Obra', status: 'Proyecto Hokchi (hidrocarburos, gran escala con subcontratos y depuraciones)', ob: 'Supera' },
          { name: 'ACCIONA INFRAESTRUCTURAS / GRUPO CONSTRUCTOR ANAYA', status: 'Trayectoria continua como Administrador Contador y Gerente General', ob: 'Cumple' }
        ]
      },
      {
        r: 'Documentos obligatorios',
        req: 'Título y Cédula profesional requeridos (Excepción documental autorizada para avanzar como Apto)',
        ob: 'Cumple Parcialmente',
        subItems: [
          { name: 'Título Profesional', status: 'Memoria de Experiencia Profesional en revisión con sinodales (estimado mayo) — Excepción autorizada', ob: 'Cumple Parcialmente' },
          { name: 'Cédula Profesional', status: 'Pendiente de expedición tras titulación — Seguimiento documental autorizado', ob: 'Cumple Parcialmente' }
        ]
      },
      {
        r: 'Competencias técnicas',
        req: 'Operaciones contables en giro petrolero, programas de pago en giro petrolero y gestión administrativa',
        ob: 'Sobresaliente',
        subItems: [
          {
            name: 'Administración de operaciones contables en empresas del giro petrolero',
            status: 'Nivel 3 — Proyecto Hokchi de gran escala, depuraciones mensuales contra Excel, amortización de anticipos y cajas chicas',
            ob: 'Cumple'
          },
          {
            name: 'Administración de programas de pago en empresas del giro petrolero',
            status: 'Nivel 3 — CAPEX/OPEX, conciliaciones, CXP/CXC y cash flow semanal; pendiente confirmar dispersión directa de nóminas',
            ob: 'Cumple'
          },
          {
            name: 'Gestión administrativa',
            status: 'Nivel 3 — Supervisión de compras, RH, subcontratos, almacén, campamentos y sindicatos',
            ob: 'Cumple'
          }
        ]
      },
      {
        r: 'Capacitación y Normativa Obligatoria',
        req: 'NIF, Sueldos y Salarios, Excel avanzado, Básicos de Universidad Protexa y Actualización fiscal',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Sueldos y Salarios',
            status: 'Acredita capacitación en cálculo y elaboración de nóminas',
            ob: 'Acreditado'
          },
          {
            name: 'Actualización fiscal',
            status: 'Acredita taller de corrección de obra ante IMSS (SIROC y REPSE) y declaraciones anuales',
            ob: 'Acreditado'
          },
          {
            name: 'Normas de Información Financiera (NIF)',
            status: 'Sin acreditación documental en CV (pendiente de validar y reforzar)',
            ob: 'No Cumple'
          },
          {
            name: 'Excel avanzado',
            status: 'Reporta dominio intermedio-avanzado aplicado a costos, sin constancia avanzada',
            ob: 'No Cumple'
          },
          {
            name: 'Básicos de Universidad Protexa',
            status: 'Brecha de Onboarding (Subsanable al ingreso)',
            ob: 'Cumple Parcialmente'
          }
        ]
      },
      {
        r: 'Dictamen Normativo y Resolución',
        req: 'APTO — Avanza bajo excepción documental autorizada por el área solicitante',
        ob: 'Acreditado'
      }
    ],
    gaps:
      'Resolución de Proceso: APTO / AVANZA bajo excepción documental autorizada por el área solicitante, destacando su dominio técnico integral en operaciones contables de hidrocarburos (proyecto Hokchi de gran escala), depuraciones colectivas mensuales, cash flow semanal y gestión administrativa de obra. Seguimiento requerido: dar acompañamiento al cierre de su titulación (Memoria de Experiencia Profesional en revisión con sinodales, estimada para mayo) para recabar Título y Cédula Profesional; completar la validación de dispersión bancaria directa de nóminas, aplicación de NIF y Excel avanzado (por corte de audio); alinear expectativas al tabulador y gobernanza de gastos con compras; e integrar al plan de onboarding los cursos pendientes: Normas de Información Financiera (NIF), Excel avanzado y Básicos de Universidad Protexa.'
  },
  {
    id: 'orlando-alarcon-mota',
    name: 'L.C. ORLANDO ALARCON MOTA',
    age: '45 años',
    location: 'Tlapacoyan, Veracruz',
    disponibilidad: 'Máximo una semana (al concluir incapacidad)',
    trabajoLabel: 'TRABAJO ACTUAL:',
    empresaActual: 'en Operadora Cicsa (Proyecto Star Médica León)',
    experienciaResumen: 'Más de dieciséis años continuos en administración de obra y proyectos (construcción y giro petrolero)',
    title: 'Administrador de Obra',
    cv: './cv%20-%20oralar.pdf',
    school: 'Licenciatura en Contaduría (Universidad Veracruzana, Xalapa, Ver.) • Cédula Profesional acreditada',
    sub: 'Trayectoria continua en administración de obra y proyectos industriales y petroleros, con título y cédula profesional confirmados; avanza bajo excepción autorizada con respaldo contable corporativo.',
    theme: 'amber',
    dictamen: 'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN',
    calificacion: 'MEDIA',
    trayectoriaDestacada: [
      {
        title: 'Gestión Administrativa en Sitio',
        desc: 'Control de materiales estratégicos, kardex mensual de acero, conciliaciones firmadas con contratistas y administración de cimbra propia y rentada en Operadora Cicsa.'
      },
      {
        title: 'Programación de Pagos y ERP',
        desc: 'Control de remesas semanales en sistema SIGA, registro y programación de facturas, amortización de anticipos por módulos en ERP y conciliación mediante cuaderno fiscal.'
      },
      {
        title: 'Experiencia en Proyectos Petroleros y de Infraestructura',
        desc: 'Administración de obra, proyectos y gerencia administrativa en compañías como Permaducto (Grupo Protexa), Arendal, Consorcio Meccie y Coconal.'
      }
    ],
    analisisIntegral:
      'Muestra sólida trayectoria superando ampliamente el tiempo de experiencia requerido en administración de obra y proyectos de infraestructura y sector petrolero, con título y cédula profesional confirmados. Demuestra dominio práctico en gestión administrativa de sitio, control de suministros y programación de pagos, remesas y amortización de anticipos en ERP. Sus brechas operativas radican en la falta de actualización en Normas de Información Financiera (NIF) y alcance contable directo del avance financiero (requiriendo respaldo contable corporativo), validar conciliaciones bancarias directas y dispersión de nóminas, así como acreditar los cursos obligatorios pendientes y la inducción organizacional.',
    fortalezas: [
      {
        req: 'Competencia: Gestión Administrativa',
        level: 'Nivel 3 — Dominio Autónomo (Cumple)',
        analysis:
          'Acredita ejecución autónoma mediante caso STAR en Operadora Cicsa sobre control de acero (kardex mensual y conciliaciones firmadas con contratistas) y administración de cimbra propia y rentada (control de devoluciones, evidencia fotográfica y cobro de faltantes).\n\nDemuestra cobertura total de la escala operativa solicitada para plantillas amplias de personal en obra, habiendo administrado proyectos de gran volumen humano en Coconal, Permaducto (Grupo Protexa) y Arendal. Su capacidad de ejecución en controles administrativos y resguardo de suministros en sitio es autónoma e inmediata.',
        ev: 'Caso STAR en OPERADORA CICSA sobre kardex mensual de acero y control de cimbra propia y rentada con vales firmados, evidencia fotográfica y cobro de faltantes; experiencia previa en proyectos de gran escala.'
      },
      {
        req: 'Competencia: Administración de Programas de Pago (Giro Petrolero)',
        level: 'Nivel 2 — Competente (Cumple con Validación Pendiente)',
        analysis:
          'Competencia validada bajo transferencia sectorial y escala operativa de proyecto amplio. En su trayectoria y entrevista demostró dominio técnico en control de remesas semanales en sistema SIGA, registro y programación de facturas, autorización de altas de proveedores, amortización de anticipos por módulos en ERP, conciliación de cuentas de anticipos, IVA acreditable y proveedores (cuaderno fiscal) y validación de estatus de cancelación ante el SAT.\n\nAsegura continuidad operativa en el ciclo de pagos y depuración de proveedores, quedando únicamente pendiente validar en la práctica su ejecución en conciliaciones bancarias directas y dispersión de nóminas.',
        ev: 'Control de remesas semanales en sistema SIGA, registro y programación de facturas de proveedores, gestión de pagos y autorización de altas, amortización de anticipos por módulos en ERP y cuaderno fiscal.'
      },
      {
        req: 'Competencia: Administración de Operaciones Contables (Giro Petrolero)',
        level: 'Nivel 1 — Brecha Crítica (No Cumple)',
        analysis:
          'Presenta incumplimiento en esta competencia técnica del perfil. Si bien acredita la escala operativa en proyectos del giro y de infraestructura, en entrevista confirmó que su responsabilidad en sitio se limitó al control de costos indirectos, sin inclusión ni injerencia contable directa sobre el avance financiero del proyecto.\n\nAsimismo, expresó abiertamente no encontrarse actualizado en los boletines vigentes de Normas de Información Financiera (NIF), al haberse desempeñado históricamente bajo principios contables anteriores. Por ello, requiere que la operación contable directa bajo NIF quede centralizada o supervisada desde corporativo.',
        ev: 'En entrevista confirmó que en sitio no tenían inclusión contable sobre el avance financiero y señaló no estar actualizado en boletines vigentes de Normas de Información Financiera (NIF).'
      },
      {
        req: 'Herramientas Tecnológicas, Documentación y Viabilidad de Ingreso',
        level: 'Nivel 2 — Competente (Cumple)',
        analysis:
          'Declara manejo de Gemini y entorno SAP Business, alineándose con las herramientas tecnológicas requeridas en el perfil, además de experiencia operativa en sistema SIGA y plataformas ERP. Reporta manejo de tablas dinámicas con dominio intermedio de Excel, sin constancia de nivel avanzado.\n\nAcredita título y cédula profesional confirmados, aceptación expresa del rango salarial de la vacante y disponibilidad de incorporación en máximo una semana una vez concluido su periodo de incapacidad. Sus cambios laborales previos responden a término de contrato por cierre de proyecto.',
        ev: 'Título y cédula profesional confirmados; manejo declarado de Gemini y SAP Business; disponibilidad en máximo una semana y aceptación del rango salarial propuesto.'
      }
    ],
    areas: [
      {
        title: 'Incumplimiento Normativo en Competencia Contable (Avance con Excepción)',
        desc: 'Al cubrir dos de las tres competencias técnicas requeridas, no alcanza el umbral mínimo normativo del proceso; sin embargo, avanza por excepción autorizada del área solicitante considerando la cobertura de escala operativa y su dominio administrativo y de pagos.'
      },
      {
        title: 'Desactualización en Normas de Información Financiera (NIF)',
        desc: 'Confirmó desactualización en boletines vigentes de NIF y alcance limitado en sitio a costos indirectos sin participación contable del avance financiero. Se requiere definir en el alcance del puesto que los cierres contables bajo NIF serán respaldados desde corporativo.'
      },
      {
        title: 'Validación Pendiente en Conciliaciones Bancarias y Nóminas',
        desc: 'Dentro de la administración de programas de pago, resta validar de forma práctica o documental su experiencia directa en conciliaciones bancarias y dispersión de nóminas.'
      },
      {
        title: 'Cursos Obligatorios Pendientes (Brecha de Onboarding)',
        desc: 'Acredita únicamente actualización fiscal (mediante Taller Integral Fiscal de Empresas Constructoras y Taller de Suspensión de Sellos Digitales). Quedan pendientes de cursar o certificar: Normas de Información Financiera (NIF), Sueldos y Salarios, Excel avanzado (manejo actual intermedio con tablas dinámicas) y Básicos de Universidad Protexa.'
      }
    ],
    fit: [
      {
        label: 'Alineación de Trayectoria y Experiencia',
        score: 'Excede',
        desc: 'Supera ampliamente la experiencia mínima solicitada con trayectoria continua en administración de obra y proyectos desde sus inicios en obra civil e infraestructura hasta el sector petrolero; rotación explicada por término de contrato de proyecto.'
      },
      {
        label: 'Autonomía en Gestión Administrativa',
        score: 'Excede',
        desc: 'Evidencia STAR sólida y comprobable en control de inventarios críticos de acero, administración de cimbra propia y rentada, vales firmados, conciliaciones con contratistas y cobro de faltantes.'
      },
      {
        label: 'Programas de Pago y Control Fiscal',
        score: 'Cumple',
        desc: 'Experiencia práctica en remesas semanales en sistema SIGA, amortización de anticipos en ERP, validación de cancelaciones ante el SAT y cuaderno fiscal; pendiente confirmar conciliaciones bancarias directas y dispersión de nóminas.'
      },
      {
        label: 'Operaciones Contables bajo NIF',
        score: 'Brecha Subsanable',
        desc: 'Sin alcance contable directo sobre avance financiero en sitio y desactualizado en boletines vigentes de NIF; requiere soporte y supervisión contable externa o corporativa.'
      },
      {
        label: 'Escala de Proyecto y Sector Petrolero',
        score: 'Excede',
        desc: 'Cobertura comprobada de plantillas amplias de personal y experiencia en empresas del sector energético y de infraestructura como Permaducto (Grupo Protexa), Arendal, Consorcio Meccie y Coconal.'
      },
      {
        label: 'Integración Tecnológica, Logística y Salario',
        score: 'Cumple',
        desc: 'Título y cédula confirmados, manejo de Gemini y entorno SAP, aceptación del rango salarial e incorporación disponible en máximo una semana.'
      }
    ],
    scorecard: [
      {
        r: 'Escolaridad',
        req: 'Licenciatura requerida — Acredita Licenciado en Contaduría (Universidad Veracruzana, Xalapa, Ver.)',
        ob: 'Cumple'
      },
      {
        r: 'Especialidad',
        req: 'Administración, Contabilidad o Finanzas — Coincidencia directa con Licenciatura en Contaduría',
        ob: 'Cumple'
      },
      {
        r: 'Experiencia',
        req: 'Experiencia comprobada en puesto o similar en administración de obra y proyectos',
        ob: 'Excede',
        subItems: [
          { name: 'OPERADORA CICSA — Administrador de Obra', status: 'Proyecto Star Médica León (Edificación)', ob: 'Cumple' },
          { name: 'ARENDAL — Administrador de Proyecto', status: 'Administración de proyecto en plantilla amplia', ob: 'Cumple' },
          { name: 'PERMADUCTO S.A. DE C.V. (GRUPO PROTEXA) — Administrador de Proyecto', status: 'Administración de proyecto en giro petrolero', ob: 'Cumple' },
          { name: 'CONSORCIO MECCIE SA DE CV — Gerente de Administración', status: 'Gerencia administrativa de obra', ob: 'Cumple' },
          { name: 'COCONAL SAPI DE CV — Contador y Administrador de Obras', status: 'Trayectoria prolongada en proyectos de gran escala', ob: 'Supera' }
        ]
      },
      {
        r: 'Documentos obligatorios',
        req: 'Título y Cédula profesional requeridos',
        ob: 'Cumple',
        subItems: [
          { name: 'Título Profesional', status: 'Posesión confirmada', ob: 'Acreditado' },
          { name: 'Cédula Profesional', status: 'Declarada en CV y confirmada', ob: 'Acreditado' }
        ]
      },
      {
        r: 'Competencias técnicas',
        req: 'Operaciones contables en giro petrolero, programas de pago en giro petrolero y gestión administrativa',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Administración de operaciones contables en empresas del giro petrolero',
            status: 'Nivel 1 — Alcance limitado a costos indirectos y desactualización expresa en NIF',
            ob: 'No Cumple'
          },
          {
            name: 'Administración de programas de pago en empresas del giro petrolero',
            status: 'Nivel 2 — SIGA, ERP, anticipos y cuaderno fiscal validados; pendiente validar conciliaciones bancarias y nóminas',
            ob: 'Cumple'
          },
          {
            name: 'Gestión administrativa',
            status: 'Nivel 3 — Evidencia STAR en Operadora Cicsa sobre acero, cimbra y conciliaciones con contratistas',
            ob: 'Cumple'
          }
        ]
      },
      {
        r: 'Capacitación y Normativa Obligatoria',
        req: 'NIF, Sueldos y Salarios, Excel avanzado, Básicos de Universidad Protexa y Actualización fiscal',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Actualización fiscal',
            status: 'Acredita Taller Integral Fiscal de Empresas Constructoras y Taller de Suspensión de Sellos Digitales',
            ob: 'Acreditado'
          },
          {
            name: 'Normas de Información Financiera (NIF)',
            status: 'Confirmó desactualización en boletines vigentes de NIF',
            ob: 'No Cumple'
          },
          {
            name: 'Sueldos y Salarios',
            status: 'Sin acreditación documental en CV',
            ob: 'No Cumple'
          },
          {
            name: 'Excel avanzado',
            status: 'Reporta dominio intermedio con tablas dinámicas, sin constancia de nivel avanzado',
            ob: 'No Cumple'
          },
          {
            name: 'Básicos de Universidad Protexa',
            status: 'Brecha de Onboarding (Subsanable al ingreso)',
            ob: 'Cumple Parcialmente'
          }
        ]
      },
      {
        r: 'Dictamen Normativo y Resolución',
        req: 'Validación de viabilidad para incorporación bajo esquema de supervisión contable corporativa',
        ob: 'Cumple Parcialmente'
      }
    ],
    gaps:
      'Estatus Normativo: Cumplimiento parcial en competencias técnicas que avanza únicamente bajo Excepción Autorizada por el área solicitante, asumiendo expresamente la brecha en contabilidad directa bajo Normas de Información Financiera (NIF), la cual deberá quedar respaldada y supervisada desde corporativo. Queda pendiente validar conciliaciones bancarias directas y dispersión de nóminas, así como integrar al plan de onboarding los cursos obligatorios faltantes: Normas de Información Financiera (NIF), Sueldos y Salarios, Excel avanzado y Básicos de Universidad Protexa.'
  },
  {
    id: 'salvador-pineda-maximo',
    name: 'SALVADOR PINEDA MAXIMO',
    age: '46 años',
    location: 'Estado de México',
    disponibilidad: 'Inmediata (dispuesto a trasladarse a Tuxpan)',
    trabajoLabel: 'ÚLTIMO TRABAJO:',
    empresaActual: 'en America Energy Service (Cd. Madero / Proyectos CCC González Ortega y San Luis Río Colorado)',
    experienciaResumen: 'Más de catorce años continuos en administración de obra en el sector energético (CFE) e infraestructura',
    title: 'Administrador de Obra',
    cv: './assets/cv-salpi.pdf',
    school: 'Licenciatura en Contaduría y Finanzas (Universidad del Valle de Cuernavaca — UNIVAC) • Título y Cédula Profesional acreditados',
    sub: 'Trayectoria continua en administración de obra en proyectos energéticos para CFE, con título y cédula profesional confirmados; avanza bajo excepción autorizada con contabilidad NIF y dispersión de nómina centralizadas en corporativo.',
    theme: 'amber',
    dictamen: 'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN',
    calificacion: 'MEDIA',
    trayectoriaDestacada: [
      {
        title: 'Gestión Administrativa en Sitio',
        desc: 'Control de requisiciones, órdenes de compra, caja chica con tope de gasto menor, base de datos mensual para evitar duplicidad de EPP (guantes, cascos, chalecos) y auditoría física de vales con almacén.'
      },
      {
        title: 'Control Financiero y Cash Flow',
        desc: 'Manejo de flujo de efectivo presupuestado frente al real (Cash Flow), conciliación de cuenta bancaria asignada al proyecto, seguimiento a cuentas por pagar y recuperación de depósitos en garantía.'
      },
      {
        title: 'Experiencia en Proyectos Energéticos (CFE)',
        desc: 'Administración de obra continua en Edemtec y America Energy Service brindando soporte administrativo en centrales de ciclo combinado para cliente CFE.'
      }
    ],
    analisisIntegral:
      'Muestra una sólida trayectoria superando ampliamente el tiempo de experiencia requerido como Administrador de Obra en el sector energético, con título y cédula profesional confirmados y disponibilidad inmediata para trasladarse a Tuxpan. Demuestra dominio práctico en gestión administrativa de sitio, control de compras y EPP, manejo de Cash Flow, conciliación de cuenta bancaria del proyecto y recuperación de depósitos en garantía. Sus brechas operativas radican en no contar con experiencia previa en el giro petrolero ni en plantillas del tamaño requerido en el proyecto, haber desempeñado un rol contable de apoyo sin aplicación ni actualización en criterios NIF, delegar la dispersión de nóminas a corporativo, y requerir acreditar los cursos obligatorios y la inducción organizacional.',
    fortalezas: [
      {
        req: 'Competencia: Gestión Administrativa',
        level: 'Nivel 3 — Dominio Autónomo (Cumple)',
        analysis:
          'Acredita ejecución autónoma mediante evidencia STAR en entrevista sobre control de requisiciones, órdenes de compra, administración de caja chica con tope definido para gastos menores, base de datos mensual de compras para evitar duplicidad en entrega de EPP (guantes, cascos, chalecos) y auditoría física de vales de entrega en conjunto con almacén.\n\nSu capacidad de ejecución en controles administrativos de obra, disciplina documental y resguardo de suministros es sólida y aplicable de manera inmediata en sitio.',
        ev: 'Evidencia STAR en entrevista sobre control de requisiciones, órdenes de compra, caja chica con límite de gasto menor, base de datos mensual para evitar duplicidad de EPP y auditoría física de vales con almacén.'
      },
      {
        req: 'Competencia: Administración de Programas de Pago (Giro Petrolero)',
        level: 'Nivel 2 — Competente (Cumple bajo Transferencia con Brecha en Nómina)',
        analysis:
          'Competencia validada bajo criterio de transferencia funcional desde el sector energético. En entrevista demostró dominio práctico en el manejo de flujo de efectivo presupuestado frente al real (Cash Flow, ejemplificado con renta de grúa de gran tonelaje), conciliación directa de la cuenta bancaria asignada al proyecto (entradas y salidas de dinero), seguimiento a cuentas por pagar con proveedores y recuperación de depósitos en garantía (casas, maquinaria y tanques de gas).\n\nPresenta como brecha confirmada que no ejecuta dispersión directa de nóminas, dado que en ambas empresas el proceso se envía y dispersa desde corporativo.',
        ev: 'Manejo de Cash Flow (presupuestado frente a real), conciliación de cuenta bancaria de entradas y salidas de dinero del proyecto, seguimiento a proveedores y recuperación de depósitos en garantía; corporativo dispersa la nómina.'
      },
      {
        req: 'Competencia: Administración de Operaciones Contables (Giro Petrolero)',
        level: 'Nivel 1 — Brecha Crítica (No Cumple)',
        analysis:
          'Presenta incumplimiento en esta competencia crítica del perfil. En entrevista confirmó que no cuenta con experiencia en giro petrolero (su trayectoria se ha desarrollado en el sector energético directo con cliente CFE) y que las plantillas máximas administradas en Edemtec y America Energy Service fueron menores a la escala proyectada para la obra.\n\nAsimismo, precisó que su rol contable fue de apoyo (auxiliando en la parte contable con dirección), sin demostrar ejecución de depuraciones colectivas, arqueos sistemáticos de fondos fijos ni actualización o aplicación de criterios NIF (respondiendo únicamente sobre validación de XML y PDF en portal contra orden de compra). Requiere que la contabilidad integral bajo NIF permanezca centralizada en corporativo.',
        ev: 'Confirmó en entrevista haber trabajado únicamente en sector energético con CFE (sin giro petrolero), con plantillas menores al volumen requerido y auxiliando en la parte contable sin acreditar criterios NIF.'
      },
      {
        req: 'Documentación Oficial, Herramientas, Logística y Salario',
        level: 'Nivel 2 — Competente (Cumple)',
        analysis:
          'Cuenta con Licenciatura en Contaduría y Finanzas por la Universidad del Valle de Cuernavaca (UNIVAC), con título y cédula profesional confirmados y validados. En herramientas digitales reporta manejo intermedio de Excel (tablas dinámicas aplicadas a fuerza de trabajo), sin constancia de nivel avanzado.\n\nPresenta alineación logística y salarial favorable: disponibilidad inmediata, disposición para trasladarse a Tuxpan cubriendo su transporte, conformidad con la oferta económica y prestaciones propuestas, sin enfermedades crónicas ni objeción a prueba antidoping. Su salida reciente obedece a término de contrato.',
        ev: 'Licenciatura en Contaduría y Finanzas titulado con cédula profesional validada; disponibilidad inmediata con traslado a Tuxpan, conformidad con la oferta económica y manejo intermedio de Excel con tablas dinámicas.'
      }
    ],
    areas: [
      {
        title: 'Incumplimiento Normativo en Competencia Contable y Giro Petrolero (Avance con Excepción)',
        desc: 'Al cubrir dos de las tres competencias técnicas requeridas, no alcanza el umbral mínimo normativo del filtro; avanza únicamente bajo excepción autorizada por el área solicitante aplicando el criterio de transferencia funcional.'
      },
      {
        title: 'Ausencia de Giro Petrolero, Menor Escala y Rol Contable Auxiliar bajo NIF',
        desc: 'No registra experiencia previa en giro petrolero (trayectoria desarrollada con cliente CFE) y administró plantillas menores al volumen proyectado en sitio. Su participación contable ha sido auxiliar y no acreditó dominio de criterios NIF, por lo que la contabilidad integral bajo NIF debe permanecer respaldada desde corporativo.'
      },
      {
        title: 'Sin Experiencia en Dispersión Directa de Nóminas',
        desc: 'Confirmó en entrevista que tanto en Edemtec como en America Energy Service la dispersión de nóminas se envía y ejecuta desde corporativo, por lo que esta función deberá mantenerse centralizada.'
      },
      {
        title: 'Cursos Obligatorios Pendientes (Brecha Total de Onboarding)',
        desc: 'No acredita cursos obligatorios en su expediente ni en entrevista. Quedan pendientes de cursar o certificar: Normas de Información Financiera (NIF), Sueldos y Salarios, Excel avanzado (manejo actual intermedio con tablas dinámicas), Básicos de Universidad Protexa (Brecha de Onboarding Subsanable) y Actualización fiscal.'
      }
    ],
    fit: [
      {
        label: 'Alineación de Trayectoria y Experiencia',
        score: 'Excede',
        desc: 'Supera ampliamente la experiencia mínima solicitada con trayectoria continua como Administrador de Obra en Edemtec y America Energy Service dentro del sector energético.'
      },
      {
        label: 'Autonomía en Gestión Administrativa',
        score: 'Excede',
        desc: 'Evidencia STAR sólida y comprobable en control de requisiciones, órdenes de compra, caja chica, base de datos mensual para evitar duplicidad de EPP y auditoría física de vales con almacén.'
      },
      {
        label: 'Control de Pagos, Cash Flow y Bancos',
        score: 'Cumple',
        desc: 'Acredita manejo de Cash Flow (presupuestado frente a real), conciliación bancaria de proyecto, seguimiento a proveedores y recuperación de depósitos en garantía; sin dispersión directa de nóminas.'
      },
      {
        label: 'Operaciones Contables bajo NIF y Giro Petrolero',
        score: 'Brecha Subsanable',
        desc: 'Sin experiencia en giro petrolero, con menor escala de plantilla y rol contable auxiliar sin actualización en NIF; requiere que la contabilidad integral bajo NIF permanezca en corporativo.'
      },
      {
        label: 'Capacitación y Herramientas Técnicas',
        score: 'Brecha Subsanable',
        desc: 'Reporta dominio intermedio de Excel con tablas dinámicas para fuerza de trabajo, sin constancia avanzada y con los cinco cursos obligatorios pendientes para plan de onboarding.'
      },
      {
        label: 'Disponibilidad, Logística y Salario',
        score: 'Excede',
        desc: 'Título y cédula profesional confirmados, disponibilidad inmediata con apertura para traslado a Tuxpan, conformidad con la oferta económica y aptitud médica y antidoping.'
      }
    ],
    scorecard: [
      {
        r: 'Escolaridad',
        req: 'Licenciatura requerida — Acredita Licenciatura en Contaduría y Finanzas (Universidad del Valle de Cuernavaca — UNIVAC)',
        ob: 'Cumple'
      },
      {
        r: 'Especialidad',
        req: 'Administración, Contabilidad o Finanzas — Coincidencia directa con Licenciatura en Contaduría y Finanzas',
        ob: 'Cumple'
      },
      {
        r: 'Experiencia',
        req: 'Experiencia comprobada en puesto o similar en administración de obra',
        ob: 'Excede',
        subItems: [
          { name: 'AMERICA ENERGY SERVICE — Administrador de Obra', status: 'Proyectos CCC González Ortega y San Luis Río Colorado (término de contrato)', ob: 'Cumple' },
          { name: 'EDEMTEC — Administrador de Obra', status: 'Trayectoria continua en administración de obra en el sector energético (CFE)', ob: 'Supera' }
        ]
      },
      {
        r: 'Documentos obligatorios',
        req: 'Título y Cédula profesional requeridos (validados por el usuario)',
        ob: 'Cumple',
        subItems: [
          { name: 'Título Profesional', status: 'Validado y confirmado por el usuario', ob: 'Acreditado' },
          { name: 'Cédula Profesional', status: 'Validada y confirmada por el usuario', ob: 'Acreditado' }
        ]
      },
      {
        r: 'Competencias técnicas',
        req: 'Operaciones contables en giro petrolero, programas de pago en giro petrolero y gestión administrativa',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Administración de operaciones contables en empresas del giro petrolero',
            status: 'Nivel 1 — Sin giro petrolero, menor escala de plantilla, rol contable auxiliar y sin criterios NIF',
            ob: 'No Cumple'
          },
          {
            name: 'Administración de programas de pago en empresas del giro petrolero',
            status: 'Nivel 2 — Cash Flow, conciliación bancaria de proyecto, proveedores y depósitos en garantía; sin dispersión directa de nóminas',
            ob: 'Cumple'
          },
          {
            name: 'Gestión administrativa',
            status: 'Nivel 3 — Evidencia STAR sobre requisiciones, caja chica, base de datos de EPP y auditoría física de vales con almacén',
            ob: 'Cumple'
          }
        ]
      },
      {
        r: 'Capacitación y Normativa Obligatoria',
        req: 'NIF, Sueldos y Salarios, Excel avanzado, Básicos de Universidad Protexa y Actualización fiscal',
        ob: 'No Cumple',
        subItems: [
          {
            name: 'Normas de Información Financiera (NIF)',
            status: 'No acreditó aplicación ni actualización en criterios NIF en entrevista',
            ob: 'No Cumple'
          },
          {
            name: 'Sueldos y Salarios',
            status: 'Sin acreditación documental en CV',
            ob: 'No Cumple'
          },
          {
            name: 'Excel avanzado',
            status: 'Confirmó nivel intermedio con tablas dinámicas, sin constancia avanzada',
            ob: 'No Cumple'
          },
          {
            name: 'Actualización fiscal',
            status: 'Sin acreditación documental en CV',
            ob: 'No Cumple'
          },
          {
            name: 'Básicos de Universidad Protexa',
            status: 'Brecha de Onboarding (Subsanable al ingreso)',
            ob: 'Cumple Parcialmente'
          }
        ]
      },
      {
        r: 'Dictamen Normativo y Resolución',
        req: 'Validación de viabilidad para incorporación con contabilidad NIF y nómina centralizadas en corporativo',
        ob: 'Cumple Parcialmente'
      }
    ],
    gaps:
      'Estatus Normativo: Cumplimiento parcial en competencias técnicas que avanza únicamente bajo Excepción Autorizada por el área solicitante, con Título y Cédula Profesional ya validados. Asume expresamente la brecha en operaciones contables bajo Normas de Información Financiera (NIF), ausencia de giro petrolero, menor escala de plantilla y falta de dispersión directa de nóminas, por lo que tanto la contabilidad integral bajo NIF como la dispersión de nómina deberán operarse desde corporativo. Es indispensable integrar al plan de onboarding los cinco cursos obligatorios faltantes: Normas de Información Financiera (NIF), Sueldos y Salarios, Excel avanzado (manejo actual intermedio), Básicos de Universidad Protexa y Actualización fiscal.'
  },
  {
    id: 'abraham-avila-vera',
    name: 'ABRAHAM AVILA VERA',
    age: '43 años',
    location: 'Veracruz',
    disponibilidad: '11 de enero',
    trabajoLabel: 'TRABAJO ACTUAL:',
    empresaActual: 'en WORLEY (Veracruz, Ver.)',
    experienciaResumen: 'Más de quince años en administración de obra y general, incluyendo casi diez años en el ramo petrolero',
    title: 'Comprador / Supervisor Administrativo de Servicios',
    cv: './assets/cv-abavi.pdf',
    school: 'Licenciatura en Administración de Empresas (Instituto de Estudios Superiores, Poza Rica) • Título Universitario confirmado (Cédula Profesional pendiente de validación)',
    sub: 'Trayectoria consolidada en administración de obra y bases del sector petrolero con escala de proyecto grande; título universitario confirmado, cédula profesional pendiente de validación y avance bajo excepción autorizada.',
    theme: 'amber',
    dictamen: 'CUMPLIMIENTO PARCIAL / REQUIERE VALIDACIÓN',
    calificacion: 'MEDIA',
    trayectoriaDestacada: [
      {
        title: 'Gestión Administrativa en Campo Petrolero',
        desc: 'Administración de bases petroleras en Veracruz y Villahermosa (Multiservicios de Perforación Geopetroleros), control de fondos deducibles, comedor y pagos sindicales logrando reducción de costos sin paros operativos, además de negociación de créditos y supervisión física de almacén.'
      },
      {
        title: 'Control de Fondos, Remesas y Oracle',
        desc: 'Solicitud semanal de recursos vía remesas, seguimiento a cuentas por pagar, control de gastos y conciliación de tarjetas y comprobaciones operativas mediante el sistema Oracle.'
      },
      {
        title: 'Trayectoria en Ramo Petrolero y Construcción',
        desc: 'Desempeño sostenido como Comprador/Supervisor Administrativo y Administrador General en empresas como Worley, Granjas Ojai, Multiservicios de Perforación Geopetroleros, Chamsa Grupo Corporativo y Bufete Inmobiliario, Industrial y Constructor del Sur.'
      }
    ],
    analisisIntegral:
      'Muestra una sólida trayectoria superando ampliamente el tiempo de experiencia requerido en administración de obra y bases del sector petrolero, cubriendo la escala operativa de gran plantilla solicitada y con título universitario confirmado. Demuestra dominio inmediato en gestión administrativa de campo petrolero, negociación sindical sin paros y control físico de almacén, así como cumplimiento parcial en administración de fondos vía remesas, cuentas por pagar y conciliación de gastos en Oracle. Sus brechas radican en recabar y validar físicamente su Cédula Profesional pendiente, no ejecutar dispersión de nóminas ni elaboración de presupuestos, requerir respaldo corporativo en operación contable integral, depuraciones colectivas y arqueos sistemáticos de fondos fijos, y acreditar los cinco cursos obligatorios del perfil.',
    fortalezas: [
      {
        req: 'Competencia: Gestión Administrativa',
        level: 'Nivel 3 — Dominio Autónomo (Cumple)',
        analysis:
          'Acredita ejecución autónoma mediante evidencia STAR sólida en entrevista sobre administración de bases petroleras en Veracruz y Villahermosa (Multiservicios de Perforación Geopetroleros), control de caja chica deducible, fondo de comedor y pagos a sindicatos con reducción importante de costos sindicales y cero paros operativos.\n\nAsimismo, demostró negociación de créditos con proveedores en Luna Rodríguez y supervisión física directa de entregas en almacén para cuadrar lo pagado contra lo recibido. Cubre plenamente la escala operativa de gran plantilla requerida.',
        ev: 'En entrevista detalló el manejo de caja chica deducible, fondo de comedor y pagos sindicales reduciendo costos sin paros, además de supervisión física personal en almacén para cuadrar lo pagado con lo recibido.'
      },
      {
        req: 'Competencia: Administración de Programas de Pago (Giro Petrolero)',
        level: 'Nivel 2 — Competente (Cumplimiento Parcial)',
        analysis:
          'Cubre la escala de proyecto amplia y acredita parcialmente los sub-elementos operativos mediante control de fondos (solicitud semanal vía remesas y manejo de fondos operativos, comedor y sindicatos) y conciliación de gastos y tarjeta a través del sistema Oracle.\n\nPresenta incumplimiento confirmado en dispersión de nóminas (precisó en entrevista que únicamente generaba la prenómina) y falta de comprobación en elaboración de presupuestos y conciliación integral de cuentas bancarias de tesorería.',
        ev: 'Explicó que el recurso se solicitaba semanalmente vía remesas, que realiza conciliación de gastos mediante sistema Oracle y aclaró que en nómina únicamente generaba la prenómina.'
      },
      {
        req: 'Competencia: Administración de Operaciones Contables (Giro Petrolero)',
        level: 'Nivel 1 — Brecha Detectada (Cumplimiento Parcial)',
        analysis:
          'Cubre la escala operativa de gran plantilla en proyectos del ramo petrolero y acredita casi una década de experiencia directa en el sector. Dentro de los controles operativos evaluados, demuestra experiencia en cuentas por pagar, control de gastos, remesas semanales y lectura de estado de resultados.\n\nSin embargo, no resultó comprobable su ejecución en depuraciones colectivas ni en arqueos sistemáticos de fondos fijos, ni acreditó conocimientos o actualización en Normas de Información Financiera (NIF), requiriendo soporte contable integral desde corporativo.',
        ev: 'Acredita experiencia en proyecto de gran escala en el ramo petrolero manejando cuentas por pagar, control de gastos y estado de resultados, sin comprobar depuraciones colectivas, arqueos sistemáticos de fondos fijos ni criterios NIF.'
      },
      {
        req: 'Documentación Oficial y Herramientas Tecnológicas',
        level: 'Nivel 2 — Competente (Validación Documental Parcial)',
        analysis:
          'Cuenta con Licenciatura en Administración de Empresas (Instituto de Estudios Superiores de Poza Rica) con Título Universitario confirmado en formato físico y digital por el usuario. La Cédula Profesional permanece pendiente de validación al no constar en CV ni en entrevista.\n\nEn herramientas declara únicamente paquetería Office en su perfil, sin abordar Excel en entrevista ni acreditar constancia de nivel avanzado.',
        ev: 'Título Universitario confirmado en formato físico y digital; Cédula Profesional pendiente de recabar y validar; paquetería Office declarada en perfil sin acreditación de Excel avanzado.'
      }
    ],
    areas: [
      {
        title: 'Cumplimiento Técnico Parcial (Avance con Excepción Autorizada)',
        desc: 'Cubre plenamente Gestión Administrativa y de forma parcial Programas de Pago y Operaciones Contables en el giro petrolero, sin alcanzar el mínimo normativo del filtro; avanza únicamente bajo excepción autorizada por el área solicitante para proyecto de gran plantilla.'
      },
      {
        title: 'Brechas en Contabilidad Integral, Presupuestos y Dispersión de Nóminas',
        desc: 'Confirmó que en nóminas su alcance se limitaba a generar la prenómina (sin dispersión directa), y no comprobó elaboración de presupuestos, conciliación integral de cuentas bancarias de tesorería, depuraciones colectivas ni arqueos sistemáticos de fondos fijos. Estas funciones requieren respaldo desde corporativo.'
      },
      {
        title: 'Cédula Profesional Pendiente de Validación Física',
        desc: 'Aunque el Título Universitario ya fue confirmado, la Cédula Profesional no figura en el CV ni fue mencionada en entrevista, por lo que debe solicitarse y validarse físicamente antes de formalizar contratación.'
      },
      {
        title: 'Cursos Obligatorios Pendientes (Brecha Total de Onboarding)',
        desc: 'No cuenta con sección de cursos acreditados en CV ni evidenció capacitación en entrevista. Quedan pendientes los cinco requisitos obligatorios: Normas de Información Financiera (NIF), Sueldos y Salarios, Excel avanzado (solo declara paquetería Office general), Básicos de Universidad Protexa (Brecha de Onboarding Subsanable) y Actualización fiscal.'
      }
    ],
    fit: [
      {
        label: 'Alineación de Trayectoria y Ramo Petrolero',
        score: 'Excede',
        desc: 'Supera ampliamente la experiencia mínima requerida con trayectoria sostenida en administración de obra y casi una década directa en empresas del ramo petrolero.'
      },
      {
        label: 'Autonomía en Gestión Administrativa de Campo',
        score: 'Excede',
        desc: 'Dominio operativo inmediato en bases petroleras, manejo de fondos operativos y sindicales sin paros, negociación de créditos con proveedores y supervisión física directa de almacén.'
      },
      {
        label: 'Programas de Pago, Remesas y Oracle',
        score: 'Cumple Parcialmente',
        desc: 'Acredita remesas semanales, control de fondos y conciliación de gastos en sistema Oracle, pero no dispersa nóminas (solo prenómina) ni comprobó elaboración de presupuestos.'
      },
      {
        label: 'Operaciones Contables bajo NIF',
        score: 'Brecha Subsanable',
        desc: 'Familiaridad con cuentas por pagar, control de gastos y estado de resultados en el giro petrolero, pero sin comprobar depuraciones colectivas, arqueos sistemáticos de fondos fijos ni criterios NIF.'
      },
      {
        label: 'Documentación Oficial y Cédula',
        score: 'Cumple Parcialmente',
        desc: 'Título Universitario confirmado en físico y digital por el usuario; Cédula Profesional pendiente de recabar y validar físicamente.'
      },
      {
        label: 'Capacitación y Herramientas Técnicas',
        score: 'Brecha Subsanable',
        desc: 'Declara únicamente paquetería Office sin constancia de Excel avanzado y requiere cursar los cinco requisitos obligatorios del perfil en plan de onboarding.'
      }
    ],
    scorecard: [
      {
        r: 'Escolaridad',
        req: 'Licenciatura requerida — Acredita Licenciatura en Administración de Empresas (Instituto de Estudios Superiores, Poza Rica)',
        ob: 'Cumple'
      },
      {
        r: 'Especialidad',
        req: 'Administración, Contabilidad o Finanzas — Coincidencia directa con Licenciatura en Administración de Empresas',
        ob: 'Cumple'
      },
      {
        r: 'Experiencia',
        req: 'Experiencia comprobada en puesto o similar en administración de obra y ramo petrolero',
        ob: 'Excede',
        subItems: [
          { name: 'WORLEY — Comprador / Supervisor Administrativo de Servicios', status: 'Veracruz, Veracruz (Experiencia actual en el sector)', ob: 'Cumple' },
          { name: 'GRANJAS OJAI SA DE CV — Coordinador Administrativo', status: 'Construcción', ob: 'Cumple' },
          { name: 'MULTISERVICIOS DE PERFORACION GEOPETROLEROS SA DE CV — Administrador General', status: 'Ramo Petrolero y Construcción (bases Veracruz y Villahermosa, gran escala)', ob: 'Supera' },
          { name: 'CHAMSA GRUPO CORPORATIVO SA DE CV — Compras y Administración', status: 'Ramo Petrolero', ob: 'Cumple' },
          { name: 'CONSORCIO DE DESARROLLO BUONA TERRA / BUFETE INMOBILIARIO / IMPULSORA', status: 'Trayectoria continua en administración de obra y ramo petrolero', ob: 'Cumple' }
        ]
      },
      {
        r: 'Documentos obligatorios',
        req: 'Título y Cédula profesional requeridos',
        ob: 'Cumple Parcialmente',
        subItems: [
          { name: 'Título Universitario', status: 'Confirmado en formato físico y digital por el usuario', ob: 'Acreditado' },
          { name: 'Cédula Profesional', status: 'Pendiente de recabar y validar físicamente (no referida en CV ni entrevista)', ob: 'Cumple Parcialmente' }
        ]
      },
      {
        r: 'Competencias técnicas',
        req: 'Operaciones contables en giro petrolero, programas de pago en giro petrolero y gestión administrativa',
        ob: 'Cumple Parcialmente',
        subItems: [
          {
            name: 'Administración de operaciones contables en empresas del giro petrolero',
            status: 'Nivel 1 — Escala amplia y ramo petrolero cubiertos con cuentas por pagar y estado de resultados; no comprobable en depuraciones colectivas, arqueos sistemáticos ni NIF',
            ob: 'Cumple Parcialmente'
          },
          {
            name: 'Administración de programas de pago en empresas del giro petrolero',
            status: 'Nivel 2 — Acredita remesas semanales, control de fondos y conciliación en Oracle; no dispersa nóminas (solo prenómina) ni comprobó presupuestos',
            ob: 'Cumple Parcialmente'
          },
          {
            name: 'Gestión administrativa',
            status: 'Nivel 3 — Evidencia STAR en bases petroleras, fondos operativos y sindicales sin paros, créditos con proveedores y supervisión física de almacén',
            ob: 'Cumple'
          }
        ]
      },
      {
        r: 'Capacitación y Normativa Obligatoria',
        req: 'NIF, Sueldos y Salarios, Excel avanzado, Básicos de Universidad Protexa y Actualización fiscal',
        ob: 'No Cumple',
        subItems: [
          {
            name: 'Normas de Información Financiera (NIF)',
            status: 'Sin acreditación documental ni dominio comprobado en entrevista',
            ob: 'No Cumple'
          },
          {
            name: 'Sueldos y Salarios',
            status: 'Sin acreditación documental ni dominio comprobado en entrevista',
            ob: 'No Cumple'
          },
          {
            name: 'Excel avanzado',
            status: 'Declara únicamente paquetería Office general, sin constancia avanzada',
            ob: 'No Cumple'
          },
          {
            name: 'Actualización fiscal',
            status: 'Sin acreditación documental ni dominio comprobado en entrevista',
            ob: 'No Cumple'
          },
          {
            name: 'Básicos de Universidad Protexa',
            status: 'Brecha de Onboarding (Subsanable al ingreso)',
            ob: 'Cumple Parcialmente'
          }
        ]
      },
      {
        r: 'Dictamen Normativo y Resolución',
        req: 'Validación de viabilidad para incorporación con soporte corporativo contable/nómina y validación de Cédula Profesional',
        ob: 'Cumple Parcialmente'
      }
    ],
    gaps:
      'Estatus Normativo: Cumplimiento parcial en competencias técnicas que avanza únicamente bajo Excepción Autorizada por el área solicitante para proyecto de gran plantilla, asumiendo expresamente las brechas en contabilidad integral bajo NIF, depuraciones colectivas, arqueos sistemáticos de fondos fijos, elaboración de presupuestos y dispersión directa de nóminas (las cuales deberán quedar respaldadas desde corporativo). Asimismo, es indispensable recabar y validar físicamente su Cédula Profesional pendiente e integrar al plan de onboarding los cinco cursos obligatorios: Normas de Información Financiera (NIF), Sueldos y Salarios, Excel avanzado, Básicos de Universidad Protexa y Actualización fiscal.'
  }
];
