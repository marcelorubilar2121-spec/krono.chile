import type { MisionTematica } from "@/types/game";

/**
 * Configuración oficial de Misiones y Rutas Temáticas de Crónica Urbana.
 */
export const MISIONES_SANTIAGO: MisionTematica[] = [
  {
    id: "ruta-casonas-embrujadas",
    titulo: "Ruta de las Casonas Embrujadas de Santiago",
    descripcion:
      "Recorre la trilogía más misteriosa del patrimonio arquitectónico de la capital: mansiones de la Belle Époque, torres neorrománicas y salones marcados por gárgolas, cofradías secretas y ecos que aún resuenan tras la medianoche.",
    dificultad: "Cazador de Leyendas",
    puntosRequeridosIds: [
      "casona-av-republica-550",
      "casona-dubois-quinta-normal",
      "la-casa-de-los-diez-santiago",
    ],
    xpBonus: 500,
    medalla: {
      id: "medalla-casonas-historicas-embrujadas",
      nombre:
        "Guardián de los Espectros · Casonas Históricas Embrujadas y Patrimoniales",
      icono: "ghost-crown",
      imagenUrl: "/images/medalla-casonas-embrujadas.svg",
      descripcion:
        "Medalla otorgada al completar la Trilogía de Casonas Embrujadas: Casona de Av. República 550, Casona Dubois y La Casa de los Diez.",
    },
  },
  {
    id: "ruta-santiago-colonial-financiero",
    titulo: "Corazón del Santiago Colonial y Financiero",
    descripcion:
      "Explora las calles adoquinadas y los pasajes más emblemáticos del casco antiguo capitalino, donde la bohemia europea, los palacetes de los años 20 y el pulso bursátil del siglo XX siguen vivos bajo tus pies.",
    dificultad: "Explorador Urbano",
    puntosRequeridosIds: [
      "calle-londres-santiago",
      "calle-concha-y-toro-santiago",
      "calle-nueva-york-santiago",
    ],
    xpBonus: 400,
    medalla: {
      id: "medalla-cronista-casco-antiguo",
      nombre: "Cronista del Casco Antiguo",
      icono: "scroll-crown",
      imagenUrl: "/images/medalla-casco-antiguo.svg",
      descripcion:
        "Medalla otorgada al recorrer y desbloquear las tres calles históricas del centro: Calle Londres, Calle Concha y Toro y Calle Nueva York.",
    },
  },
  {
    id: "ruta-tuneles-patrimoniales-santiago",
    titulo: "Santiago Subterráneo: Túneles Patrimoniales",
    descripcion:
      "Atrévete a descender a la historia oculta de la Región Metropolitana. Cada túnel patrimonial desbloqueado te entrega su propia Medalla de Valentía, y completar los cinco te consagra como leyenda subterránea.",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "tunel-matucana-santiago",
      "bovedas-subterraneas-barrio-yungay",
      "tunel-el-tinoco-cajon-del-maipo",
      "tunel-estacion-buin",
      "tuneles-jesuitas-buin-alto-jahuel",
    ],
    xpBonus: 600,
    medalla: {
      id: "medalla-maestro-subterraneo-santiago",
      nombre: "Gran Medalla de Valentía · Maestro Subterráneo",
      icono: "ghost-crown",
      imagenUrl: "/images/medalla-valentia-tunel.svg",
      descripcion:
        "Máxima distinción de valentía por conquistar todos los túneles patrimoniales: Túnel Matucana, Bóvedas de Barrio Yungay, Túnel El Tinoco, Túnel de la Estación Buin y Túneles Jesuitas de Buin.",
    },
  },
  {
    id: "ruta-dinosaurios-santiago",
    titulo: "Trilogía Jurásica: Dinosaurios de Santiago",
    descripcion:
      "Sigue las manchas verdes del pasado prehistórico de la Región Metropolitana: explora huellas de dinosaurios en el Valle de Las Arenas, el mar jurásico de Lo Valdés y el Museo Nacional de Historia Natural para ganar la Medalla con Sombrero de Paleontólogo.",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "dinosaurios-valle-las-arenas-maipo",
      "dinosaurios-formacion-lo-valdes-banos-morales",
      "dinosaurios-quinta-normal-mnhn",
    ],
    xpBonus: 550,
    medalla: {
      id: "medalla-paleontologo-santiago",
      nombre: "Medalla de Paleontólogo · Explorador de Dinosaurios de Santiago",
      icono: "paleontologist-hat",
      imagenUrl: "/images/medalla-paleontologo.svg",
      descripcion:
        "Distinción con sombrero de paleontólogo otorgada al completar la Trilogía Jurásica de Santiago: Huellas del Valle de Las Arenas, Formación Lo Valdés y Baños Morales, y Dinosaurios del Sur del Mundo (MNHN).",
    },
  },
  {
    id: "cronica-negra-monstruos-santiago",
    titulo: "Crónica Negra: Los Monstruos de Santiago",
    descripcion:
      "Atrévete a recorrer los tres episodios más sombríos de la memoria criminal y colonial de Santiago: La Quintrala, El Monstruo de Carrascal (El Viejo del Saco) y Doña María de la Concepción. Completa los tres expedientes para obtener la medalla purificadora «Expiación».",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "la-quintrala-catalina-de-los-rios",
      "el-monstruo-de-carrascal",
      "dona-maria-de-la-concepcion",
    ],
    xpBonus: 800,
    medalla: {
      id: "medalla-expiacion",
      nombre: "Expiación",
      icono: "expiation-cross",
      imagenUrl: "/images/medalla-expiacion.svg",
      descripcion:
        "Has enfrentado los episodios más oscuros de la memoria criminal y colonial de Santiago",
    },
  },
  {
    id: "aquelarre-capital-brujildos-antano",
    titulo: "Aquelarre de la Capital: Brujildos de Antaño",
    descripcion:
      "Sigue el rastro de la hechicería, los procesos inquisitoriales y el ocultismo urbano de Santiago a través de tres expedientes legendarios: María de Encío, Juana Codosero y Los «Brujos de la calle Lastra». Completa los tres hitos para conquistar la medalla «Caldero de los Brujildos de Antaño».",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "maria-de-encio-primera-hechicera",
      "juana-codosero-juicio-brujeria-1693",
      "los-brujos-calle-lastra-1920",
    ],
    xpBonus: 900,
    medalla: {
      id: "medalla-caldero-brujildos",
      nombre: "Caldero de los Brujildos de Antaño",
      icono: "alchemical-cauldron",
      imagenUrl: "/images/medalla-caldero-brujildos.svg",
      descripcion:
        "Medallón dorado antiguo con un caldero negro humeante de pócima verde esmeralda, sapo y culebra enroscada, otorgado a quienes revelan los secretos de la hechicería y el ocultismo histórico de Santiago.",
    },
  },
  {
    id: "buscadores-entierros-region-metropolitana",
    titulo: "Buscadores de Entierros de la Región Metropolitana",
    descripcion:
      "Recorre cinco enigmáticas manchas blancas de tesoros jamás encontrados en Santiago, Paine, Huechuraba y Curacaví: El Oro del Cacique Vitacura, Los Entierros de los Jesuitas, La Laguna de Aculeo, La Fortuna de San Martín y El Fundo Lo Águila. Desbloquea los 5 cofres y sus mapas antiguos para conquistar la medalla «Cazador de Entierros Perdidos».",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "oro-cacique-vitacura",
      "entierros-jesuitas-centro",
      "tesoro-laguna-aculeo",
      "fortuna-general-san-martin-huechuraba",
      "entierro-fundo-lo-aguila",
    ],
    xpBonus: 1200,
    medalla: {
      id: "medalla-cazador-entierros-perdidos",
      nombre: "Cazador de Entierros Perdidos",
      icono: "treasure-chest-map",
      imagenUrl: "/images/medalla-entierros-perdidos.svg",
      descripcion:
        "Distinción dorada otorgada a quienes desvelan los cinco grandes entierros legendarios de la Región Metropolitana y reúnen sus mapas antiguos en el Grimorio.",
    },
  },
  {
    id: "epopeya-militar-santiago-1811-1891",
    titulo: "Epopeya Militar de Santiago (1811 - 1891)",
    descripcion:
      "Conquista los seis grandes escenarios bélicos que definieron el destino de Chile: Motín de Figueroa (1811), Tres Acequias (1814), Chacabuco (1817), Maipú (1818), Jornada del 20 de Abril (1851) y la Crisis de 1891. Reúne las 6 Medallas al Honor para alcanzar el rango supremo de «Gran Mariscal de la Historia de Chile».",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "motin-de-figueroa-1811",
      "combate-tres-acequias-1814",
      "batalla-de-chacabuco-1817",
      "batalla-de-maipu-1818",
      "motin-de-urriola-1851",
      "guerra-civil-santiago-1891",
    ],
    xpBonus: 1500,
    medalla: {
      id: "medalla-gran-mariscal-chile",
      nombre: "Gran Mariscal de la Historia de Chile",
      icono: "marshal-swords",
      imagenUrl: "/images/medalla-gran-mariscal.svg",
      descripcion:
        "Título supremo y condecoración de Gran Mariscal otorgada al completar las seis Batallas Históricas de Santiago y sus alrededores (1811–1891).",
    },
  },
  {
    id: "ilustrados-santiago-saberes-ciencia-arte",
    titulo: "Ilustrados de Santiago: Saberes, Ciencia y Arte",
    descripcion:
      "Recorre los hitos de 15 figuras esenciales que moldearon la ciencia, la medicina, la arquitectura, la educación, la literatura, la música y las artes visuales de Santiago: desde Claudio Gay, Joaquín Toesca y Andrés Bello hasta Eloísa Díaz, Gabriela Mistral, Pablo Neruda, Violeta Parra y Matilde Pérez.",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "claudio-gay-naturalista",
      "joaquin-toesca-arquitecto",
      "andres-bello-humanista",
      "eloisa-diaz-primera-medica",
      "rodulfo-amando-philippi",
      "pedro-lira-pintura-chilena",
      "rebeca-matte-escultora",
      "benjamin-vicuna-mackenna",
      "gabriela-mistral-nobel",
      "claudio-arrau-pianista",
      "ernestina-perez-medicina",
      "pablo-neruda-la-chascona",
      "violeta-parra-folclore-louvre",
      "jose-toribio-medina-bibliografo",
      "matilde-perez-arte-cinetico",
    ],
    xpBonus: 2000,
    medalla: {
      id: "medalla-gran-mecenas-cultura-ciencia",
      nombre: "Gran Mecenas de la Cultura y Ciencia de Santiago",
      icono: "enlightened-feather",
      imagenUrl: "/images/medalla-mecenas-cultura.svg",
      descripcion:
        "Máxima distinción ilustrada otorgada al completar los 15 hitos de Saberes, Ciencia y Arte en Santiago.",
    },
  },
  {
    id: "naturalista-andes-fauna-silvestre",
    titulo: "Naturalista de los Andes: Fauna Silvestre de Santiago",
    descripcion:
      "Rastrea las figuras difuminadas de seis especies emblemáticas en sus hábitats reales de la Región Metropolitana: Puma Chileno (Lo Barnechea y Quebrada de Macul), Cóndor Andino, Tucúquere, Zorro Culpeo, Gato Colo-Colo y el Bagre Grande (fósil viviente).",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "fauna-puma-lo-barnechea",
      "fauna-puma-quebrada-de-macul",
      "fauna-condor-andino-maipo",
      "fauna-tucuquere-san-cristobal",
      "fauna-zorro-culpeo-aguas-ramon",
      "fauna-gato-colocolo-quebrada-plata",
      "fauna-bagre-grande-fosil-viviente",
    ],
    xpBonus: 1400,
    medalla: {
      id: "medalla-naturalista-fauna-santiago",
      nombre: "Naturalista de los Andes · Guardián de la Fauna Nativa",
      icono: "naturalist-paw",
      imagenUrl: "/images/medalla-naturalista-fauna.svg",
      descripcion:
        "Medalla otorgada al documentar los avistamientos de Puma, Cóndor Andino, Tucúquere, Zorro Culpeo, Gato Colo-Colo y Bagre Grande en Santiago.",
    },
  },
  {
    id: "expediente-ufologico-santiago-rm",
    titulo: "Expediente Ufológico: Cielos Misteriosos de Santiago",
    descripcion:
      "Investiga los seis grandes focos de avistamientos ufológicos documentados en la Región Metropolitana: Embalse El Yeso, Base Aérea El Bosque (Caso CEFAA 2010), Laguna El Morado (1997), Cerro San Cristóbal (1995), Cerro Chena y el Humedal de Batuco.",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "avistamiento-ufologico-embalse-el-yeso",
      "ovni-base-aerea-el-bosque-2010",
      "ovni-laguna-el-morado-1997",
      "ovni-cerro-san-cristobal-1995",
      "ovni-cerro-chena-san-bernardo",
      "ovni-humedal-de-batuco",
    ],
    xpBonus: 1300,
    medalla: {
      id: "medalla-vigia-cielos-andinos",
      nombre: "Vigía de los Cielos Andinos · Expediente Ufológico",
      icono: "ufo-watcher",
      imagenUrl: "/images/medalla-vigia-ovnis.svg",
      descripcion:
        "Distinción otorgada al completar los seis expedientes ufológicos históricos de Santiago y la Región Metropolitana.",
    },
  },
  {
    id: "cronica-politica-golpes-y-quiebres",
    titulo: "Crónica Política: Golpes y Quiebres de la República",
    descripcion:
      "Recorre los cinco grandes puntos de inflexión institucional que marcaron la historia republicana de Chile en Santiago: la Guerra Civil de 1829–1830, el Ruido de Sables de 1924, la República Socialista de 1932, el Golpe de Estado del 11 de Septiembre de 1973 y el Estallido Social de Octubre de 2019.",
    dificultad: "Maestro Historiador",
    puntosRequeridosIds: [
      "guerra-civil-1829-1830",
      "crisis-golpes-militares-1924-ruido-de-sables",
      "republica-socialista-1931-1932",
      "golpe-de-estado-11-septiembre-1973",
      "estallido-social-octubre-2019",
    ],
    xpBonus: 1200,
    medalla: {
      id: "medalla-testigo-historia-republicana",
      nombre: "Testigo de la Historia Republicana",
      icono: "republican-column",
      imagenUrl: "/images/medalla-testigo-republicana.svg",
      descripcion:
        "Medalla otorgada a quienes recorren y documentan los cinco grandes quiebres y crisis institucionales de la historia republicana de Chile en Santiago.",
    },
  },
];
