const xceImage = (name, alt, extension = 'webp') => ({
  src: '/images/manufacturers/xuanchen/' + name + '.' + extension,
  alt,
})
const chlorideImage = (name, alt) => ({
  src: '/images/manufacturers/chloride/' + name + '.webp',
  alt,
})

export const xce = {
  eyebrow: 'TECNOLOGÍA Y FABRICACIÓN INTERNACIONAL',
  title: 'Xuanchen Electric — Soluciones integrales de energía y distribución eléctrica.',
  subtitle: 'Fabricación e integración de equipamiento eléctrico para proyectos industriales, energías renovables e infraestructura energética.',
  description: 'Xuanchen Electric (XCE) es un fabricante chino de equipamiento eléctrico. Su capacidad comprende la fabricación, personalización, integración, pruebas y preparación de equipos para proyectos internacionales.',
  url: 'https://www.xcepower.com/',
  photos: [
    xceImage('fabrica-principal', 'Vista aérea de las instalaciones de fabricación de Xuanchen Electric.'),
    xceImage('fabrica-naves', 'Naves industriales de Xuanchen Electric.'),
  ],
  stats: [['Desde 2005', 'Trayectoria empresarial'], ['55.000 m²', 'Área de fabricación'], ['Más de 150', 'Colaboradores']],
  products: [
    ['Transformadores eléctricos', 'Equipamiento para transformación y distribución de energía en instalaciones industriales, infraestructura eléctrica y proyectos energéticos.', xceImage('transformadores', 'Transformador eléctrico en la presentación técnica de XCE.')],
    ['Celdas de media tensión', 'Soluciones de maniobra, protección y distribución eléctrica para instalaciones de media tensión.', xceImage('celdas-media-tension', 'Celdas eléctricas en la presentación técnica de XCE.')],
    ['Subestaciones compactas', 'Soluciones integradas de transformación y distribución eléctrica diseñadas para optimizar el espacio de instalación.', xceImage('subestacion-compacta', 'Módulo compacto de equipamiento eléctrico en la presentación de XCE.')],
    ['Subestaciones contenerizadas', 'Equipamiento eléctrico integrado en estructuras contenerizadas, adaptado a las necesidades de cada proyecto.', xceImage('subestacion-contenerizada', 'Módulo eléctrico contenerizado de la presentación de XCE.')],
    ['Soluciones BESS', 'Soluciones de integración eléctrica en el lado de corriente alterna para sistemas de almacenamiento de energía mediante baterías.', xceImage('integracion-bess-ca', 'Conjunto de celdas y módulos eléctricos de la oferta de integración de XCE.')],
  ],
  brands: [
    { name: 'ABB', products: ['UniSafe · 12 kV', 'MNS 2.0 · 0,4 kV'], logo: xceImage('abb', '', 'png'), image: xceImage('equipos-abb', 'Equipos de ABB presentados en el catálogo de XCE.') },
    { name: 'Schneider Electric', products: ['MVnex · 12 kV', 'BlockSET · 0,4 kV'], logo: xceImage('schneider-electric', '', 'png'), image: xceImage('equipos-schneider', 'Equipos de Schneider Electric presentados en el catálogo de XCE.') },
    { name: 'Siemens', products: ['SIVACON 8PT · 0,4 kV', 'SIBOARD · 0,4 kV'], logo: xceImage('siemens', '', 'png'), image: xceImage('equipos-siemens', 'Equipos de Siemens presentados en el catálogo de XCE.') },
  ],
  stages: [
    ['Fabricación', xceImage('fabricacion', 'Proceso de fabricación en las instalaciones de XCE.')],
    ['Pruebas e integración', xceImage('pruebas-integracion', 'Personal de XCE trabajando en un gabinete de control.')],
    ['Equipamiento terminado', xceImage('equipos-terminados', 'Fila de gabinetes terminados en la planta de XCE.')],
    ['Embalaje y preparación para exportación', xceImage('preparacion-exportacion', 'Contenedor en la zona de preparación para exportación de XCE.')],
  ],
  regions: [
    ['Europa', xceImage('europa', 'Instalación solar incluida en las referencias de XCE para Europa.')],
    ['Sudeste Asiático', xceImage('sudeste-asiatico', 'Instalación eléctrica incluida en las referencias de XCE para el Sudeste Asiático.')],
    ['Asia Central', xceImage('asia-central', 'Módulos eléctricos incluidos en las referencias de XCE para Asia Central.')],
    ['África', xceImage('africa', 'Equipo eléctrico incluido en las referencias de XCE para África.')],
  ],
}

