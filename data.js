export const WHATSAPP_NUMBER = '573226250965';
export const WHATSAPP_DISPLAY = '+57 322 625 0965';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const CONTACT_EMAIL = 'servicios@geoarqcol.lat';

export const navItems = [
  { label: 'Inicio', path: '/' },
  { label: 'Rutas de Campo', path: '/expediciones' },
  { label: 'Métodos', path: '/servicios' },
  { label: 'Cuencas', path: '/destinos' },
  { label: 'Catálogo', path: '/catalogo' },
  { label: 'Bitácora', path: '/blog' },
  { label: 'Aula', path: '/informacion' },
  { label: 'Nosotros', path: '/nosotros' },
];

export const footerLinks = {
  exploracion: [
    { label: 'Rutas pedagógicas de campo', path: '/expediciones' },
    { label: 'Atlas de cuencas', path: '/destinos' },
    { label: 'Catálogo didáctico', path: '/catalogo' },
    { label: 'Bitácora científica', path: '/blog' },
  ],
  servicios: [
    { label: 'Métodos no invasivos (GPR/ERT)', path: '/servicios' },
    { label: 'Disciplinas de estudio', path: '/experiencias' },
    { label: 'Colegios, universidades y museos', path: '/instituciones' },
    { label: 'Contacto académico', path: '/contacto' },
  ],
  ciencia: [
    { label: 'Aula y guías de estudio', path: '/informacion' },
    { label: 'Protocolos de datación', path: '/ciencia/protocolos-datacion-estratigrafica' },
    { label: 'Sobre el equipo', path: '/nosotros' },
    { label: 'Privacidad y custodia', path: '/privacidad' },
  ],
};

export const disciplines = [
  { label: 'Estratigrafía Cuaternaria', icon: 'layers', path: '/informacion' },
  { label: 'Geofísica No Invasiva', icon: 'radar', path: '/servicios' },
  { label: 'Petrología Lítica', icon: 'microscope', path: '/catalogo' },
  { label: 'Atlas de Cuencas', icon: 'mountain', path: '/destinos' },
  { label: 'Rutas Pedagógicas', icon: 'compass', path: '/expediciones' },
  { label: 'Ética & Patrimonio ICANH', icon: 'shield', path: '/instituciones' },
];

export const stratigraphicHorizons = [
  {
    code: 'U-01',
    era: 'Holoceno Tardío (0 – 4.2 ka AP)',
    unit: 'Paleosuelos Antrópicos y Camellones',
    lithology: 'Limos orgánicos, arcillas aluviales, carbón vegetal y horizontes A enterrados (Terra Preta / suelos hidráulicos).',
    basins: 'Depresión Momposina, Bajo Sinú, Sabana de Bogotá, Amazonía',
    geoarqRelevance: 'Preservación de ingeniería hidráulica prehispánica, pisos de ocupación y registro palinológico de domesticación.',
    method: 'Susceptibilidad magnética, GPR 400 MHz, micromorfología y datación AMS ¹⁴C.',
    swatch: '#7c5338',
  },
  {
    code: 'U-02',
    era: 'Pleistoceno Tardío – Holoceno Temprano (4.2 – 13.5 ka AP)',
    unit: 'Terrazas Aluviales y Abrigos de Sabana',
    lithology: 'Arenas finas coluvio-aluviales, cenizas volcánicas alteradas (Andosoles) y secuencias lacustres de la Formación Sabana.',
    basins: 'Altiplano Cundiboyacense (El Abra, Tequendama, Tibitó) y Valle del Magdalena',
    geoarqRelevance: 'Contextos más antiguos de poblamiento humano en Colombia asociados a megafauna tardía y puntas líticas.',
    method: 'Columnas estratigráficas 1:10, luminiscencia ópticamente estimulada (OSL) y tefrocronología.',
    swatch: '#a66b38',
  },
  {
    code: 'U-03',
    era: 'Mioceno – Plioceno (2.5 – 16 Ma)',
    unit: 'Grupo Honda y Vulcanitas del Macizo',
    lithology: 'Areniscas arcósicas, conglomerados polimícticos, lodolitas rojas y tobas andesíticas-basálticas del Macizo Colombiano.',
    basins: 'Valle Superior del Magdalena (La Tatacoa) y Alto Magdalena (San Agustín)',
    geoarqRelevance: 'Fuente primaria de materias primas líticas (andesitas, basaltos y tobas) para estatuaria monumental y herramientas.',
    method: 'Petrografía de secciones delgadas, fluorescencia de rayos X portátil (FRX) y mapeo geomorfológico.',
    swatch: '#b85c38',
  },
  {
    code: 'U-04',
    era: 'Cretácico (66 – 130 Ma)',
    unit: 'Grupos Guadalupe, Villeta y Fm. Paja / Rosablanca',
    lithology: 'Cherts estratificados (liditas), calizas biomicríticas, lutitas negras y areniscas cuarzosas de plataforma marina.',
    basins: 'Cordillera Oriental, Cañón del Chicamocha y Cuenca del Valle Medio',
    geoarqRelevance: 'Afloramientos de chert de alta calidad para talla lítica prehispánica y abrigos cársticos en calizas.',
    method: 'Cartografía estructural SGC 1:25.000, análisis de trazas de uso y proveniencia geoquímica.',
    swatch: '#5e6b73',
  },
  {
    code: 'U-05',
    era: 'Precámbrico – Paleozoico (450 – 1,800 Ma)',
    unit: 'Complejo Mitú y Grupo Chiribiquete',
    lithology: 'Areniscas cuarcíticas subhorizontales, migmatitas y granitos del Escudo Guayanés con costras de óxidos de hierro.',
    basins: 'Guaviare (La Lindosa), Chiribiquete y Vaupés (Jirijirimo)',
    geoarqRelevance: 'Sustrato rocoso de los mayores complejos de arte rupestre (pictogramas en hematita y petroglifos en raudales).',
    method: 'Espectroscopía Raman no destructiva, fotogrametría submilimétrica y análisis de pátinas minerales.',
    swatch: '#8b3a2b',
  },
];

export const expeditionCategories = [
  'Todas',
  '2–3 días · Acceso regional',
  '4–6 días · Cuenca remota',
];

export const wikilocProfile = {
  name: 'DIEGO DÍAZ GEOARQUEOLOGIA',
  url: 'https://es.wikiloc.com/wikiloc/user.do?id=199072',
  totalRoutes: 1255,
};

