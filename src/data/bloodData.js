// Datos científicos, contenido educativo y sedes para Blood Project: Aeloria

export const PALETTE = {
  bloodRed: '#C1272D',
  wineRed: '#5C0A1A',
  white: '#FFFFFF',
  black: '#111111',
  beige: '#F5EEDD',
  beigeLight: '#FAF6EE',
  grayLight: '#E8E1D2',
  grayText: '#4A4A4A',
  accentSuccess: '#2E7D32',
}

export const SCIENTIFIC_STATS = [
  {
    value: '9,600 - 10,000',
    label: 'Unidades necesarias al año en Iquitos',
    description: 'Un promedio de 800 unidades mensuales requeridas para abastecer a los hospitales de la ciudad y la región Loreto.',
  },
  {
    value: '< 1.5%',
    label: 'Donación voluntaria real',
    description: 'La gran mayoría de donaciones en el país son por reposición ante emergencias críticas, no por cultura voluntaria.',
  },
  {
    value: '450 ml',
    label: 'Volumen de una donación estándar',
    description: 'Aproximadamente el 10% del volumen sanguíneo total de un adulto, que se recupera naturalmente en 24 a 48 horas.',
  },
  {
    value: 'Hasta 3',
    label: 'Vidas salvadas por cada donación',
    description: 'Al fraccionarse en concentrado de hematíes (glóbulos rojos), plaquetas y plasma fresco congelado.',
  },
]

export const DISEASES_DATA = [
  {
    title: 'Leucemia y Cáncer Hematológico',
    tag: 'Oncología',
    description: 'Los pacientes sometidos a quimioterapia sufren aplasia medular y requieren transfusiones continuas de plaquetas y glóbulos rojos para sobrevivir.',
    need: 'Semanalmente hasta 6 a 8 unidades de plaquetas.',
  },
  {
    title: 'Dengue Hemorrágico y Malaria en la Selva',
    tag: 'Endemias de Loreto',
    description: 'En Iquitos y la cuenca amazónica, los brotes de dengue causan trombocitopenia severa con riesgo inminente de hemorragia mortal.',
    need: 'Plaquetas inmediatas para frenar shock hemorrágico.',
  },
  {
    title: 'Hemorragias Obstétricas y Postparto',
    tag: 'Salud Materna',
    description: 'La principal causa de muerte materna evitable en la Amazonía peruana. Un parto con complicaciones puede consumir entre 4 y 10 unidades de sangre.',
    need: 'Concentrado de glóbulos rojos y plasma de urgencia.',
  },
  {
    title: 'Anemia Severa Infantil y Desnutrición',
    tag: 'Pediatría',
    description: 'En Loreto, más del 50% de niños sufre de anemia. Cuadros infecciosos severos pueden requerir transfusiones de rescate.',
    need: 'Hematíes compatibles pediátricos.',
  },
  {
    title: 'Traumatismos y Accidentes Fluviales/Viales',
    tag: 'Emergencias',
    description: 'Pacientes politraumatizados ingresados en shock hipovolémico que requieren transfusión masiva en sus primeras 2 horas de atención.',
    need: 'Soporte vital inmediato de glóbulos rojos O negativo y O positivo.',
  },
  {
    title: 'Cirugías Complejas y Trasplantes',
    tag: 'Quirúrgico',
    description: 'Intervenciones cardiovasculares, traumatológicas y de abdomen agudo que no pueden ejecutarse sin reserva previa en el banco de sangre.',
    need: 'Entre 2 y 5 unidades de reserva por paciente.',
  },
]