export const chloride = {
  title: 'UPS industriales Chloride para aplicaciones de misión crítica',
  description: 'Con sede en Lyon, Francia, Chloride reúne experiencia tecnológica desde 1948. Su portafolio incluye sistemas UPS industriales de corriente alterna y continua, rectificadores y cargadores. Sus servicios cubren la puesta en marcha, el mantenimiento y la modernización durante el ciclo de vida del equipo.',
  photo: chlorideImage('sede-lyon', 'Edificio de Chloride que figura en su presentación corporativa.'),
  families: [
    ['Módulos DC', 'Rectificación y respaldo en corriente continua para aplicaciones industriales.', chlorideImage('modulos-dc', 'Módulos de corriente continua Chloride.')],
    ['Chloride FP', 'Sistemas configurables para necesidades de respaldo en industria ligera y mediana.', chlorideImage('chloride-fp', 'Gabinete de la familia Chloride FP.')],
    ['Chloride CP', 'Respaldo industrial configurable, con opciones de integración de baterías SMC.', chlorideImage('chloride-cp', 'Gabinetes de corriente alterna y continua de la familia Chloride CP.')],
    ['Chloride XP', 'Equipos personalizables para aplicaciones industriales exigentes.', chlorideImage('chloride-xp', 'Equipo de la familia industrial Chloride XP.')],
    ['Chloride NP', 'Respaldo para aplicaciones del sector nuclear y laboratorios de ensayo, según la línea de producto.', chlorideImage('chloride-np', 'Gabinete de la familia Chloride NP.')],
  ],
  sectors: ['Minería', 'Energía', 'Transporte', 'Infraestructura eléctrica', 'Industrias de procesos', 'Generación y distribución eléctrica'],
}

export const sodium = {
  title: 'Modernización energética con tecnología de baterías de sodio.',
  subtitle: 'Una alternativa tecnológica para optimizar el espacio, la infraestructura y el ciclo de vida de los sistemas de respaldo energético.',
  description: 'La solución presentada por Chloride combina el UPS industrial CP70, su sistema maestro de control de baterías y baterías de sodio-metal cloruro (SMC).',
  components: ['UPS Chloride CP70', 'Sistema maestro de control de baterías Chloride', 'Baterías de sodio-metal cloruro (SMC)'],
  benefits: [
    'Mayor densidad energética, con potencial de reducir espacio y peso.',
    'Optimización de la climatización y de las necesidades de mantenimiento.',
    'Posible extensión de la vida operativa según las condiciones de aplicación.',
    'Potencial reducción de la huella de carbono y del costo total de propiedad (TCO).',
  ],
  note: 'Beneficios potenciales declarados por Chloride, sujetos a evaluación técnica, dimensionamiento y condiciones de cada instalación.',
  comparison: [
    ['NiCd', '15 m²', '32 m³', '26 t'],
    ['VRLA', '12 m²', '28 m³', '28 t'],
    ['SMC', '3,2 m²', '6,6 m³', '4,8 t'],
  ],
  comparisonNote: 'Valores correspondientes al ejemplo comparativo presentado por Chloride. Los resultados pueden variar según el dimensionamiento, autonomía y condiciones de cada proyecto.',
  examples: [
    ['Antes · Banco de baterías convencional', chlorideImage('smc-antes', 'Banco de baterías convencional mostrado por Chloride.')],
    ['Después · Módulos de sodio SMC', chlorideImage('smc-despues', 'Gabinete con módulos SMC mostrado por Chloride.')],
    ['Otro ejemplo de retrofit', chlorideImage('smc-ejemplo-adicional', 'Comparación de un banco convencional y módulos SMC en otra instalación.')],
  ],
}

export const manufacturerAssetPaths = [
  ...xce.photos,
  ...xce.products.map(([, , image]) => image),
  ...xce.brands.flatMap(({ logo, image }) => [logo, image]),
  ...xce.stages.map(([, image]) => image),
  ...xce.regions.map(([, image]) => image),
  chloride.photo,
  ...chloride.families.map(([, , image]) => image),
  ...sodium.examples.map(([, image]) => image),
].map(({ src }) => src)