export const wikilocRoutes = [
  {
    title: 'Bellavista - Orocué Toninas Caicas Gaviotas',
    url: 'https://es.wikiloc.com/rutas-senderismo/bellavista-orocue-toninas-caicas-gaviotas-301638291',
    activity: 'Senderismo',
    distance: '28,80 km',
    elevationGain: '+41 m',
    difficulty: 'Moderado',
  },
  {
    title: 'Movilidad Reducida Caño Piedras',
    url: 'https://es.wikiloc.com/rutas-senderismo/movilidad-reducida-cano-piedras-301587225',
    activity: 'Senderismo',
    distance: '1,18 km',
    elevationGain: '+0 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Movilidad reducida Caño Cristales',
    url: 'https://es.wikiloc.com/rutas-senderismo/movilidad-reducida-cano-cristales-301586320',
    activity: 'Senderismo',
    distance: '1,55 km',
    elevationGain: '+0 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Abra 22 Total',
    url: 'https://es.wikiloc.com/rutas-senderismo/abra-22-total-301412827',
    activity: 'Senderismo',
    distance: '2,66 km',
    elevationGain: '+20 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Abra 1 Pictogramas',
    url: 'https://es.wikiloc.com/rutas-senderismo/abra-1-pictogramas-301409784',
    activity: 'Senderismo',
    distance: '0,95 km',
    elevationGain: '+2 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Abra 2 Sola',
    url: 'https://es.wikiloc.com/rutas-senderismo/abra-2-sola-301408097',
    activity: 'Senderismo',
    distance: '1,31 km',
    elevationGain: '+54 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Abra alto Rupestre',
    url: 'https://es.wikiloc.com/rutas-marcha-nordica/abra-alto-rupestre-301407721',
    activity: 'Marcha Nórdica',
    distance: '1,36 km',
    elevationGain: '+0 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Farfaca Sueltos Rupestres',
    url: 'https://es.wikiloc.com/rutas-senderismo/farfaca-sueltos-300264626',
    activity: 'Senderismo',
    distance: '5,71 km',
    elevationGain: '+173 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Farfaca Rupestre Oeste',
    url: 'https://es.wikiloc.com/rutas-senderismo/farfaca-rupestre-oeste-300261137',
    activity: 'Senderismo',
    distance: '1,82 km',
    elevationGain: '+68 m',
    difficulty: 'Fácil',
  },
  {
    title: 'Farfaca Rupestre Central',
    url: 'https://es.wikiloc.com/rutas-senderismo/farfaca-rupestre-central-300257432',
    activity: 'Senderismo',
    distance: '2,52 km',
    elevationGain: '+55 m',
    difficulty: 'Fácil',
  },
];