export const BLOOD_COMPONENTS = [
  {
    name: 'Glóbulos Rojos (Hematíes)',
    fraction: '40% - 45% del volumen',
    role: 'Transportan el oxígeno desde los pulmones a todos los tejidos y órganos mediante la hemoglobina.',
    lifespan: 'Se conservan hasta 42 días en refrigeración.',
    target: 'Pacientes anémicos, cirugías, hemorragias agudas y partos.',
  },
  {
    name: 'Plaquetas',
    fraction: '< 1% del volumen',
    role: 'Fragmentos celulares esenciales que forman tapones hemostáticos para detener hemorragias.',
    lifespan: 'Se conservan solo 5 días en agitación continua.',
    target: 'Pacientes con leucemia, dengue grave con hemorragia y trasplantes.',
  },
  {
    name: 'Plasma Fresco Congelado',
    fraction: '55% del volumen',
    role: 'Líquido dorado rico en agua, albúmina, factores de coagulación e inmunoglobulinas protectoras.',
    lifespan: 'Se conserva hasta 1 año congelado a -30°C.',
    target: 'Grandes quemados, trastornos hepáticos graves y shock hemorrágico.',
  },
  {
    name: 'Glóbulos Blancos (Leucocitos)',
    fraction: '< 1% del volumen',
    role: 'Defienden al organismo de infecciones, virus y bacterias. Se filtran durante el procesamiento para mayor seguridad transfusional.',
    lifespan: 'Filtrados para transfusiones seguras.',
    target: 'Inmunidad natural del donante.',
  },
]

export const MOTIVATION_CARDS = [
  {
    id: 1,
    title: 'Multiplica tu Vida por Tres',
    subtitle: '1 donante = 3 personas con esperanza',
    text: 'Tu donación de tan solo 450 ml se separa en 3 componentes biológicos esenciales. Una sola sesión de 10 minutos puede salvar a una madre en parto, a un niño con leucemia y a una víctima de accidente.',
    badge: 'Impacto Triple',
    icon: 'heart-pulse',
  },
  {
    id: 2,
    title: 'Renovación Celular Gratuita',
    subtitle: 'Beneficio biológico para el donante',
    text: 'Al donar sangre, tu médula ósea se estimula para generar células sanguíneas nuevas y jóvenes. Además, equilibra los depósitos corporales de hierro y favorece un mejor flujo cardiovascular.',
    badge: 'Salud Personal',
    icon: 'activity',
  },
  {
    id: 3,
    title: 'Solidaridad Viva en Iquitos',
    subtitle: 'Nuestra Amazonía nos necesita unidos',
    text: 'Debido a la geografía de Loreto, no podemos pedir sangre por carretera a otras ciudades. Cada gota donada en Iquitos se queda en Iquitos para proteger a nuestras familias e hijos.',
    badge: 'Compromiso Regional',
    icon: 'map-pin',
  },
  {
    id: 4,
    title: 'El Orgullo del Héroe Anónimo',
    subtitle: 'Empatía pura sin esperar nada a cambio',
    text: 'No necesitas capa ni superpoderes. Donar sangre es el acto de altruismo más puro y generoso que un ser humano puede regalarle a un desconocido en su momento más oscuro.',
    badge: 'Humanidad',
    icon: 'award',
  },
]

export const MYTHS_AND_FACTS = [
  {
    id: 1,
    myth: 'Donar sangre engorda o te hace adelgazar.',
    fact: 'Falso. La donación de sangre no modifica el metabolismo ni el apetito. Tu organismo solo pierde líquidos y células que se reponen naturalmente en horas y días sin alterar tu peso.',
    scientificReason: 'Las 450 calorías quemadas en la regeneración no tienen impacto en el peso corporal.',
  },
  {
    id: 2,
    myth: 'Si tengo tatuajes o piercings nunca más podré donar.',
    fact: 'Falso. Solo debes esperar entre 6 y 12 meses tras realizarte el tatuaje o perforación, como periodo de ventana de seguridad contra posibles infecciones.',
    scientificReason: 'Pasado ese tiempo, las pruebas serológicas garantizan total inocuidad.',
  },
  {
    id: 3,
    myth: 'Donar sangre debilita el cuerpo y causa anemia.',
    fact: 'Falso. Antes de la extracción se mide tu hemoglobina al instante. Si tienes niveles bajos, no se realiza la donación por protección de tu salud.',
    scientificReason: 'Solo se extrae un volumen seguro que tu médula ósea regenera de inmediato.',
  },
  {
    id: 4,
    myth: 'Te puedes contagiar de VIH o hepatitis durante la donación.',
    fact: 'Imposible. Todo el material utilizado (agujas, bolsas y mangueras) es 100% estéril, desechable y de un solo uso. Se abre frente a ti y se descarta en bioseguridad.',
    scientificReason: 'No hay ningún contacto con fluidos de otras personas.',
  },
  {
    id: 5,
    myth: 'Las personas con diabetes o hipertensión jamás pueden donar.',
    fact: 'Mito. Las personas hipertensas o diabéticas que toman medicamentos habituales y se encuentran con valores estables y controlados sí pueden ser aptas.',
    scientificReason: 'Se evalúa caso a caso en el chequeo médico previo.',
  },
  {
    id: 6,
    myth: 'Hay que estar en ayunas total de muchas horas para donar.',
    fact: 'Falso y contraproducente. No debes ir en ayunas. Se recomienda tomar líquidos abundantes (agua, té, café o jugos) y un desayuno ligero sin lácteos grasos ni frituras.',
    scientificReason: 'Una buena hidratación evita mareos y facilita la extracción rápida.',
  },
]

