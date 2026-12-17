import type {
  Coordinates,
  Treasure,
  TreasureCategory,
  TreasureRarity,
} from "@/types/game";
import { offsetCoordinates, SPAWN_MAX_METERS, SPAWN_MIN_METERS } from "./geo";
import { PUNTOS_INTERES_SANTIAGO } from "@/data/santiagoHistorico";

interface TreasureTemplate {
  slug: string;
  nombre: string;
  categoria: TreasureCategory;
  rareza: TreasureRarity;
  epoca: string;
  historia: string;
  preguntaTrivia: string;
  opciones: [string, string, string];
  respuestaCorrecta: 0 | 1 | 2;
  xpRecompensa: number;
}

const TREASURE_TEMPLATES: TreasureTemplate[] = [
  {
    slug: "capilla-santa-lucia",
    nombre: "Capilla de los Faroles de Santa Lucía",
    categoria: "Iglesia",
    rareza: "Raro",
    epoca: "Siglo XVIII · 1748",
    historia:
      "Levantada con piedra caliza traída en carretas desde las canteras del norte, esta pequeña capilla servía de refugio a los serenos nocturnos. Su campanario albergaba tres faroles de aceite que, en noches de niebla cerrada, guiaban a los viajeros y comerciantes que regresaban hacia el casco antiguo antes del toque de queda.",
    preguntaTrivia:
      "¿Qué función cumplían los faroles del campanario de Santa Lucía durante las noches de niebla?",
    opciones: [
      "Guiar a viajeros y comerciantes hacia el casco antiguo",
      "Anunciar la llegada de barcos mercantes al puerto",
      "Señalar el inicio de las ferias de verano",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 220,
  },
  {
    slug: "obelisco-cartografos",
    nombre: "Monumento a los Primeros Cartógrafos",
    categoria: "Monumento",
    rareza: "Legendario",
    epoca: "Siglo XIX · 1884",
    historia:
      "Forjado en bronce oscuro y granito rosado, este obelisco conmemora a la expedición topográfica que trazó el primer plano catastral moderno de la ciudad. En su base todavía puede distinguirse una rosa de los vientos tallada en relieve, cuya aguja norte fue calibrada con un astrolabio traído desde Sevilla.",
    preguntaTrivia:
      "¿Qué símbolo se encuentra tallado en relieve en la base de este monumento?",
    opciones: [
      "Un escudo heráldico con dos leones",
      "Una rosa de los vientos calibrada con astrolabio",
      "Un reloj solar de mármol blanco",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 400,
  },
  {
    slug: "pasaje-los-encuadernadores",
    nombre: "Pasaje de los Antiguos Encuadernadores",
    categoria: "Calle Histórica",
    rareza: "Común",
    epoca: "Siglo XIX · 1832",
    historia:
      "Empedrado con adoquines de basalto colocados en forma de abanico, este estrecho pasaje concentró durante casi un siglo los talleres de tipógrafos, encuadernadores y libreros artesanales. Los vecinos antiguos recordaban el aroma constante a tinta de linaza, papel húmedo y cuero curtido que escapaba por los balcones de hierro forjado.",
    preguntaTrivia:
      "¿Qué oficio artesanal dio fama y nombre a este pasaje empedrado durante el siglo XIX?",
    opciones: [
      "Herreros y fundidores de campanas",
      "Encuadernadores, tipógrafos y libreros",
      "Tejedores de tapices coloniales",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 120,
  },
  {
    slug: "parroquia-san-telmo-viejo",
    nombre: "Claustro de la Relojera de San Roque",
    categoria: "Iglesia",
    rareza: "Común",
    epoca: "Siglo XVIII · 1781",
    historia:
      "Famosa por su reloj mecánico de torre —el primero con sonería de cuartos instalado en el barrio—, esta parroquia sobrevivió a dos grandes incendios gracias a sus gruesos muros de adobe cocido. En su patio de naranjos se reunían los cronistas locales para intercambiar gacetas impresas a mano.",
    preguntaTrivia:
      "¿Cuál fue el rasgo técnico que hizo célebre a esta parroquia en su vecindario?",
    opciones: [
      "Tener la cúpula de vidrio más alta de la región",
      "Contar con el primer reloj de torre con sonería de cuartos",
      "Albergar un órgano traído por vía terrestre desde los Andes",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 130,
  },
  {
    slug: "fuente-alquimista",
    nombre: "Fuente de las Tres Acequias",
    categoria: "Monumento",
    rareza: "Raro",
    epoca: "Siglo XVII · 1695",
    historia:
      "Construida sobre la confluencia de antiguos canales subterráneos, la Fuente de las Tres Acequias abasteció de agua fresca a los aguateros durante la época virreinal. Sus tres mascarones de piedra representan los ríos que nutrían el valle y una leyenda urbana afirma que arrojar una moneda al atardecer asegura volver a la ciudad.",
    preguntaTrivia:
      "¿Qué representan los tres mascarones tallados en piedra de la fuente?",
    opciones: [
      "Los tres ríos que nutrían el valle",
      "Los tres alcaldes fundadores del cabildo",
      "Las tres estaciones de cosecha del año",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 240,
  },
  {
    slug: "callejon-de-la-aduana",
    nombre: "Callejón del Relojero y la Aduana",
    categoria: "Calle Histórica",
    rareza: "Raro",
    epoca: "Siglo XVIII · 1764",
    historia:
      "Esta curva empedrada unía los depósitos de mercancías con el mercado central. Sus farolas colgantes de bronce eran encendidas cada crepúsculo mediante largas pértigas de madera, y en sus esquinas aún sobreviven guardacantones de hierro que protegían las fachadas del roce de los carruajes.",
    preguntaTrivia:
      "¿Para qué servían los guardacantones de hierro ubicados en las esquinas del callejón?",
    opciones: [
      "Para atar las banderas en fiestas patrias",
      "Para sostener los carteles de los comercios",
      "Para proteger las fachadas del roce de los carruajes",
    ],
    respuestaCorrecta: 2,
    xpRecompensa: 210,
  },
  {
    slug: "arco-de-la-memoria",
    nombre: "Arco Triunfal del Centenario Perdido",
    categoria: "Monumento",
    rareza: "Legendario",
    epoca: "Siglo XX · 1910",
    historia:
      "Diseñado originalmente como un pabellón efímero de yeso y madera para las celebraciones del centenario, el entusiasmo popular logró que fuese reconstruido en piedra labrada. Bajo su bóveda acasetonada se enterró una cápsula del tiempo sellada en cobre con periódicos, fotografías y cartas de escolares de 1910.",
    preguntaTrivia:
      "¿Qué objeto histórico fue enterrado bajo la bóveda de este arco en 1910?",
    opciones: [
      "Un cofre con monedas de oro español",
      "Una cápsula del tiempo de cobre con periódicos y cartas",
      "Los planos originales de la estación de tren",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 420,
  },
  {
    slug: "calzada-los-tilos",
    nombre: "Calzada de los Tilos y las Tertulias",
    categoria: "Calle Histórica",
    rareza: "Común",
    epoca: "Siglo XIX · 1870",
    historia:
      "Flanqueada por tilos centenarios y cafés de mesas de mármol, esta calzada fue el epicentro de la vida literaria y musical de fines del siglo XIX. Poetas, periodistas y estudiantes debatían hasta la madrugada bajo la sombra de sus árboles, dejando versos escritos en las servilletas de los antiguos cafetines.",
    preguntaTrivia:
      "¿Qué actividad cultural caracterizó a esta calzada a fines del siglo XIX?",
    opciones: [
      "Tertulias literarias y debates en cafés de mármol",
      "Subastas diarias de ganado y granos",
      "Carreras de carruajes los domingos por la mañana",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 120,
  },
];

/**
 * Real-world fixed historical landmarks always present on the map.
 */
export const FIXED_HISTORICAL_TREASURES: Treasure[] = [
  ...PUNTOS_INTERES_SANTIAGO,
  {
    id: "tranque-el-escorial-huelquen",
    nombre: "Tranque El Escorial: Aguas Turbias y Memoria de Huelquén",
    categoria: "Mito Rural / Memoria Histórica",
    rareza: "Raro",
    epoca: "Sector El Escorial · Huelquén / Paine, RM",
    ubicacionCorta: "Camino El Escorial, Huelquén / Paine",
    creditoFoto: "Foto real · Tranque El Escorial, Huelquén / Paine",
    imagenUrl: "/images/tranque-el-escorial.jpg",
    descripcionCorta:
      "Construido originalmente para regar las extensas viñas de Huelquén, este tranque guarda más que historia agrícola. Los antiguos arrieros de Paine advertían no acercarse a sus aguas turbias al caer la tarde: decían que en el fondo dormía un Cuero listo para arrastrar a los incautos, y que entre las quebradas cercanas aún vagan los ecos de quienes nunca regresaron de los cerros.",
    historia:
      "Enclavado al pie de los contrafuertes cordilleranos de Huelquén, el Tranque El Escorial nació como una obra hidráulica vital para abastecer de agua a las antiguas haciendas y viñedos de la zona. Sin embargo, para quienes habitan estos campos desde hace generaciones, sus aguas quietas y profundas tienen vida propia.\n\nLa tradición oral campesina sostiene que en el lecho del tranque habita El Cuero, una criatura de aspecto plano y bordes con garras que emerge silenciosamente para envolver y sumergir a quienes se aventuran a nadar o caminar muy cerca del borde. A esto se suman las historias de los arrieros de la Quebrada de la Cruz, quienes aseguraban ver 'luces malas' —señales de antiguos entierros coloniales— danzando hacia los cerros en las noches sin luna.\n\nPero el peso más real de estas tierras no es sobrenatural. Durante los días oscuros de 1973, los caminos del antiguo fundo y los cerros aledaños fueron escenario de la detención y desaparición de decenas de campesinos de Paine. Hoy, el silencio del tranque mezcla el folclore de las leyendas rurales con la memoria viva de la comunidad local.",
    datosExplorador: [
      {
        etiqueta: "Origen",
        valor:
          "Obra de regadío agrícola vinculada al histórico fundo y viña El Escorial.",
      },
      {
        etiqueta: "Leyenda principal",
        valor:
          "El Cuero de agua y los entierros de la Quebrada de la Cruz.",
      },
    ],
    preguntaTrivia:
      "Según la tradición oral campesina de Huelquén y Paine, ¿qué criatura habitaría en el lecho del Tranque El Escorial?",
    opciones: [
      "El Cuero, de aspecto plano y bordes con garras que emerge desde el fondo",
      "Una serpiente alada que baja desde la Quebrada de la Cruz",
      "Un espíritu guardián vestido con poncho de plata",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 150,
    lat: -33.852963,
    lng: -70.60055,
    esHitoReal: true,
  },
  {
    id: "tranque-de-chada-mitos-leyendas",
    nombre: "Tranque de Chada · Mitos y Leyendas",
    categoria: "Mitos y Leyendas",
    rareza: "Legendario",
    epoca: "Cuesta de Chada · Paine, Región Metropolitana",
    ubicacionCorta: "Tranque de Chada, Paine",
    creditoFoto: "Foto real · Tranque de Chada, Paine",
    historia:
      "Enclavado entre las quebradas y cerros de la Cuesta de Chada, al sur de San Bernardo y Paine, el Tranque de Chada es un antiguo embalse rural rodeado de senderos, árboles y pozones de agua. Mientras de día cautiva por la quietud de su paisaje natural, al caer la noche la neblina que baja desde los cerros envuelve sus orillas en una atmósfera sobrecogedora cargada de memoria e historias locales.",
    mitoUrbano:
      "Según el mito urbano que circula entre vecinos y excursionistas, cuando oscurece junto al Tranque de Chada el silencio del agua se quiebra con silbidos inexplicables, lamentos lejanos y pisadas sobre la grava donde no hay nadie. Los relatos hablan de siluetas brumosas y apariciones fantasmagóricas que se dejan ver cerca de las animitas de la orilla —asociadas a trágicos ahogamientos en sus aguas profundas y al peso de antiguas tragedias de la Cuesta de Chada—, observando en silencio a los visitantes rezagados antes de desvanecerse sobre el espejo de agua.",
    imagenUrl: "/images/tranque-de-chada.jpg",
    preguntaTrivia:
      "Según el mito urbano del Tranque de Chada, ¿qué fenómenos suelen reportar quienes recorren sus orillas al caer la noche?",
    opciones: [
      "Siluetas brumosas junto a las animitas, susurros y lamentos sobre el agua",
      "El tañido de campanas de una iglesia sumergida en el fondo",
      "Un tren fantasma cruzando sobre la superficie del embalse",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 600,
    lat: -33.90258,
    lng: -70.647052,
    esHitoReal: true,
  },
  {
    id: "palma-chilena-santa-marta-melipeuco",
    nombre: "Palma Chilena Centenaria · Santa Marta",
    categoria: "Árbol Legendario",
    rareza: "Legendario",
    coleccion: "Árboles Legendarios",
    edicionCarta: "Edición N.° 02",
    especie: "Palma Chilena (Jubaea chilensis)",
    ubicacionCorta: "Av. Santa Marta con Melipeuco",
    alturaEstimada: "~30 metros",
    edadEstimada: "150 a 300 años",
    creditoFoto: "Ilustración patrimonial · Población Los Copihues, San Bernardo",
    epoca: "Siglos XVIII–XXI · Av. Santa Marta con Melipeuco, San Bernardo",
    historia:
      "En la esquina de Avenida Santa Marta con Melipeuco, en San Bernardo, se alza una colosal Palma Chilena (Jubaea chilensis) de cerca de 30 metros de altura. Por el crecimiento extraordinariamente lento de esta especie endémica en peligro de extinción —una de las palmeras más australes y longevas del mundo—, su porte monumental revela una edad estimada de entre 150 y 300 años, convirtiéndola en un verdadero monumento vivo que ha visto nacer y transformarse a Chile entero.",
    hitosHistoricos: [
      {
        anio: "~1726–1780",
        titulo: "Chile Colonial y Valle del Maipo",
        detalle:
          "Germina entre chacras, acequias y grandes haciendas coloniales, cuando por el sur de Santiago solo transitaban carretas y arrieros rumbo al Camino Real.",
      },
      {
        anio: "1810–1818",
        titulo: "Independencia y Batalla de Maipú",
        detalle:
          "Siendo aún un ejemplar joven, fue testigo silenciosa del proceso emancipador y de la decisiva Batalla de Maipú (5 de abril de 1818), librada a pocos kilómetros al norponiente.",
      },
      {
        anio: "1821",
        titulo: "Fundación de San Bernardo",
        detalle:
          "Presenció el nacimiento oficial de la Villa de San Bernardo, fundada por Domingo Eyzaguirre el 9 de febrero de 1821 en las tierras del Llano del Maipo.",
      },
      {
        anio: "1857–1920",
        titulo: "Ferrocarril al Sur y la Maestranza",
        detalle:
          "Vio llegar las primeras locomotoras a vapor hacia el sur del país y el auge ferroviario que culminó con la inauguración de la Maestranza de San Bernardo en 1920.",
      },
      {
        anio: "1879–1884",
        titulo: "Guerra del Pacífico",
        detalle:
          "Su silueta dominaba el horizonte rural cuando vecinos y voluntarios sanbernardinos partieron hacia el norte y regresaron convertidos en veteranos.",
      },
      {
        anio: "1906 · 1985 · 2010",
        titulo: "Superviviente de los Grandes Terremotos",
        detalle:
          "Con sus raíces profundas y su grueso tronco cilíndrico, resistió intacta los mayores sismos de Chile central mientras el antiguo campo daba paso a la Población Los Copihues y Avenida Santa Marta.",
      },
    ],
    imagenUrl: "/images/palma-los-copihues.svg",
    preguntaTrivia:
      "¿Qué especie endémica de crecimiento lento corresponde a esta palmera de ~30 metros y entre 150 y 300 años ubicada en Santa Marta con Melipeuco?",
    opciones: [
      "Palma Chilena (Jubaea chilensis)",
      "Palma Canaria (Phoenix canariensis)",
      "Alerce Patagónico (Fitzroya cupressoides)",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 650,
    lat: -33.58468,
    lng: -70.692776,
    esHitoReal: true,
    autoAbrirAlLlegar: true,
  },
  {
    id: "gran-pino-parque-garcia-de-la-huerta",
    nombre: "El Gran Pino · Parque García de la Huerta",
    categoria: "Árbol Legendario",
    rareza: "Legendario",
    coleccion: "Árboles Legendarios",
    edicionCarta: "Edición N.° 01",
    especie: "Pino Gigante Centenario",
    ubicacionCorta: "Parque García de la Huerta",
    alturaEstimada: "Árbol más alto del parque",
    edadEstimada: "+100 años (1925)",
    creditoFoto: "Foto real · Wikimedia Commons (CC BY-SA 4.0)",
    epoca: "1925 · Parque García de la Huerta, Av. América 504",
    historia:
      "Elevándose sobre los senderos del histórico Parque García de la Huerta —diseñado en 1925 por el célebre paisajista Óscar Prager junto a la casona que hoy alberga la Casa de la Cultura de San Bernardo—, este imponente pino gigante es el árbol más alto y emblemático del recinto, testigo centenario de paseos, tertulias y generaciones de vecinos.",
    leyendaLocal:
      "La tradición oral de San Bernardo relata una inquietante historia sobre Manuel García de la Huerta Izquierdo, antiguo dueño del fundo y primer alcalde de la comuna, asegurando que su enorme fortuna provino de un misterioso pacto con el diablo. Quienes caminan bajo la sombra de este pino gigante señalan hacia lo más alto de su copa, donde dos ramas torcidas se curvan con la forma de unos 'cuernos', vistas por generaciones de lugareños como la huella viva de aquella antigua leyenda.",
    imagenUrl: "/images/pino-garcia-de-la-huerta-real.jpg",
    preguntaTrivia:
      "Según la leyenda local de San Bernardo, ¿qué figura misteriosa distinguen los vecinos en las ramas altas del gran pino del Parque García de la Huerta?",
    opciones: [
      "Dos ramas curvadas con forma de cuernos",
      "Una corona de hojas doradas que nunca cae",
      "La silueta de una campana de la antigua parroquia",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 550,
    lat: -33.59245,
    lng: -70.71065,
    esHitoReal: true,
    autoAbrirAlLlegar: true,
  },
  {
    id: "pucara-de-chena-san-bernardo",
    nombre: "Ruinas Incas · Pucará de Chena",
    categoria: "Monumento",
    rareza: "Legendario",
    epoca: "Siglo XV · Cerro Chena, San Bernardo",
    historia:
      "Emplazado en la cumbre del Cerro Chena, en el confín sur del Imperio Inca (Tawantinsuyu), el Pucará o Huaca de Chena es uno de los vestigios incaicos más relevantes de Chile central. Aunque inicialmente se pensó que era solo una fortaleza defensiva, las investigaciones arqueológicas revelaron que funcionaba ante todo como un santuario ceremonial (huaca) y observatorio astronómico desde el cual se dominaba todo el valle del Maipo.",
    datoCurioso:
      "Sus muros de piedra trazan la silueta sagrada de un puma —al igual que la capital del Cuzco— y están alineados con precisión astronómica hacia el solsticio de invierno (Inti Raymi): cada 21 de junio, los primeros rayos del alba cruzan su eje ritual sobre la cordillera para inaugurar las ofrendas al dios Sol (Inti) y pedir fertilidad agrícola.",
    imagenUrl: "/images/pucara-de-chena.jpg",
    preguntaTrivia:
      "¿Con qué animal sagrado de la cosmovisión andina y evento astronómico se vinculan los rituales del Pucará de Chena?",
    opciones: [
      "Con la silueta de un puma y el solsticio de invierno (Inti Raymi)",
      "Con un cóndor tallado y los eclipses lunares de verano",
      "Con una serpiente de piedra y las crecidas otoñales del río Maipo",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 600,
    lat: -33.61638,
    lng: -70.74762,
    esHitoReal: true,
  },
  {
    id: "cementerio-parroquial-san-bernardo",
    nombre: "Cementerio Parroquial de San Bernardo",
    categoria: "Monumento",
    rareza: "Legendario",
    epoca: "Siglo XIX · Calle 12 de Febrero 0204",
    historia:
      "Ubicado en Calle 12 de Febrero 0204, en el corazón histórico de la comuna fundada en 1821 por Domingo Eyzaguirre, el Cementerio Parroquial de San Bernardo resguarda más de un siglo de memoria local. Sus senderos albergan antiguos mausoleos de estilo clásico e influencia europea —entre los que destacan obras diseñadas por el arquitecto Tebaldo Brugnoli— junto a las sepulturas de bomberos fundadores, veteranos de la Guerra del Pacífico y vecinos ilustres que forjaron la identidad sanbernardina.",
    preguntaTrivia:
      "¿Qué arquitecto destacó por diseñar antiguos mausoleos de estilo clásico en el Cementerio Parroquial de San Bernardo?",
    opciones: ["Tebaldo Brugnoli", "Joaquín Toesca", "Luciano Kulczewski"],
    respuestaCorrecta: 0,
    xpRecompensa: 500,
    lat: -33.587222,
    lng: -70.693611,
    esHitoReal: true,
  },
];

/**
 * Builds a deterministic ~130m street polyline centered on the treasure's coordinates
 * so Calle Histórica entries always display a glowing neon street highlight.
 */
function buildCenteredStreetPath(
  center: Coordinates,
  seedText: string
): [number, number][] {
  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash * 31 + seedText.charCodeAt(i)) % 360;
  }
  const bearing = (hash * Math.PI) / 180;
  const start = offsetCoordinates(center, 65, bearing);
  const end = offsetCoordinates(center, 65, bearing + Math.PI + 0.14);
  return [
    [Number(start.lat.toFixed(6)), Number(start.lng.toFixed(6))],
    [center.lat, center.lng],
    [Number(end.lat.toFixed(6)), Number(end.lng.toFixed(6))],
  ];
}

/**
 * Ensures all fixed real-world historical landmarks are merged into a treasure list
 * and every Calle Histórica has a centered neon street polyline path.
 */
export function mergeFixedLandmarks(treasures: Treasure[]): Treasure[] {
  const fixedIds = new Set(FIXED_HISTORICAL_TREASURES.map((t) => t.id));
  const dynamicOnly = treasures
    .filter((t) => !fixedIds.has(t.id))
    .map((t) => {
      if (t.categoria === "Calle Histórica" && (!t.rutaCalle || t.rutaCalle.length < 2)) {
        return {
          ...t,
          rutaCalle: buildCenteredStreetPath({ lat: t.lat, lng: t.lng }, t.id),
        };
      }
      return t;
    });
  return [...FIXED_HISTORICAL_TREASURES, ...dynamicOnly];
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates 5 balanced historical treasures (2 Común, 2 Raro, 1 Legendario —
 * guaranteeing at least 2 Calle Histórica trails so neon streets shine around the player)
 * distributed radially between 100m and 500m around the player's origin.
 */
export function generateNearbyTreasures(origin: Coordinates): Treasure[] {
  const calleComun = shuffle(
    TREASURE_TEMPLATES.filter(
      (t) => t.rareza === "Común" && t.categoria === "Calle Histórica"
    )
  ).slice(0, 1);
  const otroComun = shuffle(
    TREASURE_TEMPLATES.filter(
      (t) => t.rareza === "Común" && t.slug !== calleComun[0]?.slug
    )
  ).slice(0, 1);

  const calleRaro = shuffle(
    TREASURE_TEMPLATES.filter(
      (t) => t.rareza === "Raro" && t.categoria === "Calle Histórica"
    )
  ).slice(0, 1);
  const otroRaro = shuffle(
    TREASURE_TEMPLATES.filter(
      (t) => t.rareza === "Raro" && t.slug !== calleRaro[0]?.slug
    )
  ).slice(0, 1);

  const legendarios = shuffle(
    TREASURE_TEMPLATES.filter((t) => t.rareza === "Legendario")
  ).slice(0, 1);

  const selected = shuffle([
    ...calleComun,
    ...otroComun,
    ...calleRaro,
    ...otroRaro,
    ...legendarios,
  ]);
  const sectorSize = (Math.PI * 2) / selected.length;
  const baseAngle = Math.random() * Math.PI * 2;

  return selected.map((template, index) => {
    // Spread across 5 radial sectors so points don't overlap on the map
    const jitter = (Math.random() - 0.5) * (sectorSize * 0.55);
    const bearing = baseAngle + index * sectorSize + jitter;

    // Distribute distances nicely across 100m–500m, keeping at least one relatively close (~110–180m)
    const minD = index === 0 ? SPAWN_MIN_METERS + 10 : SPAWN_MIN_METERS + 35;
    const maxD = index === 0 ? 190 : SPAWN_MAX_METERS;
    const distance = minD + Math.random() * (maxD - minD);

    const coords = offsetCoordinates(origin, distance, bearing);
    const lat = Number(coords.lat.toFixed(6));
    const lng = Number(coords.lng.toFixed(6));
    const id = `${template.slug}-${index + 1}`;

    return {
      id,
      nombre: template.nombre,
      categoria: template.categoria,
      rareza: template.rareza,
      epoca: template.epoca,
      historia: template.historia,
      preguntaTrivia: template.preguntaTrivia,
      opciones: template.opciones,
      respuestaCorrecta: template.respuestaCorrecta,
      xpRecompensa: template.xpRecompensa,
      lat,
      lng,
      rutaCalle:
        template.categoria === "Calle Histórica"
          ? buildCenteredStreetPath({ lat, lng }, id)
          : undefined,
    };
  });
}