export const expeditions = [
  {
    slug: 'lindosa-escudo-guayanes',
    title: 'Serranía de La Lindosa: Areniscas del Escudo y Pigmentos Férricos',
    category: '4–6 días · Cuenca remota',
    region: 'San José del Guaviare · Borde del Escudo Guayanés',
    duration: '4 días / 3 noches',
    difficulty: 'Moderada-Exigente · Caminatas en afloramientos',
    groupSize: 'Máx. 8 participantes',
    stratigraphicUnit: 'Grupo Chiribiquete / Fm. Araracuara (Paleozoico) + Paleosuelos Holocenos',
    image: '/assets/guaviare-lindosa.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Serranía de La Lindosa',
    explorerSummary:
      'Recorrido guiado por geólogos y baquianos locales por los abrigos rocosos de Cerro Azul y Nuevo Tolima, leyendo cómo las antiguas mesas de arenisca preservaron miles de pictogramas.',
    scientificSummary:
      'Caracterización geoarqueológica de escarpes en areniscas cuarzosas subhorizontales, procesos de cementación silícea, estabilidad de paneles rupestres frente a exudación hídrica y composición mineral de ocres férricos (hematita/goethita).',
    highlights: [
      'Lectura de estratificación cruzada y diaclasas en areniscas paleozoicas.',
      'Análisis macroscópico no invasivo de costras minerales y pátinas protectoras.',
      'Correlación entre terrazas del río Guaviare y pisos de ocupación temprana (~12.6 ka AP).',
    ],
    includes: [
      'Dirección técnica de geólogo de campo senior y guianza comunitaria certificada.',
      'Transporte 4x4 desde San José del Guaviare y logística de hidratación.',
      'Libreta de campo estratigráfica, lupa 10x de préstamo y carta geológica simplificada.',
      'Seguro de asistencia en expedición y permisos locales de ingreso.',
    ],
    transparencyNote:
      'Operación estrictamente no invasiva: prohibido el contacto físico con paneles rupestres, toma de muestras sin autorización ICANH o uso de flash directo en microambientes sensibles.',
    communityImpact:
      'El 35% de la tarifa de campo ingresa directamente a las asociaciones de intérpretes locales y juntas veredales de La Lindosa.',
  },
  {
    slug: 'altiplano-el-abra-tequendama',
    title: 'Altiplano Cundiboyacense: Abrigos de El Abra y Terrazas Lacustres',
    category: '2–3 días · Acceso regional',
    region: 'Zipaquirá – Soacha · Cordillera Oriental',
    duration: '2 días / 1 noche',
    difficulty: 'Baja-Moderada · Senderos andinos',
    groupSize: 'Máx. 12 participantes',
    stratigraphicUnit: 'Fm. Arenisca Dura (Cretácico) y Fm. Sabana / Chía (Cuaternario)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Rocas_de_Suesca.JPG/1280px-Rocas_de_Suesca.JPG',
    imageCredit: 'Ref: Petruss · Wikimedia Commons (CC BY-SA 3.0)',
    explorerSummary:
      'Viaje al origen del poblamiento andino: caminamos frente a los farallones donde el antiguo lago de la Sabana de Bogotá se drenó y dejó refugios naturales para los primeros cazadores-recolectores.',
    scientificSummary:
      'Revisión in situ de las secuencias tipo del Pleistoceno Tardío–Holoceno en la Sabana de Bogotá: paleosuelos ándicos, horizontes de tefra volcánica, paleoniveles lacustres y su relación con industrias abrienses y tequendamienses.',
    highlights: [
      'Interpretación de paleocostas del antiguo Lago de Humboldt (Sabana de Bogotá).',
      'Diferenciación de facies coluviales, lacustres y cenizas volcánicas de la Cordillera Central.',
      'Taller práctico de lectura de columnas estratigráficas y muestreo virtual.',
    ],
    includes: [
      'Acompañamiento de geólogo estratígrafo y arqueólogo de patrimonio.',
      'Transporte terrestre desde Bogotá y alimentación de campo.',
      'Dossier cartográfico basado en planchas SGC 209 y 227.',
      'Certificado de participación en seminario de campo (16 horas).',
    ],
    transparencyNote:
      'Los abrigos de El Abra y Tequendama son Áreas Arqueológicas Protegidas; el recorrido se realiza por senderos perimetrales autorizados sin excavación.',
    communityImpact:
      'Apoyo a procesos de educación patrimonial con vigías locales de Zipaquirá y Soacha.',
  },
  {
    slug: 'tatacoa-valle-magdalena',
    title: 'Desierto de La Tatacoa: Estratigrafía Fluvial del Grupo Honda',
    category: '2–3 días · Acceso regional',
    region: 'Villavieja, Huila · Cuenca del Valle Superior del Magdalena',
    duration: '3 días / 2 noches',
    difficulty: 'Moderada · Alta exposición solar',
    groupSize: 'Máx. 10 participantes',
    stratigraphicUnit: 'Grupo Honda (Mioceno Medio) y Terrazas Aluviales Cuaternarias',
    image: '/assets/desierto-tatacoa.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Desierto de La Tatacoa',
    explorerSummary:
      'Lectura a cielo abierto de cárcavas rojas y grises para entender cómo evolucionaron los ríos antiguos, qué rocas quedaron expuestas y cómo la erosión revela la historia de la cuenca.',
    scientificSummary:
      'Análisis de facies fluviales meandriformes y anastomosadas del Grupo Honda (Formaciones La Victoria y Villavieja), identificación de paleosuelos calcimorfos, niveles de conglomerados polimícticos y control neotectónico en terrazas cuaternarias.',
    highlights: [
      'Levantamiento de sección estratigráfica en campo (sector Cuzco – Los Hoyos).',
      'Identificación de clastos volcánicos y metamórficos como trazadores de exhumación andina.',
      'Observación de procesos geomorfológicos activos (piping, cárcavas y abanicos).',
    ],
    includes: [
      'Geólogo senior especialista en cuencas sedimentarias del Magdalena.',
      'Alojamiento rural en Villavieja, traslados internos 4x4 y alimentación.',
      'Kit de seguridad térmica, GPS de campo compartido y material técnico.',
    ],
    transparencyNote:
      'Área de protección paleontológica y patrimonial: toda pieza fósil o lítica observada se georreferencia y permanece in situ bajo protocolo del Museo Paleontológico de Villavieja.',
    communityImpact:
      'Contratación exclusiva de operadores locales de Villavieja y aporte al fondo de conservación comunitaria.',
  },
  {
    slug: 'san-agustin-petrologia-litica',
    title: 'Alto Magdalena y San Agustín: Tobas Volcánicas y Estatuaria Lítica',
    category: '2–3 días · Acceso regional',
    region: 'San Agustín – Isnos, Huila · Macizo Colombiano',
    duration: '3 días / 2 noches',
    difficulty: 'Baja-Moderada',
    groupSize: 'Máx. 10 participantes',
    stratigraphicUnit: 'Ignimbritas, tobas andesíticas y flujos lávicos Plio-Cuaternarios',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Parque_Arqueol%C3%B3gico_de_San_Agust%C3%ADn-Mesita_A_12.jpg/1280px-Parque_Arqueol%C3%B3gico_de_San_Agust%C3%ADn-Mesita_A_12.jpg',
    imageCredit: 'Ref: Bernard Gagnon · Wikimedia Commons (CC BY-SA 4.0)',
    explorerSummary:
      'Descubre la geología detrás de las esculturas monumentales: por qué los antiguos escultores eligieron ciertas rocas volcánicas, cómo las tallaron y qué amenazas climáticas enfrentan hoy.',
    scientificSummary:
      'Estudio petrológico de materias primas ígneas (andesitas porfiríticas, basaltos vesiculares y tobas soldadas) utilizadas en la estatuaria agustiniana, análisis de meteorización química y fracturamiento en taludes del Alto Magdalena.',
    highlights: [
      'Comparación macroscópica de textura, dureza Mohs y porosidad en afloramientos fuente.',
      'Lectura del cañón del río Magdalena y control estructural de las mesetas funerarias.',
      'Evaluación de biodeterioro y drenaje superficial en monumentos expuestos.',
    ],
    includes: [
      'Geólogo petrólogo + guía especializado acreditado por el parque arqueológico.',
      'Entradas oficiales a los parques arqueológicos y transporte local.',
      'Manual ilustrado de petrología aplicada a la escultura prehispánica.',
    ],
    transparencyNote:
      'Visita regulada dentro de parques arqueológicos nacionales bajo normativa ICANH.',
    communityImpact:
      'Articulación con artesanos talladores locales para comprender técnicas tradicionales sin intervención de bienes patrimoniales.',
  },
  {
    slug: 'chicamocha-terrazas-guane',
    title: 'Cañón del Chicamocha: Fallas Inversas, Calizas y Caminos Guane',
    category: '2–3 días · Acceso regional',
    region: 'Mesa de Los Santos – Barichara, Santander',
    duration: '3 días / 2 noches',
    difficulty: 'Moderada-Exigente · Desnivel vertical',
    groupSize: 'Máx. 10 participantes',
    stratigraphicUnit: 'Fm. Jordán, Fm. Los Santos, Fm. Rosablanca y Fm. Paja',
    image: '/assets/chicamocha-canon.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Cañón del Chicamocha',
    explorerSummary:
      'Descenso por más de 150 millones de años de historia geológica siguiendo las rutas empedradas que conectaron los asentamientos guane entre mesetas y terrazas del cañón.',
    scientificSummary:
      'Perfil tectono-estratigráfico completo a través del Cañón del Chicamocha: discordancia Jurásico-Cretácico, sistemas de fallas de Bucaramanga–Santa Marta, depósitos de remoción en masa antiguos y selección lítica de lajas de arenisca.',
    highlights: [
      'Perfil geológico continuo desde capas rojas jurásicas hasta calizas cretácicas.',
      'Geoarqueología de caminos reales y sistemas de contención en laderas de alta pendiente.',
      'Análisis de estabilidad de taludes y amenazas por flujo de detritos.',
    ],
    includes: [
      'Dirección de geólogo estructural y logística de montaña.',
      'Hospedaje en Barichara, alimentación y transporte de apoyo.',
      'Perfil topográfico-geológico impreso a escala del cañón.',
    ],
    transparencyNote:
      'Caminatas con desnivel superior a 700 m; requiere condición física básica y calzado de agarre técnico.',
    communityImpact:
      'Red de posadas rurales y guías locales de Barichara y Jordán.',
  },
  {
    slug: 'vaupes-jirijirimo-cuarcitas',
    title: 'Raudales del Vaupés: Cuarcitas Precámbricas y Petroglifos Fluviales',
    category: '4–6 días · Cuenca remota',
    region: 'Río Apaporis / Vaupés · Escudo Guayanés',
    duration: '5 días / 4 noches',
    difficulty: 'Exigente · Logística fluvial amazónica',
    groupSize: 'Máx. 6 participantes',
    stratigraphicUnit: 'Basamento Precámbrico / Cuarcitas Paleoproterozoicas',
    image: '/assets/vaupes-jirijirimo.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Raudal del Jirijirimo',
    explorerSummary:
      'Expedición fluvial en territorio indígena hacia saltos de roca milenaria donde las aguas negras del río esculpen cuarcitas y revelan petroglifos visibles solo en estiaje.',
    scientificSummary:
      'Geoarqueología fluvial en ríos de aguas negras: control litológico de raudales sobre cuarcitas fracturadas, hidrodinámica estacional y preservación diferencial de grabados rupestres en zonas intermareales fluviales.',
    highlights: [
      'Dinámica de erosión fluvial y marmitas de gigante sobre rocas del Escudo.',
      'Documentación fotogramétrica de petroglifos con autorización de autoridades indígenas.',
      'Estudio de suelos podzólicos y arenas blancas amazónicas.',
    ],
    includes: [
      'Permisos y consulta previa con autoridades tradicionales del territorio.',
      'Logística fluvial en embarcación motorizada, geólogo y guías locales.',
      'Equipos de comunicación satelital de respaldo y botiquín de selva.',
    ],
    transparencyNote:
      'Sujeto a calendario hidrológico (ventana de aguas bajas) y autorización expresa del resguardo indígena.',
    communityImpact:
      'Modelo de gobernanza comunitaria integral: la comunidad define rutas, tiempos y custodia de los registros.',
  },
];