export const DONATION_REQUIREMENTS = [
  {
    id: 'age',
    text: 'Tener entre 18 y 65 años de edad',
    detail: 'Menores de edad no pueden donar según ley nacional; mayores de 65 requieren aprobación médica individual.',
  },
  {
    id: 'weight',
    text: 'Pesar más de 50 kg (110 libras)',
    detail: 'Asegura que la extracción de 450 ml no supere el porcentaje seguro de tu volemia corporal.',
  },
  {
    id: 'health',
    text: 'Estar en buen estado general de salud',
    detail: 'Sin síntomas de resfriado, gripe, fiebre, diarrea o infecciones activas en los últimos 14 días.',
  },
  {
    id: 'document',
    text: 'Presentar documento de identidad original',
    detail: 'DNI vigente o carné de extranjería para el registro legal del banco de sangre.',
  },
  {
    id: 'food',
    text: 'Haber tomado un desayuno o refrigerio ligero',
    detail: 'Haber consumido líquidos y comida baja en grasas; no haber ingerido alcohol en las últimas 24 horas.',
  },
  {
    id: 'tattoos',
    text: 'Más de 12 meses sin tatuajes ni piercings nuevos',
    detail: 'Tiempo normativo de bioseguridad para garantizar la inocuidad inmunológica.',
  },
]

export const DONATION_STEPS = [
  {
    step: 1,
    title: 'Registro',
    shortDesc: 'Completa tus datos.',
    fullDesc: 'Presentas tu DNI, te registras en el sistema del banco de sangre y llenas un cuestionario de salud confidencial.',
    time: '5 - 10 min',
  },
  {
    step: 2,
    title: 'Evaluación',
    shortDesc: 'Chequeo médico rápido.',
    fullDesc: 'Un profesional de la salud evalúa tu hemoglobina (micro pinchazo en el dedo), presión arterial, pulso y valida tu aptitud.',
    time: '5 - 8 min',
  },
  {
    step: 3,
    title: 'Donación',
    shortDesc: 'Extracción de sangre.',
    fullDesc: 'Te recuestas en una camilla ergonómica. La extracción de 450 ml dura solo entre 8 y 10 minutos, atendido por personal experto con material estéril.',
    time: '8 - 12 min',
  },
  {
    step: 4,
    title: 'Descanso',
    shortDesc: 'Refrigerio y recuperación.',
    fullDesc: 'Descansas sentado 10 a 15 minutos mientras disfrutas de un refrigerio e hidratación saludable. ¡Te vas como héroe!',
    time: '10 - 15 min',
  },
]