export const experiences = [
  {
    slug: 'prospeccion-geofisica-gpr-ert',
    title: 'Prospección Geofísica No Invasiva (GPR y ERT)',
    filter: 'Geofísica',
    subtitle: 'Radiografía del subsuelo antes de abrir una sola cuadrícula',
    summary:
      'Integración de Georradar (antenas 250–400 MHz) y Tomografía de Resistividad Eléctrica (ERT) para detectar pisos enterrados, estructuras líticas, paleocanales y tumbas sin alterar el contexto.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Ground_Penetrating_Radar_in_use.jpg/1280px-Ground_Penetrating_Radar_in_use.jpg',
    imageCredit: 'Ref: The Charles Machine Works · Wikimedia Commons (CC BY-SA 2.0)',
    deliverables: [
      'Perfiles radargramétricos geo-referenciados (RTK) con modelo de velocidades.',
      'Secciones 2D/3D de resistividad aparente e invertida.',
      'Mapa de anomalías prioritarias para validación arqueológica dirigida.',
    ],
    spec: 'Profundidad efectiva: 0.3 – 8.0 m · Resolución centimétrica',
  },
  {
    slug: 'estratigrafia-analisis-facies',
    title: 'Levantamiento Estratigráfico y Sedimentología',
    filter: 'Estratigrafía',
    subtitle: 'Lectura cronológica y ambiental de perfiles arqueológicos',
    summary:
      'Descripción estándar bajo norma internacional de horizontes de suelo, facies deposicionales, discordancias y procesos post-deposicionales (bioturbación, coluviación, licuefacción).',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Archaeological_stratigraphy_at_Goosehill_Camp.jpg/1280px-Archaeological_stratigraphy_at_Goosehill_Camp.jpg',
    imageCredit: 'Ref: Ethan Doyle White · Wikimedia Commons (CC BY-SA 3.0)',
    deliverables: [
      'Columnas estratigráficas digitales a escala 1:10 / 1:20.',
      'Análisis granulométrico, color Munsell, pH y materia orgánica.',
      'Modelo de evolución geomorfológica del sitio.',
    ],
    spec: 'Estándar SGC / USDA / Harris Matrix integrado',
  },
  {
    slug: 'petrologia-proveniencia-litica',
    title: 'Petrología Lítica y Proveniencia de Materias Primas',
    filter: 'Petrología',
    subtitle: 'Trazabilidad geológica de artefactos, cerámicas y pigmentos',
    summary:
      'Determinación mineralógica de artefactos líticos, desgrasantes cerámicos y pigmentos minerales para reconstruir redes de intercambio prehispánico entre cuencas.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Rock_thin_section_andesite.jpg/1280px-Rock_thin_section_andesite.jpg',
    imageCredit: 'Ref: Cheryl Cameron · USGS / Wikimedia Commons (Dominio público)',
    deliverables: [
      'Descripción petrográfica en sección delgada (luz polarizada).',
      'Caracterización geoquímica elemental no destructiva (FRX portátil).',
      'Cartografía de fuentes de aprovisionamiento en la cuenca.',
    ],
    spec: 'Microscopía petrográfica + FRX in situ',
  },
  {
    slug: 'arqueologia-preventiva-pap-icanh',
    title: 'Integración Geológica para PAP (ICANH / ANLA)',
    filter: 'Normativa',
    subtitle: 'Reducción de incertidumbre geotécnica y patrimonial en proyectos',
    summary:
      'Acompañamiento técnico para proyectos lineales, energéticos y de infraestructura: zonificación de potencial geoarqueológico y manejo de hallazgos fortuitos.',
    image: '/assets/desierto-cresta-expedicionarios.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Prospección regional',
    deliverables: [
      'Modelos predictivos de potencial arqueológico basados en geomorfología.',
      'Anexos técnicos de geología del Cuaternario para informes ICANH.',
      'Capacitación en campo para cuadrillas de obra y monitoreo.',
    ],
    spec: 'Alineado con Decreto 138 de 2019 y guías ICANH',
  },
];

export const experienceFilters = ['Todas', 'Geofísica', 'Estratigrafía', 'Petrología', 'Normativa'];

export const institutionCards = [
  {
    title: 'Universidades y Semilleros de Investigación',
    description:
      'Talleres de lectura estratigráfica, salidas de campo conjuntas en geología del Cuaternario y formación práctica en métodos no invasivos.',
    badge: 'Educación Superior',
  },
  {
    title: 'Colegios, Docentes y Clubes de Ciencias',
    description:
      'Guías didácticas adaptadas sobre historia de la Tierra en Colombia, talleres de reconocimiento de rocas y cultura del cuidado patrimonial.',
    badge: 'Educación Escolar',
  },
  {
    title: 'Vigías del Patrimonio, Museos y Territorios',
    description:
      'Fortalecimiento de capacidades locales para documentar abrigos rocosos, prevenir el deterioro y construir rutas educativas comunitarias.',
    badge: 'Apropiación Social',
  },
];

export const glossaryTerms = [
  {
    term: 'Estrato y Facies',
    tag: 'Estratigrafía',
    definition:
      'Un estrato es una capa de sedimento o roca depositada bajo condiciones ambientales similares; las facies describen sus características físicas (grano, color, estructura) que revelan si hubo un río, un lago o ocupación humana.',
  },
  {
    term: 'Paleosuelo',
    tag: 'Pedología',
    definition:
      'Suelo antiguo que quedó sepultado por cenizas volcánicas, deslizamientos o sedimentos fluviales. Conserva polen, carbón vegetal y huellas de actividad humana pasada.',
  },
  {
    term: 'Chert (Lidita)',
    tag: 'Petrología Lítica',
    definition:
      'Roca sedimentaria silícea muy dura y de fractura concoidea. Fue una de las materias primas favoritas de los grupos prehispánicos en la Cordillera Oriental para fabricar raspadores y puntas.',
  },
  {
    term: 'Georradar (GPR)',
    tag: 'Geofísica',
    definition:
      'Técnica no destructiva que envía pulsos electromagnéticos al subsuelo para detectar cambios de densidad, muros enterrados o paleocanales sin necesidad de excavar.',
  },
  {
    term: 'Datación OSL',
    tag: 'Geocronología',
    definition:
      'Luminiscencia Ópticamente Estimulada: permite calcular cuánto tiempo hace que granos de cuarzo o feldespato estuvieron expuestos por última vez a la luz solar antes de quedar enterrados.',
  },
  {
    term: 'Tafonomía',
    tag: 'Geoarqueología',
    definition:
      'Estudio de todos los procesos geológicos, biológicos y químicos que alteran un registro arqueológico o fósil desde que es depositado hasta que se descubre.',
  },
];

export const educationalQuiz = [
  {
    id: 'q1',
    question:
      'Si encuentras un horizonte oscuro enterrado a 1.8 m bajo capas de arena fluvial limpia, ¿qué deberías sospechar antes de considerarlo "estéril"?',
    options: [
      'Que puede ser un paleosuelo holoceno con potencial de ocupación humana sepultada.',
      'Que es roca madre precámbrica sin interés arqueológico.',
      'Que las capas superiores siempre son más antiguas que las inferiores.',
    ],
    correctIndex: 0,
    explanation:
      'En valles aluviales y piedemontes andinos, eventos de inundación o coluviación sepultan antiguos suelos (paleosuelos) donde pueden conservarse contextos arqueológicos intactos.',
  },
  {
    id: 'q2',
    question:
      '¿Qué técnica geofísica permite explorar el subsuelo arqueológico sin abrir excavaciones cuando el suelo es arenoso y poco conductivo?',
    options: [
      'Perforación rotatoria con lodos',
      'Georradar (GPR) de alta frecuencia',
      'Dinamita de refracción sísmica',
    ],
    correctIndex: 1,
    explanation:
      'El GPR es ideal en suelos secos o arenosos para mapear estructuras enterradas, pisos y paleocanales de forma 100% no invasiva.',
  },
  {
    id: 'q3',
    question:
      '¿Por qué se conservaron durante miles de años los pictogramas rojos de la Serranía de La Lindosa?',
    options: [
      'Porque se pintaron con resinas sintéticas modernas.',
      'Por la combinación de pigmentos de hematita (óxido de hierro) y microcapas naturales de sílice amorfa.',
      'Porque la región nunca recibe lluvias.',
    ],
    correctIndex: 1,
    explanation:
      'El agua meteórica con sílice disuelta precipitó pátinas microscópicas sobre las areniscas del Grupo Chiribiquete, sellando naturalmente los pigmentos férricos.',
  },
  {
    id: 'q4',
    question:
      '¿Qué método de datación mide el último momento en que granos de cuarzo estuvieron expuestos a la luz solar?',
    options: [
      'Luminiscencia Ópticamente Estimulada (OSL)',
      'Escala de dureza de Mohs',
      'Colorimetría Munsell',
    ],
    correctIndex: 0,
    explanation:
      'La datación OSL es fundamental en geoarqueología cuando no hay carbón vegetal disponible para radiocarbono (¹⁴C).',
  },
];