export const IQUITOS_LOCATIONS = [
  {
    id: 'hrl',
    name: 'Hospital Regional de Loreto "Felipe Arriola Iglesias"',
    type: 'Banco de Sangre Tipo II - Referencial',
    address: 'Av. 28 de Julio s/n, Distrito de Punchana, Iquitos',
    hours: 'Lunes a Sábado: 7:00 a.m. - 6:00 p.m. (Emergencias 24h)',
    phone: '(065) 25-2244 / 25-2245',
    notes: 'Principal centro de referencia para casos complejos y hemocomponentes en Loreto.',
    mapsUrl: 'https://maps.google.com/?q=Hospital+Regional+de+Loreto+Iquitos',
    coords: { x: '42%', y: '30%' },
  },
  {
    id: 'hai',
    name: 'Hospital de Apoyo Iquitos "César Garayar García"',
    type: 'Banco de Sangre Tipo I',
    address: 'Calle Cornejo Portugal / Av. Grau cuadra 12, Iquitos',
    hours: 'Lunes a Viernes: 7:30 a.m. - 1:00 p.m. / 2:30 p.m. - 5:30 p.m.',
    phone: '(065) 23-1181',
    notes: 'Atención cercana en el centro urbano de Iquitos, moderno módulo de donación.',
    mapsUrl: 'https://maps.google.com/?q=Hospital+de+Apoyo+Iquitos+Cesar+Garayar+Garcia',
    coords: { x: '58%', y: '52%' },
  },
  {
    id: 'essalud',
    name: 'Hospital III EsSalud Iquitos',
    type: 'Centro de Hemoterapia y Banco de Sangre',
    address: 'Av. La Marina s/n, Punchana, Iquitos',
    hours: 'Lunes a Sábado: 7:00 a.m. - 12:30 p.m.',
    phone: '(065) 25-1033',
    notes: 'Abierto para asegurados y donantes voluntarios de toda la comunidad loretana.',
    mapsUrl: 'https://maps.google.com/?q=Hospital+III+EsSalud+Iquitos',
    coords: { x: '35%', y: '45%' },
  },
]

export const MOTIVATIONAL_QUOTES = [
  {
    quote: 'La sangre más cara del mundo no es la que se compra, sino la que no está cuando una vida se apaga.',
    author: 'Reflexión médica sobre transfusión oportuna',
  },
  {
    quote: 'Donar sangre no cuesta nada, pero para quien la recibe lo vale absolutamente todo: otra oportunidad de ver crecer a sus hijos.',
    author: 'Campaña Humanitaria Aeloria',
  },
  {
    quote: 'Llevas en tus venas el milagro que alguien en un hospital de Iquitos está rezando por recibir hoy mismo.',
    author: 'Voz solidaria amazónica',
  },
  {
    quote: 'No todos los héroes llevan capa; algunos solo extienden el brazo durante diez minutos.',
    author: 'Comunidad Blood Project',
  },
]

export const ALL_BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