export const destinations = [
  {
    slug: 'cuenca-valle-magdalena',
    name: 'Valle Superior y Medio del Magdalena',
    region: 'Huila · Tolima · Cundinamarca · Santander',
    summary:
      'Graben interandino con registro excepcional de terrazas fluviales cuaternarias, abanicos aluviales y afloramientos neógenos del Grupo Honda.',
    geology: 'Basamento ígneo-metamórfico cubierto por secuencias cretácicas marinas y molasas continentales cenozoicas.',
    sites: 'La Tatacoa, Pubenza, El Hatico, San Agustín (Alto Magdalena)',
    image: '/assets/desierto-atardecer-montana.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Valle Superior del Magdalena',
  },
  {
    slug: 'cordillera-oriental-altiplano',
    name: 'Cordillera Oriental y Altiplano Cundiboyacense',
    region: 'Cundinamarca · Boyacá · Santander',
    summary:
      'Cuenca lacustre pleistocena rodeada de escarpes de areniscas cretácicas (Grupo Guadalupe) que albergan los abrigos rocosos más emblemáticos del país.',
    geology: 'Cinturón plegado y cabalgado con secuencias cretácico-paleógenas y rellenos lacustres cuaternarios.',
    sites: 'El Abra, Tequendama, Tibitó, Cañón del Chicamocha',
    image: '/assets/expedicion-el-hatico.webp',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Cordillera Oriental',
  },
  {
    slug: 'escudo-guayanes-amazonia',
    name: 'Escudo Guayanés y Borde Amazónico',
    region: 'Guaviare · Caquetá · Vaupés',
    summary:
      'Tepuyes y mesetas residuales de areniscas paleozoicas sobre basamento precámbrico, con los mayores conjuntos de arte rupestre de Suramérica.',
    geology: 'Cratón Amazónico / Escudo de Guyana con cuarcitas, migmatitas y cobertera sedimentaria subhorizontal.',
    sites: 'Serranía de La Lindosa, Chiribiquete (zona de amortiguamiento), Raudales del Jirijirimo',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Parque_Nacional_Natural_Serran%C3%ADa_de_Chiribiquete.jpg/1280px-Parque_Nacional_Natural_Serran%C3%ADa_de_Chiribiquete.jpg',
    imageCredit: 'Ref: Ministerio de Ambiente de Colombia · Wikimedia Commons (CC BY-SA 4.0)',
  },
  {
    slug: 'macizo-colombiano',
    name: 'Macizo Colombiano y Estrella Fluvial',
    region: 'Huila · Cauca',
    summary:
      'Complejo volcánico e intrusivo donde nacen los ríos Magdalena y Cauca; fuente de tobas, andesitas y basaltos trabajados por la cultura agustiniana.',
    geology: 'Arco magmático cenozoico con ignimbritas, flujos piroclásticos y valles encajonados.',
    sites: 'San Agustín, Isnos, Lavapatas, Alto de los Ídolos',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Macizo_Colombiano.jpg/1280px-Macizo_Colombiano.jpg',
    imageCredit: 'Ref: inyucho · Wikimedia Commons (CC BY 2.0)',
  },
];

export const fossilsCatalog = [
  {
    id: 'GA-001',
    name: 'Horizonte Abrigo El Abra II (Nivel Basal)',
    scientificName: 'Fm. Sabana / Depósitos Coluvio-Lacustres',
    period: 'Pleistoceno Tardío',
    age: '12.4 – 10.0 ka AP',
    location: 'Altiplano Cundiboyacense',
    type: 'Abrigo rocoso',
    lithology: 'Arenisca de labor (Guadalupe) con relleno limo-arcilloso y ceniza volcánica',
    summary:
      'Secuencia estratigráfica de referencia para el poblamiento temprano de los Andes orientales, con artefactos abrienses en chert local.',
    image: '/assets/desierto-campo-estratos.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Secuencia estratigráfica',
    status: 'Verificado · ICANH / SGC',
  },
  {
    id: 'GA-002',
    name: 'Paneles de Hematita — Cerro Azul (La Lindosa)',
    scientificName: 'Grupo Chiribiquete · Costra Férrica',
    period: 'Pleistoceno – Holoceno',
    age: '12.6 – 2.0 ka AP',
    location: 'Escudo Guayanés',
    type: 'Arte rupestre',
    lithology: 'Arenisca cuarcítica de grano medio con cemento silíceo y óxidos de Fe',
    summary:
      'Murales monumentales ejecutados con mezclas minerales ricas en hematita, estabilizados naturalmente por pátinas de sílice amorfa.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Chiribiquete_view.jpg',
    imageCredit: 'Ref: Carlos Castaño Uribe · Wikimedia Commons (CC BY-SA 3.0)',
    status: 'Verificado · Inventario Regional',
  },
  {
    id: 'GA-003',
    name: 'Terrazas Aluviales del Grupo Honda',
    scientificName: 'Fm. La Victoria / Terrazas T1–T3',
    period: 'Mioceno – Cuaternario',
    age: '13.5 Ma / Terrazas Holocenas',
    location: 'Valle del Magdalena',
    type: 'Estratigrafía fluvial',
    lithology: 'Conglomerados polimícticos, areniscas arcósicas y paleosuelos rojos',
    summary:
      'Contacto discordante entre secuencias fluviales miocenas y terrazas recientes con clastos de chert y cuarzo usados en talla lítica.',
    image: '/assets/desierto-conglomerado.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Conglomerados Grupo Honda',
    status: 'Verificado · SGC Plancha 303',
  },
  {
    id: 'GA-004',
    name: 'Estatuaria en Toba Andesítica — Mesitas',
    scientificName: 'Vulcanitas del Macizo Colombiano',
    period: 'Holoceno Tardío',
    age: '3.0 – 1.1 ka AP',
    location: 'Macizo Colombiano',
    type: 'Petrología lítica',
    lithology: 'Toba andesítica porfirítica y basalto vesicular de grano fino',
    summary:
      'Selección deliberada de rocas volcánicas con equilibrio óptimo entre trabajabilidad en cantera y resistencia a la meteorización tropical.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Parque_Arqueol%C3%B3gico_de_San_Agust%C3%ADn-Mesita_A_12.jpg/1280px-Parque_Arqueol%C3%B3gico_de_San_Agust%C3%ADn-Mesita_A_12.jpg',
    imageCredit: 'Ref: Bernard Gagnon · Wikimedia Commons (CC BY-SA 4.0)',
    status: 'Verificado · Parque Arqueológico',
  },
  {
    id: 'GA-005',
    name: 'Petroglifos de Raudal — Jirijirimo',
    scientificName: 'Cuarcitas del Complejo Mitú',
    period: 'Holoceno',
    age: 'Sin datación directa · Contexto fluvial',
    location: 'Escudo Guayanés',
    type: 'Arte rupestre',
    lithology: 'Cuarcita recristalizada de alta dureza (7 en escala de Mohs)',
    summary:
      'Grabados ejecutados por percusión sobre superficies pulidas por abrasión hidráulica estacional en aguas negras amazónicas.',
    image: '/assets/vaupes-jirijirimo.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Cuarcitas del Vaupés',
    status: 'En documentación comunitaria',
  },
  {
    id: 'GA-006',
    name: 'Perfil Tectono-Estratigráfico Chicamocha',
    scientificName: 'Fm. Los Santos – Fm. Rosablanca',
    period: 'Cretácico',
    age: '135 – 120 Ma (Sustrato)',
    location: 'Cordillera Oriental',
    type: 'Estratigrafía fluvial',
    lithology: 'Areniscas cuarzosas, calizas fosilíferas y lutitas negras',
    summary:
      'Afloramientos aprovechados para la extracción de lajas de construcción en caminos reales y terrazas agrícolas guane.',
    image: '/assets/desierto-canon-caminante.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Perfil estructural',
    status: 'Verificado · SGC',
  },
];

export const blogCategories = [
  'Todas',
  'Geofísica Aplicada',
  'Estratigrafía',
  'Petrología Lítica',
  'Normativa ICANH',
];

export const blogPosts = [
  {
    slug: 'gpr-400mhz-paleocanales-magdalena',
    title: 'Georradar (GPR) de 400 MHz en paleocanales y contextos enterrados del Magdalena',
    category: 'Geofísica Aplicada',
    date: '2026-11-18',
    readTime: '7 min lectura',
    author: 'Dirección Geocientífica · GEOARQCOL',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Ground-penetrating_radar_survey_at_Tav%C5%9Fanl%C4%B1_H%C3%B6y%C3%BCk_%28Fidan_2021%2C_Figure_4%29.jpg/1280px-Ground-penetrating_radar_survey_at_Tav%C5%9Fanl%C4%B1_H%C3%B6y%C3%BCk_%28Fidan_2021%2C_Figure_4%29.jpg',
    imageCredit: 'Ref: Erkan Fidan · Wikimedia Commons (CC BY 4.0)',
    excerpt:
      'Cómo calibrar la constante dieléctrica en suelos aluviales húmedos para distinguir anomalías antrópicas de lentes naturales de grava.',
    content: [
      'En la prospección geoarqueológica de valles interandinos como el Magdalena, la presencia de arcillas expansivas (esmectitas) atenúa rápidamente las ondas electromagnéticas de alta frecuencia. Un geólogo de exploración sabe que antes de interpretar un radargrama es indispensable medir la conductividad eléctrica del suelo y calibrar la velocidad de propagación mediante hipérbolas o barras metálicas enterradas.',
      'El uso combinado de antenas blindadas de 400 MHz (para los primeros 2.5 metros de resolución fina) junto con perfiles de Tomografía de Resistividad Eléctrica (ERT) permite discriminar entre paleocanales rellenos de arenas limpias y acumulaciones antrópicas de rocas, pisos de arcilla cocida o fosas funerarias.',
      'Este flujo de trabajo reduce hasta en un 60% los sondeos exploratorios innecesarios en Programas de Arqueología Preventiva (PAP), protegiendo la integridad del sitio y optimizando el presupuesto de obra.',
    ],
  },
  {
    slug: 'mineralogia-pigmentos-la-lindosa',
    title: 'Mineralogía de pigmentos férricos sobre areniscas del Grupo Chiribiquete',
    category: 'Petrología Lítica',
    date: '2026-10-29',
    readTime: '6 min lectura',
    author: 'Equipo de Petrología y Patrimonio',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Hematite-Rutile-57088.jpg',
    imageCredit: 'Ref: Robert M. Lavinsky · Wikimedia Commons (CC BY-SA 3.0)',
    excerpt:
      'Por qué la hematita anhidra y las costras silíceas naturales explican la extraordinaria conservación de los murales rupestres del Guaviare.',
    content: [
      'Los abrigos de la Serranía de La Lindosa no solo son un tesoro arqueológico; representan un laboratorio natural de geoquímica superficial. Las paredes de arenisca cuarzosa del Grupo Chiribiquete presentan una baja porosidad efectiva en sus planos estratigráficos cementados por sílice.',
      'Al aplicar pigmentos minerales ricos en óxidos e hidróxidos de hierro (hematita α-Fe₂O₃ y goethita α-FeO(OH)), el agua meteórica cargada de sílice disuelta precipitó microcapas de ópalo amorfo sobre el pigmento, sellándolo frente al lavado tropical.',
      'Comprender esta interacción roca-pigmento es clave para definir zonas de amortiguamiento turístico y evitar la condensación de humedad por tránsito masivo.',
    ],
  },
  {
    slug: 'estratigrafia-el-abra-tequendama',
    title: 'Correlación litoestratigráfica de los abrigos de El Abra y Tequendama',
    category: 'Estratigrafía',
    date: '2026-10-12',
    readTime: '8 min lectura',
    author: 'Dirección Geocientífica · GEOARQCOL',
    image: '/assets/desierto-carcavas-nube.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Horizontes lacustres y coluviales',
    excerpt:
      'De las facies lacustres del Pleistoceno Tardío a los andosoles holocenos: lectura geológica del poblamiento temprano en la Sabana de Bogotá.',
    content: [
      'El estudio clásico de los abrigos rocosos de El Abra y Tequendama demostró que la arqueología colombiana necesita una columna estratigráfica regional sólida. Los niveles inferiores descansan sobre sedimentos finos asociados al drenaje progresivo del antiguo lago pleistoceno de la Sabana de Bogotá.',
      'La presencia de delgados horizontes de ceniza volcánica provenientes de la Cordillera Central actúa como nivel guía (isócrona) para correlacionar sitios separados por decenas de kilómetros, complementando las dataciones por radiocarbono y luminiscencia (OSL).',
    ],
  },
  {
    slug: 'criterios-geologicos-pap-icanh',
    title: 'Cinco errores geológicos frecuentes en Planes de Arqueología Preventiva (PAP)',
    category: 'Normativa ICANH',
    date: '2026-09-25',
    readTime: '5 min lectura',
    author: 'Consultoría Geoarqueológica',
    image: '/assets/desierto-cresta-expedicionarios.jpg',
    imageCredit: 'Ref: Archivo de campo GEOARQCOL · Diagnóstico en campo',
    excerpt:
      'Por qué confundir depósitos coluviales recientes con horizontes estériles altera la zonificación de potencial arqueológico en obras de infraestructura.',
    content: [
      'En proyectos lineales (ductos, líneas de transmisión y vías), es habitual dar por "estéril" un perfil tras excavar 60 cm de suelo superficial. Sin embargo, en piedemontes andinos y valles aluviales, eventos de coluviación o inundación holocena pueden haber sepultado paleosuelos fértiles con ocupación humana a 1.5 o 3 metros de profundidad.',
      'Incorporar un geólogo del Cuaternario desde la fase de diagnóstico permite identificar terrazas enterradas, abanicos aluviales activos y paleosuelos oscuros, evitando hallazgos fortuitos durante la etapa constructiva.',
    ],
  },
];