// Compatibilidad de concentrado de hematíes (glóbulos rojos) por grupo receptor
export const RBC_COMPATIBILITY = {
  'O-': { compatible: ['O-'], antibodies: 'Anti-A, Anti-B (sin antígeno RhD)' },
  'O+': { compatible: ['O-', 'O+'], antibodies: 'Anti-A, Anti-B' },
  'A-': { compatible: ['O-', 'A-'], antibodies: 'Anti-B (sin antígeno RhD)' },
  'A+': { compatible: ['O-', 'O+', 'A-', 'A+'], antibodies: 'Anti-B' },
  'B-': { compatible: ['O-', 'B-'], antibodies: 'Anti-A (sin antígeno RhD)' },
  'B+': { compatible: ['O-', 'O+', 'B-', 'B+'], antibodies: 'Anti-A' },
  'AB-': { compatible: ['O-', 'A-', 'B-', 'AB-'], antibodies: 'Sin Anti-A ni Anti-B (sin antígeno RhD)' },
  'AB+': { compatible: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'], antibodies: 'Sin Anti-A, Anti-B ni restricción RhD' },
}

export const CLINICAL_CASES = [
  {
    id: 1,
    level: 'Caso 1 • Nivel Inicial',
    title: 'Politraumatismo por accidente de tránsito',
    patient: 'Varón de 28 años con hemorragia activa tras accidente de moto en Iquitos.',
    urgency: 'Urgencia Crítica',
    unitsNeeded: 2,
    tests: {
      antiA: false,
      antiB: true,
      antiD: false,
    },
    correctType: 'B-',
    inventory: [
      { type: 'A+', count: 1 },
      { type: 'B+', count: 2 },
      { type: 'B-', count: 1 },
      { type: 'O-', count: 2 },
      { type: 'AB-', count: 1 },
    ],
    idealHint: 'Recuerda que solo hay 1 unidad de su grupo idéntico disponible; completa con hematíes compatibles sin antígenos A, B ni RhD.',
    optimalSelection: { 'B-': 1, 'O-': 1 },
    successNote: 'Diagnóstico correcto (B-). Transfundiste 1 unidad isogrupo B- y completaste con 1 unidad O- (hematíes universales sin antígenos A, B ni D), evitando reacción hemolítica y cuidando el stock O-.',
  },
  {
    id: 2,
    level: 'Caso 2 • Nivel Intermedio',
    title: 'Hemorragia obstétrica postparto',
    patient: 'Mujer de 24 años ingresada en sala de partos con atonía uterina y pérdida aguda de sangre.',
    urgency: 'Emergencia Materna',
    unitsNeeded: 2,
    tests: {
      antiA: true,
      antiB: false,
      antiD: true,
    },
    correctType: 'A+',
    inventory: [
      { type: 'A+', count: 1 },
      { type: 'A-', count: 1 },
      { type: 'B+', count: 2 },
      { type: 'O+', count: 2 },
      { type: 'O-', count: 1 },
      { type: 'AB+', count: 1 },
    ],
    idealHint: 'Su plasma contiene anticuerpos Anti-B. Puedes combinar su grupo idéntico disponible con otra bolsa compatible sin antígeno B.',
    optimalSelection: { 'A+': 1, 'O+': 1 },
    successNote: 'Paciente estabilizada (A+). El suero Anti-A y Anti-D aglutinaron (+), confirmando A+. Evitaste las bolsas B+ y AB+ que portan el antígeno B incompatible.',
  },
  {
    id: 3,
    level: 'Caso 3 • Nivel Avanzado',
    title: 'Dengue grave con shock hemorrágico',
    patient: 'Joven de 16 años procedente de Punchana con dengue grave y hemorragia digestiva severa.',
    urgency: 'Cuidados Intensivos',
    unitsNeeded: 2,
    tests: {
      antiA: false,
      antiB: false,
      antiD: false,
    },
    correctType: 'O-',
    inventory: [
      { type: 'A-', count: 2 },
      { type: 'B-', count: 1 },
      { type: 'O+', count: 2 },
      { type: 'O-', count: 2 },
      { type: 'AB-', count: 1 },
    ],
    idealHint: 'Ninguno de los sueros aglutinó. Cuidado con el factor RhD positivo en un paciente Rh negativo.',
    optimalSelection: { 'O-': 2 },
    successNote: '¡Excelente criterio clínico! Al no haber aglutinación en Anti-A, Anti-B ni Anti-D, el paciente es O-. Solo puede recibir concentrado de hematíes O- para evitar reacción por antígenos A, B o RhD.',
  },
  {
    id: 4,
    level: 'Caso 4 • Nivel Experto',
    title: 'Cirugía torácica de urgencia',
    patient: 'Adulto de 52 años en quirófano por traumatismo torácico cerrado que requiere reposición masiva.',
    urgency: 'Quirófano • 3 Unidades',
    unitsNeeded: 3,
    tests: {
      antiA: true,
      antiB: true,
      antiD: false,
    },
    correctType: 'AB-',
    inventory: [
      { type: 'A+', count: 2 },
      { type: 'A-', count: 1 },
      { type: 'B-', count: 1 },
      { type: 'O+', count: 2 },
      { type: 'O-', count: 2 },
      { type: 'AB+', count: 1 },
      { type: 'AB-', count: 1 },
    ],
    idealHint: 'Tiene antígenos A y B, pero carece de factor RhD. Necesita 3 unidades sin antígeno RhD.',
    optimalSelection: { 'AB-': 1, 'A-': 1, 'B-': 1 },
    successNote: '¡Dominio total! El paciente AB- no tiene anticuerpos Anti-A ni Anti-B, pero es Rh negativo, por lo que tolera AB-, A-, B- y O-. Priorizaste las bolsas Rh- específicas para reservar O-.',
  },
]