export const blogPipelineQueue = [
  {
    id: 'BP-05',
    title: 'Tefrocronología y cenizas volcánicas en suelos arqueológicos del Eje Cafetero',
    status: 'En revisión petrográfica',
  },
  {
    id: 'BP-06',
    title: 'Hidrodinámica y conservación de camellones hidráulicos en el Bajo Sinú',
    status: 'En validación cartográfica',
  },
];

export const scienceResources = [
  {
    slug: 'protocolos-datacion-estratigrafica',
    title: 'Protocolos de Datación Estratigráfica (¹⁴C AMS, OSL y Tefrocronología)',
    category: 'Geocronología',
    summary:
      'Criterios de selección de muestras, control de contaminación por raíces o carbonatos y calibración IntCal20/SHCal20.',
    details: [
      'Radiocarbono AMS (¹⁴C): aplicable hasta ~50 ka AP en carbón vegetal, semillas o colágeno óseo con estricto control de contexto cerrado.',
      'Luminiscencia Ópticamente Estimulada (OSL): mide el último evento de exposición solar de granos de cuarzo/feldespato; ideal para terrazas y dunas sin materia orgánica.',
      'Tefrocronología: correlación de horizontes de ceniza volcánica mediante química de vidrio volcánico por microsonda electrónica.',
    ],
  },
  {
    slug: 'estandares-sgc-icanh',
    title: 'Armonización Cartográfica SGC y Normativa ICANH',
    category: 'Normativa y Cartografía',
    summary:
      'Integración de planchas geológicas 1:100.000 / 1:25.000 del Servicio Geológico Colombiano con polígonos de manejo arqueológico.',
    details: [
      'Sistema de referencia oficial MAGNA-SIRGAS / Origen Nacional (CTM12) para toda la cartografía de campo.',
      'Clasificación de unidades geomorfológicas bajo metodología SGC aplicada a zonificación de potencial arqueológico.',
      'Trazabilidad documental y cero extracción no autorizada en cumplimiento del Decreto 138 de 2019.',
    ],
  },
  {
    slug: 'guia-geofisica-no-invasiva',
    title: 'Guía de Prospección Geofísica No Invasiva (GPR, ERT, Magnetometría)',
    category: 'Geofísica',
    summary:
      'Matriz de selección de métodos geofísicos según litología, humedad del suelo y profundidad objetivo.',
    details: [
      'GPR (Georradar): óptimo en arenas secas, gravas y suelos poco conductivos; limitado en arcillas salinas o saturadas.',
      'ERT (Tomografía Eléctrica): excelente contraste entre rellenos antrópicos, cavidades y roca sana incluso en suelos arcillosos.',
      'Magnetometría de gradiente: alta velocidad de cobertura para detectar hornos, fogones y anomalías térmicas.',
    ],
  },
];

export const teamMembers = [
  {
    index: '01',
    initials: 'DD',
    name: 'Diego Díaz',
    role: 'Geólogo TP 2040 CPG · Líder de Campo, Geoquímica y Estratigrafía',
    bio: 'Geólogo (TP 2040 CPG), Catedrático de la Universidad Industrial de Santander en Geoquímica, Estratigrafía y Geología de Campo, Vigía del Patrimonio Geoarqueológico del Cañón del Chicamocha, Guía REPSE del PNN Serranía del Chiribiquete y buzo certificado PADI.',
    facts: [
      'Geólogo TP 2040 CPG y Tecnólogo en Guianza Turística (SENA 2141597).',
      'Catedrático UIS en Geoquímica, Estratigrafía y Geología de Campo.',
      'Territorios: Amazonía (Chiribiquete, Jirijirimo, Yuruparí), Orinoquía y Cordillera Oriental.',
    ],
    image: '/assets/team-diego.jpg',
  },
  {
    index: '02',
    initials: 'RS',
    name: 'Ricardo Soto Ramírez',
    role: 'Salud Ocupacional · Seguridad en Campo y Vigía del Patrimonio',
    bio: 'Auxiliar de enfermería (Instituto Internacional de Colombia), Vigía del Patrimonio Geoarqueológico del Cañón del Chicamocha y Coordinador de Salud Ocupacional con más de 4 años en proyectos de gasimetrías en Casanare, Meta y Córdoba.',
    facts: [
      'Coordinación HSE y salud ocupacional en campo (Casanare, Meta y Córdoba).',
      'Vigía del Patrimonio Geoarqueológico del Cañón del Chicamocha.',
      'Formación en Salud Ocupacional (SENA) y atención prehospitalaria.',
    ],
    image: '/assets/team-ricardo.jpg',
  },
  {
    index: '03',
    initials: 'JA',
    name: 'Jorge Alberto Aristizábal Moreno',
    role: 'Tecnología · IA Aplicada · Diseño Web y Divulgación Científica',
    bio: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información (SENA), especialista en desarrollo de software, QA e inteligencia artificial aplicada a la investigación, cartografía digital y divulgación del patrimonio natural y cultural.',
    facts: [
      'Diplomado en Gestión Integral para la Conservación (90 h, UTP) y Turismo Regenerativo (58 h).',
      'Miembro de Corpomontaña y de Nómada Colombia Sin Fronteras.',
      'Arquitectura web, automatización con agentes de IA y producción multimedia educativa.',
    ],
    image: '/assets/team-jorge.jpg',
  },
];

export const conservationValues = [
  {
    title: 'Rigor Estratigráfico',
    description:
      'Cada interpretación parte de datos medibles en campo: litología, facies, estructuras sedimentarias y geocronología verificada.',
  },
  {
    title: 'Mínima Intervención',
    description:
      'Priorizamos geofísica no invasiva (GPR/ERT), fotogrametría y lectura superficial antes que cualquier excavación.',
  },
  {
    title: 'Gobernanza Comunitaria',
    description:
      'El patrimonio geoarqueológico pertenece a los territorios. Trabajamos con juntas locales, resguardos y vigías del patrimonio.',
  },
];

export const explorationReviews = [
  {
    quote:
      '“Combinar la lectura de facies de un geólogo de cuencas con el respeto arqueológico transformó nuestra campaña en La Lindosa.”',
    author: 'Dra. M. Restrepo · Investigadora en Cuaternario',
  },
  {
    quote:
      '“La prospección GPR + ERT nos evitó abrir 14 pozos de sondeo innecesarios y documentó con precisión una terraza enterrada.”',
    author: 'Ing. C. Mendoza · Gerencia Ambiental de Infraestructura',
  },
];
