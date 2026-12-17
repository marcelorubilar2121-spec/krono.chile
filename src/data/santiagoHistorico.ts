import type { CollectionMedal, Treasure } from "@/types/game";

/**
 * Medalla de la Trilogía de Casonas Embrujadas de Santiago.
 * Se desbloquea automáticamente al descubrir las 3 casonas patrimoniales embrujadas.
 */
export const TRILOGIA_CASONAS_MEDAL: CollectionMedal = {
  id: "medalla-casonas-historicas-embrujadas",
  nombre: "Medalla de Casonas Históricas Embrujadas y Patrimoniales",
  subtitulo: "Trilogía de Casonas Embrujadas de Santiago",
  descripcion:
    "Distinción otorgada a los cronistas urbanos que han desbloqueado las tres grandes casonas patrimoniales y misteriosas de Santiago: la Casona de Av. República 550, la Casona Dubois y La Casa de los Diez.",
  imagenUrl: "/images/medalla-casonas-embrujadas.svg",
  xpBonus: 500,
  requiredTreasureIds: [
    "casona-dubois-quinta-normal",
    "la-casa-de-los-diez-santiago",
    "casona-av-republica-550",
  ],
};

export const COLLECTION_MEDALS: CollectionMedal[] = [TRILOGIA_CASONAS_MEDAL];

/**
 * Puntos de Interés Específicos (Hitos y Casonas) del mapa de Santiago Histórico.
 */
export const PUNTOS_INTERES_SANTIAGO: Treasure[] = [
  {
    id: "casona-av-republica-550",
    nombre: "Casona de Av. República 550",
    categoria: "Patrimonial Histórico Embrujado",
    rareza: "Legendario",
    epoca: "1923 · Barrio República (Zona Típica), Santiago",
    ubicacionCorta: "Av. República 550, Barrio República",
    descripcionCorta:
      "Palacete de estilo Tudor diseñado en 1923 por Josué Smith Solar. Fue hogar estudiantil de la Universidad de Chile, centro clandestino de la DINA tras 1973 y hoy es una de las casonas más célebres del imaginario embrujado de Santiago.",
    historia:
      "Construida en 1923 por el renombrado arquitecto chileno Josué Smith Solar —creador de hitos como el Club Hípico y el Hotel Carrera—, esta imponente mansión de estilo Tudor cuenta con tres pisos, subterráneo, más de treinta habitaciones y finas terminaciones en madera en el corazón del Barrio República.\n\nA mediados de la década de 1940 pasó a manos de la Universidad de Chile, funcionando durante casi tres décadas como hogar estudiantil para jóvenes llegados de regiones. Tras el golpe de Estado de 1973, el inmueble fue requisado y utilizado por la DINA como centro clandestino de detención y tortura, episodio que marcó de manera indeleble la historia de sus muros y su posterior periodo de abandono y disputas patrimoniales.",
    leyendasUrbanas:
      "Con los años, guardias nocturnos, cuidadores y vecinos del Barrio República han alimentado numerosos relatos paranormales sobre la casona: pasos firmes que recorren pasillos completamente vacíos, sombras deslizándose hacia el subterráneo, susurros y lamentos en la madrugada.\n\nUno de los testimonios más repetidos cuenta que un celador que vigilaba la entrada del primer piso se quedó dormido en su garita y despertó inexplicablemente en una de las habitaciones del tercer piso, preso del pánico, consolidando la fama de República 550 como una de las grandes casas embrujadas de Santiago.",
    libroRecomendado: {
      titulo: "Casas Embrujadas de Chile",
      autor: "César Parra",
      descripcion:
        "Investigación sobre el patrimonio oscuro y las mansiones con actividad anómala del país, donde se explora cómo la memoria trágica y los episodios de dolor histórico persisten en la cultura popular como leyendas de aparecidos.",
    },
    preguntaTrivia:
      "¿Qué destacado arquitecto chileno diseñó en 1923 la Casona de Av. República 550 en estilo Tudor?",
    opciones: [
      "Josué Smith Solar",
      "Joaquín Toesca",
      "Luciano Kulczewski",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 200,
    lat: -33.4526,
    lng: -70.6681,
    esHitoReal: true,
  },
  {
    id: "casona-dubois-quinta-normal",
    nombre: "Casona Dubois",
    categoria: "Patrimonial Histórico Embrujado",
    rareza: "Legendario",
    epoca: "1908–1912 · Av. Mapocho 3790 (esquina Ayuntamiento), Quinta Normal",
    ubicacionCorta: "Av. Mapocho 3790, Quinta Normal",
    descripcionCorta:
      "Joya ecléctica Art Nouveau y neogótica construida entre 1908 y 1912 por el empresario francés Andrés Dubois. Restaurada en 2010 como Centro Cultural, sus grutas volcánicas, su gárgola y el torreón alimentan la fama de la casa más embrujada de Santiago.",
    historia:
      "Construida entre 1908 y 1912 por encargo del ingeniero, empresario y viticultor francés Andrés Dubois (André Dubois), esta residencia es una de las joyas arquitectónicas más singulares del sector poniente de Santiago. Diseñada en estilo ecléctico con fuertes influencias del Art Nouveau y el neogótico francés, la casona destaca por su torreón central, techumbres de fuerte pendiente, vitrales importados y un parque diseñado originalmente con especies exóticas y grutas de piedra volcánica. Tras la muerte de la familia y décadas de abandono y deterioro durante la segunda mitad del siglo XX, el inmueble fue rescatado por la Municipalidad de Quinta Normal y restaurado en 2010 para funcionar como el actual Centro Cultural Casona Dubois.",
    leyendasUrbanas:
      "Durante décadas, mientras permaneció abandonada y cubierta de maleza, la Casona Dubois se ganó la fama de ser la casa más embrujada de Santiago, dando origen a múltiples relatos que persisten hasta hoy:\n\n• La Maldición de la Gárgola y la Infertilidad: Cuenta la leyenda que Andrés Dubois y su esposa, Rose Marie, ansiaban tener un hijo sin éxito. Un brujo o alquimista europeo les recomendó esculpir una gárgola con rostro demoníaco en el jardín frente a la casa para proteger su linaje. Sin embargo, el hijo nació con severas deformidades (o murió al poco nacer, según la versión), lo que llevó a la desesperación a los padres: se dice que Dubois enterró al niño bajo la gárgola, su esposa se quitó la vida en el torreón y el empresario terminó sus días entre los pasillos enloquecido por el dolor.\n\n• La Dama de Blanco en el Torreón: Vecinos de Quinta Normal y guardias del centro cultural han reportado reiteradamente la aparición de una mujer vestida con un vestido largo blanco de época asomada en las ventanas superiores del torreón y caminando por los balcones durante la noche.\n\n• Lamentos de Bebé y Sombras en el Parque: Quienes trabajan en el recinto aseguran escuchar el llanto de un recién nacido resonando en las salas vacías del segundo piso, además de sentir presencias, cambios bruscos de temperatura y sombras que cruzan rápidamente detrás de las grutas de piedra del jardín.",
    libroRecomendado: {
      titulo: "La Casona Dubois: Historia y Leyenda",
      autor: "Pablo Rojas (o Guía Mágica de Santiago de César Parra)",
      descripcion:
        "Recopila tanto los planos y antecedentes reales de la familia francesa Dubois en la antigua Quinta Normal como los testimonios directos de vecinos, restauradores y cronistas urbanos que documentaron los fenómenos paranormales antes y después de su reapertura cultural.",
    },
    preguntaTrivia:
      "Según la leyenda urbana más famosa de la Casona Dubois, ¿qué escultura mandó instalar Andrés Dubois en el jardín para intentar romper su problema de infertilidad?",
    opciones: [
      "Una estatua de mármol de un ángel llorando",
      "Una gárgola andrógina con rostro demoníaco",
      "Una fuente con dos leones de bronce",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 200,
    lat: -33.4285,
    lng: -70.6869,
    esHitoReal: true,
  },
  {
    id: "la-casa-de-los-diez-santiago",
    nombre: "La Casa de los Diez",
    categoria: "Patrimonial Histórico Embrujado",
    rareza: "Legendario",
    epoca: "Siglo XIX · 1916 · Av. Santa Rosa 179 (esquina Tarapacá), Santiago Centro",
    ubicacionCorta: "Av. Santa Rosa 179, Santiago Centro",
    descripcionCorta:
      "Casona colonial transformada en 1916 en el cuartel de la cofradía artística 'Los Diez', liderada por Pedro Prado. Monumento Histórico Nacional desde 1997, su torre neorrománica-bizantina y sus puertas talladas con signos herméticos alimentan leyendas de rituales y apariciones.",
    historia:
      "Esta casona colonial de mediados del siglo XIX se convirtió en 1916 en el cuartel general de \"Los Diez\", una célebre cofradía de artistas, arquitectos, poetas y músicos chilenos liderada por el escritor Pedro Prado. Entre sus integrantes figuraron nombres fundamentales de la cultura nacional como Juan Francisco González, Julio Bertrand Vidal y Armando Donoso. Inspirados por corrientes filosóficas, teosóficas y simbolistas de la época, transformaron la antigua casa de adobe en una obra de arte total: remodelaron sus patios, tallaron puertas de madera con simbología mística y levantaron su icónica torre de estilo neorrománico-bizantino como un refugio contra el materialismo de la ciudad moderna. En 1997 fue declarada Monumento Histórico Nacional.",
    leyendasUrbanas:
      "Debido a su torre medieval, sus puertas talladas con signos herméticos y el carácter reservado de las reuniones del grupo, la Casa de los Diez alimentó numerosas leyendas en el centro de Santiago:\n\n• La Hermandad Secreta y los Rituales en la Torre: Durante décadas, los vecinos creyeron que \"Los Diez\" no eran simples artistas, sino una logia ocultista que realizaba invocaciones y rituales alquímicos en lo alto de la torre a medianoche, asegurando que desde la calle se veían luces extrañas y sombras encapuchadas detrás de los vitrales.\n\n• El Fantasma de Julio Bertrand Vidal: El arquitecto diseñador de la torre murió trágicamente joven en 1918, poco después de iniciar las obras. Según los relatos internos, su espíritu nunca abandonó su creación: cuidadores y visitantes afirman escuchar pasos subiendo la estrecha escalera de caracol de la torre y sentir una presencia observando desde los corredores del segundo patio.\n\n• Los Túneles Subterráneos del Centro: Como ocurre con varias edificaciones coloniales de calle Santa Rosa, la tradición oral sostiene que bajo sus bodegas existen pasadizos ocultos que conectaban con antiguos conventos del casco histórico, donde supuestamente se escuchan ecos y golpes provenientes del subsuelo.",
    libroRecomendado: {
      titulo: "Los Diez",
      autor:
        "Pedro Prado (junto con el estudio histórico La Casa de los Diez: Historia y Arquitectura de Fernando Pérez Oyarzún)",
      descripcion:
        "Los Diez es el texto fundacional escrito por el propio líder de la cofradía en 1915, donde describe en clave poética y simbólica la creación de esta hermandad estética y su misteriosa torre; complementado con el libro de Pérez Oyarzún, permite entender tanto el simbolismo oculto de sus tallados como la historia real de sus habitaciones.",
    },
    preguntaTrivia:
      "¿Quién fue el escritor y líder de la cofradía artística que adquirió y transformó La Casa de los Diez en 1916?",
    opciones: [
      "Vicente Huidobro",
      "Pedro Prado",
      "Benjamín Vicuña Mackenna",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 200,
    lat: -33.4461,
    lng: -70.6462,
    esHitoReal: true,
  },
  {
    id: "calle-londres-santiago",
    nombre: "Calle Londres",
    categoria: "Calle Histórica",
    rareza: "Raro",
    epoca: "1923 · Barrio París-Londres, Santiago Centro",
    ubicacionCorta: "Calle Londres con París, Santiago Centro",
    descripcionCorta:
      "Serpenteante calle adoquinada de aire europeo trazada en 1923 sobre el antiguo huerto del Convento de San Francisco, famosa por sus mansiones neoclásicas y por albergar el sitio de memoria Londres 38.",
    historia:
      "Trazada a partir de 1923 sobre las antiguas huertas vendidas por los padres franciscanos, Calle Londres rompe con el clásico damero recto de Santiago mediante curvas empedradas y fachadas de inspiración europea proyectadas por arquitectos como Alberto Cruz Montt y Ricardo Larraín Bravo.\n\nDeclarado Zona Típica en 1982, el barrio combina cafés bohemios, hoteles patrimoniales y la profunda memoria histórica de Londres 38, convirtiendo cada paso sobre sus adoquines en un viaje por el siglo XX capitalino.",
    preguntaTrivia:
      "¿Sobre qué terreno colonial se trazó el barrio adoquinado de Calle Londres en la década de 1920?",
    opciones: [
      "Sobre las antiguas huertas del Convento de San Francisco",
      "Sobre los antiguos talleres de la Maestranza ferroviaria",
      "Sobre el antiguo hipódromo del Parque Cousiño",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 150,
    lat: -33.4436,
    lng: -70.6494,
    rutaCalle: [
      [-33.443, -70.6498],
      [-33.4436, -70.6494],
      [-33.4443, -70.6487],
    ],
    esHitoReal: true,
  },
  {
    id: "calle-concha-y-toro-santiago",
    nombre: "Calle Concha y Toro",
    categoria: "Calle Histórica",
    rareza: "Raro",
    epoca: "1922 · Barrio Concha y Toro, Santiago Centro",
    ubicacionCorta: "Calle Concha y Toro y Plaza Libertad de Prensa",
    descripcionCorta:
      "Pasaje curvo de adoquines rodeado de palacetes de los años 20 que convergen en la recoleta Plaza Libertad de Prensa, levantado sobre los terrenos del desaparecido palacio de la familia Concha y Toro.",
    historia:
      "Surgido tras el loteo del esplendoroso palacio y parque de Enrique Concha y Toro en la década de 1920, este enclave de calles cortas y curvas fue diseñado como un barrio residencial aristocrático de estilo ecléctico, neogótico y art déco.\n\nSus veredas estrechas y balcones forjados desembocan en la pequeña Plaza Libertad de Prensa y su pileta central, conservando intacta una atmósfera detenida en el tiempo a pasos de la Alameda.",
    preguntaTrivia:
      "¿En qué emblemática plaza de Santiago convergen las calles adoquinadas del Barrio Concha y Toro?",
    opciones: [
      "Plaza Brasil",
      "Plaza Libertad de Prensa",
      "Plaza Baquedano",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 150,
    lat: -33.4444,
    lng: -70.6632,
    rutaCalle: [
      [-33.4438, -70.6635],
      [-33.4444, -70.6632],
      [-33.4451, -70.6629],
    ],
    esHitoReal: true,
  },
  {
    id: "calle-nueva-york-santiago",
    nombre: "Calle Nueva York",
    categoria: "Calle Histórica",
    rareza: "Raro",
    epoca: "1917 · Barrio La Bolsa, Santiago Centro",
    ubicacionCorta: "Calle Nueva York y La Bolsa, Santiago Centro",
    descripcionCorta:
      "Epicentro histórico de las finanzas chilenas: aquí se alzan el edificio renacentista francés de la Bolsa de Comercio (1917), el pionero Edificio Ariztía y el majestuoso Club de la Unión.",
    historia:
      "Bautizada como homenaje a la metrópoli financiera estadounidense, Calle Nueva York conforma junto a calle La Bolsa el corazón bursátil y arquitectónico de principios del siglo XX en Santiago. Inaugurada en 1917 bajo el diseño de Emilio Jecquier, la Bolsa de Comercio de Santiago domina la esquina con su torre reloj y cúpula.\n\nFrente a ella se eleva el Edificio Ariztía —considerado el primer rascacielos moderno de Chile en 1921— junto a tradicionales cafés y pasajes peatonales que siguen latiendo al ritmo del casco antiguo.",
    preguntaTrivia:
      "¿Qué icónico hito arquitectónico de 1917 preside la intersección de Calle Nueva York con La Bolsa?",
    opciones: [
      "El Palacio de Tribunales de Justicia",
      "La Bolsa de Comercio de Santiago",
      "El Teatro Municipal de Santiago",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 150,
    lat: -33.4416,
    lng: -70.6512,
    rutaCalle: [
      [-33.4411, -70.6514],
      [-33.4416, -70.6512],
      [-33.4422, -70.651],
    ],
    esHitoReal: true,
  },
  {
    id: "tunel-matucana-santiago",
    nombre: "Túnel Matucana",
    categoria: "Túnel Patrimonial",
    rareza: "Legendario",
    epoca: "1944 · Av. Matucana y Parque Quinta Normal, Santiago",
    ubicacionCorta: "Portal Norte · Matucana / Quinta Normal",
    descripcionCorta:
      "Galería ferroviaria subterránea de más de 2,3 kilómetros inaugurada en 1944 bajo Avenida Matucana y el Parque Quinta Normal. Su operación nocturna de trenes de carga alimenta relatos de vibraciones misteriosas y 'trenes fantasma' bajo la ciudad.",
    historia:
      "Proyectado en la década de 1930 e inaugurado oficialmente en 1944, el Túnel Matucana fue construido para eliminar el peligroso paso a nivel de los trenes que cruzaban la superficie de Avenida Matucana.\n\nCon más de 2,3 kilómetros de extensión, conecta de forma subterránea la Estación Central con la antigua Estación Yungay pasando bajo la USACH, el Parque Quinta Normal y el Internado Nacional Barros Arana (INBA). Su arquitectura de hormigón armado y respiraderos ocultos constituye una de las mayores obras de ingeniería ferroviaria urbana del siglo XX en Santiago.",
    leyendasUrbanas:
      "Quienes caminan de noche cerca del Parque Quinta Normal y calle Patricio Lynch aseguran sentir un rugido grave bajo el asfalto cuando no circula ningún vehículo en superficie. Como el túnel sigue siendo usado de madrugada por trenes de carga, nació el mito urbano del 'tren fantasma de Matucana' y las sombras que se asoman por sus antiguos respiraderos enrejados.",
    libroRecomendado: {
      titulo:
        "El patrimonio arquitectónico industrial en torno al ex ferrocarril de circunvalación de Santiago",
      autor:
        "Marcela Pizzi, María Paz Valenzuela y Juan Benavides (junto a Historia del Ferrocarril en Chile de Ian Thomson y Dietrich Angerstein)",
      descripcion:
        "Estudio fundamental de la FAU Universidad de Chile sobre el eje ferroviario Estación Central–Estación Yungay a lo largo de Avenida Matucana y las obras de ingeniería que soterraron la vía bajo Quinta Normal; complementado con la clásica historia ferroviaria de Thomson y Angerstein.",
    },
    medallaValentia: {
      id: "medalla-valentia-tunel-matucana",
      nombre: "Medalla de Valentía · Túnel Matucana",
      subtitulo: "Explorador de Túneles Patrimoniales",
      descripcion:
        "Otorgada por el coraje de rastrear y desbloquear los secretos subterráneos del histórico Túnel Ferroviario Matucana (1944).",
      imagenUrl: "/images/medalla-valentia-tunel.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿Con qué objetivo urbano se inauguró en 1944 el Túnel Matucana bajo el Parque Quinta Normal?",
    opciones: [
      "Soterrar el paso ferroviario entre Estación Central y Estación Yungay",
      "Conectar mediante metro eléctrico el Cerro Santa Lucía con Providencia",
      "Construir un refugio antiaéreo subterráneo para el casco histórico",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 220,
    lat: -33.4386,
    lng: -70.6811,
    esHitoReal: true,
  },
  {
    id: "tunel-el-tinoco-cajon-del-maipo",
    nombre: "Túnel El Tinoco",
    categoria: "Túnel Patrimonial",
    rareza: "Legendario",
    epoca: "1911–1914 · Monumento Histórico · Cajón del Maipo, RM",
    ubicacionCorta: "Camino El Volcán · San José de Maipo",
    descripcionCorta:
      "Excavado directamente en la roca cordillerana entre 1911 y 1914 para el antiguo Ferrocarril Militar de Puente Alto a El Volcán. Declarado Monumento Histórico en 1991, su oscuridad absoluta y la animita de 'El Willy' ponen a prueba la valentía de cada explorador.",
    historia:
      "Construido entre 1911 y 1914 por ingenieros militares chilenos, el Túnel El Tinoco se extiende por más de 500 metros perforando la roca viva de la cordillera en el Cajón del Maipo para permitir el paso del histórico Ferrocarril Militar de Puente Alto a El Volcán.\n\nTras el cierre definitivo de la vía férrea en 1985, el túnel fue declarado Monumento Histórico Nacional en 1991. Sus portales de albañilería de piedra y su interior en completa penumbra lo convierten en el túnel patrimonial más célebre de la Región Metropolitana.",
    leyendasUrbanas:
      "Cruzar a pie los cientos de metros en total oscuridad del Túnel El Tinoco es considerado un rito de valentía entre los exploradores de Santiago. Junto a su acceso se levanta la conocida animita de 'El Willy', y numerosos visitantes relatan descensos bruscos de temperatura, ecos de antiguos silbatos de locomotora y voces susurradas en el tramo central donde no entra un solo rayo de sol.",
    medallaValentia: {
      id: "medalla-valentia-tunel-el-tinoco",
      nombre: "Medalla de Valentía · Túnel El Tinoco",
      subtitulo: "Explorador de Túneles Patrimoniales",
      descripcion:
        "Distinción al valor entregada por adentrarse en la historia y la oscuridad del Monumento Histórico Túnel El Tinoco (1914).",
      imagenUrl: "/images/medalla-valentia-tunel.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿Para qué histórica línea ferroviaria fue excavado en roca viva el Túnel El Tinoco entre 1911 y 1914?",
    opciones: [
      "El Ferrocarril Militar de Puente Alto a El Volcán",
      "El Ferrocarril Transandino hacia Mendoza",
      "El Ramal de Cartagena hacia la costa central",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 250,
    lat: -33.7428,
    lng: -70.2886,
    esHitoReal: true,
  },
  {
    id: "bovedas-subterraneas-barrio-yungay",
    nombre: "Bóvedas Subterráneas de Barrio Yungay",
    categoria: "Túnel Patrimonial",
    rareza: "Raro",
    epoca: "Fines del Siglo XIX · Sector Erasmo Escala, Santiago",
    ubicacionCorta: "Barrio Yungay · Santiago Centro",
    descripcionCorta:
      "Antiguas galerías y bóvedas de ladrillo del siglo XIX ocultas bajo las veredas del histórico Barrio Yungay. Descubiertas durante excavaciones urbanas, revelan la red subterránea olvidada del Santiago decimonónico.",
    historia:
      "Bajo las calles patrimoniales del Barrio Yungay sobreviven tramos de antiguas bóvedas de ladrillo cocido y galerías hidráulicas construidas a fines del siglo XIX como parte de la primera infraestructura subterránea moderna de Santiago.\n\nSacadas a la luz en excavaciones urbanas recientes en el entorno de calle Erasmo Escala, estas estructuras de arcos de medio punto dan testimonio del oficio de los albañiles decimonónicos y de las capas ocultas que yacen bajo el casco antiguo capitalino.",
    leyendasUrbanas:
      "La existencia real de estas bóvedas de ladrillo alimentó durante generaciones el mito de los túneles secretos que supuestamente unían viejas casonas, conventos e iglesias del centro poniente de Santiago, utilizados para escapar durante convulsiones políticas o resguardar tesoros coloniales.",
    libroRecomendado: {
      titulo:
        "Santiago subterráneo: Los túneles, pasadizos y leyendas ocultas bajo la ciudad invisible",
      autor: "Daniela Améstica (Editorial Planeta)",
      descripcion:
        "Incluye un capítulo dedicado al Barrio Yungay y recorre la ciudad invisible bajo el centro y poniente de Santiago: bóvedas de ladrillo del siglo XIX como la preservada bajo el piso vidriado del CESFAM Erasmo Escala, antiguos ductos sanitarios, sótanos patrimoniales y los mitos urbanos que inspiraron.",
    },
    medallaValentia: {
      id: "medalla-valentia-bovedas-yungay",
      nombre: "Medalla de Valentía · Bóvedas de Yungay",
      subtitulo: "Explorador de Túneles Patrimoniales",
      descripcion:
        "Otorgada al valiente explorador que descubrió las bóvedas subterráneas decimonónicas ocultas bajo el Barrio Yungay.",
      imagenUrl: "/images/medalla-valentia-tunel.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿De qué época datan las bóvedas y galerías subterráneas de ladrillo descubiertas en el sector de Barrio Yungay?",
    opciones: [
      "De fines del siglo XIX",
      "De la época incaica del siglo XV",
      "De la construcción del Metro en 1975",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 180,
    lat: -33.4439,
    lng: -70.6742,
    esHitoReal: true,
  },
  {
    id: "tunel-estacion-buin",
    nombre: "Túnel de la Estación Buin",
    categoria: "Túnel Patrimonial",
    rareza: "Legendario",
    epoca: "1859 · Hallado en 1935 y 1968 · Estación Buin, RM",
    ubicacionCorta: "Estación Buin · Línea Longitudinal Sur, Buin",
    descripcionCorta:
      "Túnel histórico descubierto bajo la Estación Buin durante obras ferroviarias en 1968: peldaños de fierro descienden a una nave subterránea de 10 × 5 metros con una piedra al centro y un segundo túnel colapsado.",
    historia:
      "La Estación Buin, ubicada en la comuna de Buin (Región Metropolitana) y parte de la línea Longitudinal Sur inaugurada alrededor de 1859, resguarda bajo sus patios un enigmático vestigio del desarrollo ferroviario de los siglos XIX y XX.\n\nDurante las obras de modernización de la estación en 1935, al remover tierra en los patios se encontró una abertura que entonces se creyó una simple noria y volvió a cubrirse. Sin embargo, en 1968, nuevas excavaciones ferroviarias destaparon nuevamente la estructura y revelaron que no era una noria, sino un túnel descendente equipado con peldaños de fierro.\n\nEl pasaje conduce a una nave subterránea de aproximadamente 10 metros por 5 metros con una piedra en el centro, desde donde nace un segundo túnel hoy inaccesible debido a su colapso. Actualmente no existen registros de acceso habilitado al público: todo lo documentado proviene de aquellos hallazgos ferroviarios.",
    leyendasUrbanas:
      "Aunque el túnel descubierto en 1968 bajo la Estación Buin no posee una leyenda documentada propia, la tradición oral de la comuna lo entrelaza con el célebre «Túnel de Santa Rita», un pasadizo mítico que supuestamente conectaba la Viña Santa Rita con la estación de trenes:\n\n• Ruta secreta de patriotas: Se cuenta que desde la época colonial e independentista, patriotas —o miembros del ejército realista— escapaban por este túnel desde la casa patronal de la familia Jaraquemada hacia la estación.\n• Criaturas y presencias sobrenaturales: Quienes se atrevían a descender relataban escuchar ruidos demoníacos y encontrarse con vampiros, arañas gigantes y otras entidades que custodiaban el paso.\n• El viaje imposible: Según el relato popular, un grupo de jóvenes ingresó al túnel y desembocó inesperadamente frente a una playa luminosa donde peces espada luchaban contra tiburones y aves mitológicas lanzaban fuego. Aterrados, huyeron y sellaron la boca con una gran piedra.\n• Entrada perdida: Desde aquel episodio, el acceso al pasadizo jamás volvió a encontrarse y su existencia física quedó suspendida en el terreno de lo legendario.",
    datosExplorador: [
      {
        etiqueta: "Ubicación y contexto",
        valor:
          "Estación Buin, comuna de Buin (RM), línea Longitudinal Sur (~1859).",
      },
      {
        etiqueta: "Estructura documentada (1968)",
        valor:
          "Túnel con peldaños de fierro, cámara subterránea de ~10 × 5 m con una piedra central y segundo túnel colapsado.",
      },
      {
        etiqueta: "¿Se puede visitar?",
        valor:
          "No es accesible al público; no cuenta con habilitación turística o patrimonial oficial.",
      },
    ],
    medallaValentia: {
      id: "medalla-valentia-tunel-estacion-buin",
      nombre: "Medalla de Valentía · Túnel de la Estación Buin",
      subtitulo: "Explorador de Túneles Patrimoniales",
      descripcion:
        "Otorgada al explorador que descubrió la cámara subterránea de 1968 bajo la Estación Buin y desafió la leyenda del mítico Túnel de Santa Rita.",
      imagenUrl: "/images/medalla-valentia-tunel.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿Qué revelaron las excavaciones ferroviarias de 1968 al volver a destapar la estructura que en 1935 se había creído una noria bajo la Estación Buin?",
    opciones: [
      "Un túnel con peldaños de fierro que desciende a una nave subterránea de 10 × 5 m y a un segundo túnel colapsado",
      "Una galería turística iluminada abierta permanentemente hacia la Viña Santa Rita",
      "Un acueducto superficial construido a fines del siglo XX para el riego agrícola",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 220,
    lat: -33.734179,
    lng: -70.72865,
    esHitoReal: true,
  },
  {
    id: "tuneles-jesuitas-buin-alto-jahuel",
    nombre: "Túneles Jesuitas de Buin (Hacienda Maipo / Alto Jahuel)",
    categoria: "Túnel Patrimonial",
    rareza: "Legendario",
    epoca: "Siglos XVII–XVIII · Expulsión de 1767 · Alto Jahuel, Buin",
    ubicacionCorta:
      "Sector Alto Jahuel / Camino Padre Hurtado, Buin, Región Metropolitana",
    descripcionCorta:
      "Antiguas bodegas y galerías subterráneas de cal y ladrillo levantadas por la Compañía de Jesús en el valle del Maipo antes de 1767, refugio de los 120 patriotas en 1814 y epicentro de leyendas de tesoros tapiados y cánticos bajo tierra.",
    historia:
      "Durante los siglos XVII y XVIII, la Compañía de Jesús administró extensas haciendas agrícolas y vitivinícolas en el valle del Maipo —incluyendo los terrenos de lo que hoy es Buin y Alto Jahuel—, desarrollando avanzadas obras de ingeniería hidráulica, bodegas subterráneas de cal y ladrillo y canales de regadío. Tras la expulsión de los jesuitas del Imperio Español en 1767 ordenada por el rey Carlos III, muchas de estas construcciones subterráneas quedaron abandonadas, selladas o integradas a las casonas patronales del siglo XIX. Más tarde, durante las guerras de la Independencia de Chile (especialmente tras el Desastre de Rancagua en 1814), las bodegas y galerías subterráneas de esta zona sirvieron como refugio real para los 120 patriotas comandados por Bernardo O'Higgins y escondite de armas y provisiones frente a las tropas realistas.",
    leyendasUrbanas:
      "En toda la comuna de Buin y sus alrededores circula una de las tradiciones orales más arraigadas del valle del Maipo respecto a esta red subterránea:\n\n• La Red Secreta del Valle del Maipo: La leyenda local asegura que los túneles construidos por los jesuitas no eran simples bodegas, sino una gigantesca red de pasadizos secretos que conectaban las antiguas iglesias y casonas de Buin con Alto Jahuel, Calera de Tango e incluso con los túneles coloniales del centro de Santiago, permitiendo trasladar tesoros y escapar sin ser vistos.\n• El Tesoro Oculto de la Expulsión: Se cuenta que, al recibir la orden de expulsión en 1767, los sacerdotes tapiaron cámaras ocultas en lo profundo de las galerías con cálices de oro, monedas coloniales y documentos antiguos, protegiendo las entradas con derrumbes controlados y trampas que causaron la desaparición de quienes intentaron saquearlos en el siglo XIX.\n• Procesiones y Cánticos bajo Tierra: Vecinos de las antiguas parcelas y trabajadores nocturnos de las viñas y casonas cercanas afirman haber escuchado ecos de rezos en latín, pasos arrastrados y el tintineo de campanas provenientes desde el subsuelo durante las noches de invierno o antes de los temblores.",
    libroRecomendado: {
      titulo: "Los Jesuitas en Chile Colonial",
      autor: "Walter Hanisch (complementado con Mitos y Leyendas de Chile de Oreste Plath)",
      descripcion:
        "La obra de Hanisch detalla con rigor histórico las haciendas, bodegas y obras de ingeniería que la Compañía de Jesús levantó en el valle del Maipo antes de 1767, mientras que Oreste Plath recoge los mitos populares chilenos sobre los tesoros enterrados y pasadizos subterráneos atribuidos a los jesuitas.",
    },
    medallaValentia: {
      id: "medalla-valentia-tuneles-jesuitas-buin",
      nombre: "Medalla de Valentía · Túneles Jesuitas de Buin",
      subtitulo: "Explorador de Túneles Patrimoniales",
      descripcion:
        "Distinción al valor entregada por explorar las históricas galerías subterráneas de la Hacienda Maipo en Alto Jahuel y desafiar las leyendas de la expulsión jesuita de 1767.",
      imagenUrl: "/images/medalla-valentia-tunel.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿En qué año se produjo la expulsión de los jesuitas del Imperio Español, hecho histórico que dio origen a las leyendas sobre sus túneles y tesoros ocultos en Buin?",
    opciones: ["1810", "1767", "1891"],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.7294,
    lng: -70.6686,
    esHitoReal: true,
  },
  {
    id: "estadio-nacional-mundial-1962",
    nombre: "Mundial de Fútbol 1962 · Estadio Nacional",
    categoria: "Competencias Históricas",
    rareza: "Legendario",
    epoca: "Mayo–Junio de 1962 · Av. Grecia 2001, Ñuñoa, Santiago",
    ubicacionCorta: "Estadio Nacional Julio Martínez Prádanos, Ñuñoa",
    descripcionCorta:
      "Escenario central de la Copa Mundial de la FIFA 1962: organizado apenas dos años después del gran terremoto de Valdivia, aquí Chile logró un histórico tercer lugar y Brasil conquistó su bicampeonato mundial.",
    historia:
      "Inaugurado en 1938 en Ñuñoa, el Estadio Nacional fue el corazón de la Copa Mundial de Fútbol de 1962, una gesta organizativa que parecía imposible tras el catastrófico terremoto de Valdivia de 1960. Impulsado por el dirigente Carlos Dittborn —fallecido un mes antes del torneo—, Chile sacó adelante el certamen bajo la consigna «Porque nada tenemos, lo haremos todo».\n\nSobre este césped se disputaron partidos inolvidables como la intensa «Batalla de Santiago» entre Chile e Italia, la semifinal contra Brasil y el duelo por el tercer puesto ante Yugoslavia el 16 de junio de 1962, cuando Eladio Rojas anotó al minuto 90 el gol que desató la euforia de más de 66.000 hinchas y selló la mejor participación chilena en la historia de los mundiales. Al día siguiente, Brasil derrotó 3-1 a Checoslovaquia y levantó su segunda Copa Jules Rimet.",
    datoCurioso:
      "El Estadio Nacional albergó 10 partidos del Mundial de 1962, incluida la inauguración, una semifinal, el tercer lugar y la gran final; además, el torneo dio origen al célebre himno «El Rock del Mundial» de Los Ramblers.",
    datosExplorador: [
      {
        etiqueta: "Hito deportivo",
        valor: "3.er lugar histórico de la Selección Chilena (16 de junio de 1962).",
      },
      {
        etiqueta: "Campeón en esta sede",
        valor: "Brasil (3-1 ante Checoslovaquia, 17 de junio de 1962).",
      },
    ],
    preguntaTrivia:
      "¿Qué célebre frase pronunció el dirigente Carlos Dittborn para defender la candidatura de Chile como sede del Mundial de 1962?",
    opciones: [
      "«Porque nada tenemos, lo haremos todo»",
      "«El fútbol nace donde termina la cordillera»",
      "«De norte a sur, un solo estadio»",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 250,
    lat: -33.4645,
    lng: -70.6107,
    esHitoReal: true,
  },
  {
    id: "club-hipico-el-ensayo-1873",
    nombre: "Clásico El Ensayo · Club Hípico de Santiago",
    categoria: "Competencias Históricas",
    rareza: "Legendario",
    epoca: "Desde 1873 · Av. Blanco Encalada 2540, Santiago",
    ubicacionCorta: "Club Hípico de Santiago, Av. Blanco Encalada 2540",
    descripcionCorta:
      "Hogar de «El Ensayo», la competencia hípica clásica ininterrumpida más antigua de Sudamérica (corrida desde 1873), en el histórico recinto diseñado por Josué Smith Solar frente a la cordillera.",
    historia:
      "Fundado en 1869 e inaugurado en 1870, el Club Hípico de Santiago se convirtió rápidamente en uno de los grandes centros sociales y deportivos del Chile decimonónico. En 1873 instauró su carrera cumbre: «El Ensayo», sobre 2.400 metros en pista de césped, prueba que se ha disputado de manera ininterrumpida durante más de siglo y medio, convirtiéndose en el clásico hípico vigente más antiguo de Sudamérica y uno de los más longevos del continente.\n\nSu imponente edificio principal de estilo neoclásico francés, reconstruido a comienzos de la década de 1920 por el arquitecto Josué Smith Solar, presenció hazañas de caballos míticos como Wolf —ganador de la Triple Corona Nacional en 1990— y jornadas multitudinarias que forman parte del patrimonio vivo de Santiago.",
    datoCurioso:
      "El Ensayo es la primera gran joya de la Triple Corona Nacional chilena y jamás se ha suspendido por completo desde su primera edición en 1873, manteniéndose incluso en años de crisis y terremotos.",
    datosExplorador: [
      {
        etiqueta: "Primera edición",
        valor: "1873 (clásico hípico ininterrumpido más antiguo de Sudamérica).",
      },
      {
        etiqueta: "Distancia oficial",
        valor: "2.400 metros en pista de césped.",
      },
    ],
    preguntaTrivia:
      "¿Desde qué año se disputa de forma ininterrumpida el clásico «El Ensayo» en el Club Hípico de Santiago?",
    opciones: ["1910", "1873", "1938"],
    respuestaCorrecta: 1,
    xpRecompensa: 220,
    lat: -33.4589,
    lng: -70.6656,
    esHitoReal: true,
  },
  {
    id: "vuelta-ciclista-chile-1976",
    nombre: "Vuelta Ciclista de Chile · Circuito Parque O'Higgins",
    categoria: "Competencias Históricas",
    rareza: "Raro",
    epoca: "Desde 1976 · Elipse del Parque O'Higgins, Santiago",
    ubicacionCorta: "Elipse del Parque O'Higgins, Santiago Centro",
    descripcionCorta:
      "Meta y circuito emblemático de la histórica Vuelta Ciclista de Chile creada en 1976, la carrera por etapas más popular del país, donde multitudes vibraron con definiciones al sprint.",
    historia:
      "Nacida en octubre de 1976, la Vuelta Ciclista de Chile transformó las carreteras del país en una fiesta popular que convocaba a cientos de miles de personas al borde de la ruta para alentar al pelotón nacional e internacional.\n\nDurante décadas, sus etapas finales y circuitos urbanos decisivos en torno a la Elipse del Parque O'Higgins y la Alameda congregaron a multitudes en Santiago, consagrando a figuras legendarias del ciclismo chileno como Roberto «Pindinga» Muñoz, Fernando Vera, Luis Fernando Sepúlveda y Marco Arriagada, y dejando una huella imborrable en la memoria deportiva urbana.",
    datoCurioso:
      "En su apogeo durante los años 80 y 90, la Vuelta Ciclista de Chile paralizaba pueblos enteros a su paso y era transmitida en directo por radio y televisión de punta a punta del país.",
    datosExplorador: [
      {
        etiqueta: "Año inaugural",
        valor: "Octubre de 1976 (primera edición de la Vuelta a Chile).",
      },
      {
        etiqueta: "Escenario capitalino",
        valor: "Circuito final en la Elipse del Parque O'Higgins y Alameda.",
      },
    ],
    preguntaTrivia:
      "¿En qué año se celebró la primera edición de la histórica Vuelta Ciclista de Chile?",
    opciones: ["1976", "1954", "1992"],
    respuestaCorrecta: 0,
    xpRecompensa: 180,
    lat: -33.4631,
    lng: -70.6602,
    esHitoReal: true,
  },
  {
    id: "kilometro-lanzado-1931",
    nombre: "Kilómetro Lanzado (28 de Junio de 1931)",
    categoria: "Competencias Históricas",
    rareza: "Legendario",
    epoca: "28 de junio de 1931 · Paradero 41 de Gran Avenida, San Bernardo / El Bosque",
    ubicacionCorta: "Gran Avenida (Paradero 41), San Bernardo / El Bosque",
    descripcionCorta:
      "Prueba oficial de velocidad pura disputada el 28 de junio de 1931 en la recta de Gran Avenida, donde se batieron récords sudamericanos.",
    historia:
      "El domingo 28 de junio de 1931, el Automóvil Club de Chile organizó en la recta pavimentada del camino a San Bernardo (altura Paradero 41 de Gran Avenida) la histórica prueba del Kilómetro Lanzado. Pioneros como Lorenzo Varoli y bólidos de los años 20 y 30 alcanzaron velocidades récord para Sudamérica ante miles de espectadores apostados en las chacras que rodeaban la vía.",
    leyendasUrbanas:
      "Quienes transitan de madrugada por la recta del 41 aseguran que, en ciertas noches de junio, el silencio de la avenida se rompe con el zumbido metálico de un escape libre de los años 30 y el destello de faros amarillos cruzando el tramo cronometrado en cuestión de segundos.",
    museoRecomendado: {
      nombre: "Museo Jedimar",
      ubicacion: "San Francisco de Borja 1240, Estación Central, Santiago",
      descripcion:
        "Colección patrimonial de automóviles antiguos y de competición de los años 20 y 30, ideal para conocer de cerca los bólidos de la época del Kilómetro Lanzado.",
    },
    fuentesYMemoria: [
      "Museo Jedimar (Santiago) – Colección de automóviles antiguos y de competición de los años 20 y 30.",
      "Revista Los Sports (Editorial Zig-Zag) y prensa de época (El Mercurio / La Nación, junio de 1931) – Hemeroteca de la Biblioteca Nacional de Chile.",
      "Archivos Históricos del Automóvil Club de Chile (ACCHI) – Registros del Kilómetro Lanzado.",
    ],
    datosExplorador: [
      {
        etiqueta: "Comuna",
        valor: "San Bernardo / El Bosque (recta Paradero 41 de Gran Avenida).",
      },
      {
        etiqueta: "Organizador",
        valor: "Automóvil Club de Chile (ACCHI) · 28 de junio de 1931.",
      },
    ],
    preguntaTrivia:
      "¿En qué fecha exacta se disputó la histórica prueba del Kilómetro Lanzado en Gran Avenida?",
    opciones: [
      "18 de septiembre de 1925",
      "28 de junio de 1931",
      "12 de octubre de 1945",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.5828,
    lng: -70.6845,
    esHitoReal: true,
  },
  {
    id: "bandido-jose-miguel-neira-maipo",
    nombre: "José Miguel Neira · Bandolero y Guerrillero del Maipo",
    categoria: "Bandidos Históricos",
    rareza: "Legendario",
    epoca: "1815–1817 · Antiguo Camino Real al Sur, San Bernardo / Valle del Maipo",
    ubicacionCorta: "Camino Real al Sur · San Bernardo, Valle del Maipo",
    descripcionCorta:
      "Célebre bandolero del valle central reclutado por Manuel Rodríguez durante la Reconquista: asaltaba convoyes realistas en los caminos del Maipo antes de caer ante sus propios perseguidores en 1817.",
    historia:
      "José Miguel Neira fue uno de los bandidos más temidos y complejos de la historia de Chile. Activo en los caminos rurales entre Santiago, el río Maipo y Colchagua hacia 1815, encabezaba una partida de jinetes que conocía cada quebrada, vado y atajo del antiguo Camino Real al Sur.\n\nDurante la Reconquista española, Manuel Rodríguez logró reclutarlo para la causa patriota, transformando a su banda en una guerrilla irregular destinada a hostigar a las tropas realistas y desviar la atención de los talaveras antes del cruce del Ejército de los Andes. Sin embargo, tras el triunfo de Chacabuco en 1817, sus constantes asaltos a haciendas y su indisciplina llevaron a las propias autoridades patriotas a capturarlo y fusilarlo en Talca, sellando su paso a la crónica roja y la leyenda popular.",
    leyendasUrbanas:
      "En los antiguos fundos entre San Bernardo y el río Maipo, los viajeros relataban que en noches de viento sur aún se escuchaba el galope apresurado de la montonera de Neira cruzando los callejones oscuros, dejando tras de sí un rastro rojizo en la neblina del camino.",
    libroRecomendado: {
      titulo: "El bandido Neira",
      autor: "René León Echaiz",
      descripcion:
        "Clásica novela histórica y obra de investigación publicada originalmente en 1965 por el historiador chileno René León Echaiz. Narra con rigor y pulso literario la vida real de José Miguel Neira, desde su fama como temido salteador en los caminos rurales del valle central hasta su alianza con Manuel Rodríguez y la causa patriota durante la Reconquista, culminando en su trágico final.",
    },
    datosExplorador: [
      {
        etiqueta: "Actividad histórica",
        valor: "Bandolero rural y guerrillero patriota (1815–1817).",
      },
      {
        etiqueta: "Vínculo clave",
        valor: "Reclutado por Manuel Rodríguez para hostigar a los realistas.",
      },
    ],
    lupaInvestigacion: {
      id: "lupa-investigacion-jose-miguel-neira",
      nombre: "Lupa de Investigación · Expediente José Miguel Neira",
      subtitulo: "Premio a la Investigación Histórica · Bandidos Históricos",
      descripcion:
        "Otorgada al cronista que rastreó la mancha roja del antiguo Camino Real del Maipo y documentó la doble vida de José Miguel Neira entre el bandidaje rural y las guerrillas de la Independencia.",
      imagenUrl: "/images/lupa-investigacion-historica.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿Qué célebre prócer y guerrillero patriota reclutó al bandolero José Miguel Neira durante la Reconquista para hostigar a las fuerzas realistas?",
    opciones: [
      "Manuel Rodríguez",
      "José Miguel Carrera",
      "Ramón Freire",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 230,
    lat: -33.5985,
    lng: -70.6975,
    esHitoReal: true,
  },
  {
    id: "bandido-emilio-dubois-santiago",
    nombre: "Emilio Dubois · El Bandido Justiciero de 1906",
    categoria: "Bandidos Históricos",
    rareza: "Legendario",
    epoca: "1905–1907 · Barrio San Diego / Santiago Centro",
    ubicacionCorta: "Entorno Calle San Diego / Arturo Prat, Santiago Centro",
    descripcionCorta:
      "Émile Murgier —conocido como Emilio Dubois— conmocionó al Chile de comienzos del siglo XX con sus ataques a prestamistas y comerciantes adinerados en Santiago y Valparaíso, convirtiéndose tras su fusilamiento en leyenda popular.",
    historia:
      "De origen francés y nombre real Émile Murgier, Emilio Dubois protagonizó uno de los casos policiales más célebres de la Belle Époque chilena entre 1905 y 1906. Elegante, esquivo y meticuloso, actuó entre Santiago y Valparaíso atacando principalmente a prestamistas y empresarios acomodados, lo que pronto lo convirtió en un personaje rodeado de temor y fascinación en la prensa de la época.\n\nCapturado en junio de 1906 tras un intento fallido de asalto y sometido a un mediático proceso judicial, fue fusilado en Valparaíso el 26 de marzo de 1907. Pese a sus crímenes comprobados, el imaginario popular lo transformó en una especie de «Robin Hood» oscuro y su tumba dio origen a una de las animitas más famosas de Chile.",
    leyendasUrbanas:
      "La prensa sensacionalista de 1906 aseguraba que Dubois dominaba el disfraz y desaparecía entre los pasajes nocturnos de Santiago Centro sin dejar huellas, lo que llevó a la policía a redoblar las rondas en los barrios de prestamistas cada vez que caía la niebla.",
    libroRecomendado: {
      titulo: "La vida privada de Emile Dubois",
      autor: "Patricio Manns",
      descripcion:
        "Célebre novela histórica chilena que reconstruye el misterio en torno a Émile Dubois a comienzos del siglo XX, explorando su doble rostro entre criminal meticuloso y «ángel vengador» popular (junto a clásicos complementarios como «Todas esas muertes» de Carlos Droguett).",
    },
    datosExplorador: [
      {
        etiqueta: "Nombre real",
        valor: "Émile Murgier (nacido en Francia, fusilado en 1907).",
      },
      {
        etiqueta: "Archivo policial",
        valor: "Uno de los casos criminales más mediáticos del siglo XX en Chile.",
      },
    ],
    lupaInvestigacion: {
      id: "lupa-investigacion-emilio-dubois",
      nombre: "Lupa de Investigación · Caso Emilio Dubois",
      subtitulo: "Premio a la Investigación Histórica · Bandidos Históricos",
      descripcion:
        "Entregada por esclarecer el expediente histórico de Émile Murgier (Emilio Dubois) y distinguir los hechos judiciales de 1906 frente al mito urbano del bandido justiciero.",
      imagenUrl: "/images/lupa-investigacion-historica.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿Cuál era el verdadero apellido de nacimiento del célebre bandido francés conocido en Chile como Emilio Dubois?",
    opciones: ["Murgier", "Lafayette", "Dumont"],
    respuestaCorrecta: 0,
    xpRecompensa: 240,
    lat: -33.4486,
    lng: -70.6483,
    esHitoReal: true,
  },
  {
    id: "bandido-pancho-falcato-mapocho",
    nombre: "Pancho Falcato · El Forajido del Mapocho",
    categoria: "Bandidos Históricos",
    rareza: "Raro",
    epoca: "Siglo XIX · Ribera del Mapocho y Puente Cal y Canto, Santiago",
    ubicacionCorta: "Ribera del Río Mapocho / Sector Cal y Canto, Santiago",
    descripcionCorta:
      "Astuto salteador decimonónico inmortalizado en la Lira Popular y las crónicas de Santiago: famoso por sus disfraces, fugas inverosímiles y emboscadas junto a los accesos del río Mapocho.",
    historia:
      "Francisco «Pancho» Falcato encarna la figura clásica del bandido picaresco del Chile del siglo XIX. Activo en los caminos rurales que convergían hacia las chinganas, mercados y puentes de la ribera del Mapocho, se volvió célebre no solo por sus asaltos a diligencias y hacendados, sino por su habilidad para burlar a las patrullas mediante disfraces, nombres falsos y escapes cinematográficos.\n\nSus andanzas fueron cantadas durante décadas en pliegos de la Lira Popular, folletines y crónicas literarias —incluyendo relatos de autores chilenos que recogieron la tradición oral del bajo pueblo—, fijando su nombre en la memoria urbana de Santiago.",
    leyendasUrbanas:
      "Los versos populares contaban que Falcato cruzaba los tajamares del Mapocho disfrazado de fraile o mercader para mezclarse entre los propios guardias que repartían carteles con su recompensa.",
    libroRecomendado: {
      titulo: "Astucias de Pancho Falcato: el más famoso de los bandidos de América",
      autor: "Francisco Ulloa C.",
      descripcion:
        "Obra clásica de 1884 escrita por quien fue director de la Penitenciaría y conoció personalmente a Francisco Rojas Falcato. Conservada en Memoria Chilena, recoge sus fugas, disfraces y ardides contra las autoridades del siglo XIX.",
    },
    datosExplorador: [
      {
        etiqueta: "Difusión histórica",
        valor: "Inmortalizado en hojas de la Lira Popular y crónicas del siglo XIX.",
      },
      {
        etiqueta: "Sello característico",
        valor: "Fugas, disfraces y emboscadas en los accesos al Mapocho.",
      },
    ],
    lupaInvestigacion: {
      id: "lupa-investigacion-pancho-falcato",
      nombre: "Lupa de Investigación · Crónica de Pancho Falcato",
      subtitulo: "Premio a la Investigación Histórica · Bandidos Históricos",
      descripcion:
        "Premio de investigación otorgado al reconstruir el rastro de Pancho Falcato entre los tajamares del Mapocho y los versos de la Lira Popular decimonónica.",
      imagenUrl: "/images/lupa-investigacion-historica.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿A través de qué célebre expresión impresa popular del siglo XIX se difundieron las hazañas y fugas de Pancho Falcato?",
    opciones: [
      "La Lira Popular y hojas de versos callejeros",
      "Los bandos reales de la Casa de Moneda",
      "Los boletines marítimos de Punta Arenas",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 200,
    lat: -33.4318,
    lng: -70.6512,
    esHitoReal: true,
  },
  {
    id: "bandidos-hermanos-pincheira-maipo",
    nombre: "Los Hermanos Pincheira · Merodeadores de la Cordillera",
    categoria: "Bandidos Históricos",
    rareza: "Legendario",
    epoca: "1817–1832 · Puerta del Cajón del Maipo / Pasos Cordilleranos",
    ubicacionCorta: "Acceso Histórico al Cajón del Maipo, Puente Alto",
    descripcionCorta:
      "La banda más temida de la naciente República: durante 15 años los hermanos Pincheira dominaron los pasos cordilleranos con malones, contrabando y asaltos hasta su derrota final en 1832.",
    historia:
      "Tras la derrota realista en la Guerra de Independencia, los hermanos Antonio, Santos, Pablo y José Antonio Pincheira encabezaron entre 1817 y 1832 una formidable montonera armada que combinaba lealtad al rey con bandidaje a gran escala. Refugiados en quebradas y pasos cordilleranos de los Andes, lanzaban veloces incursiones sobre pueblos y haciendas a ambos lados de la cordillera.\n\nSu amenaza obligó a la joven República de Chile a desplegar múltiples campañas militares durante más de una década, hasta que en enero de 1832 el general Manuel Bulnes logró derrotar definitivamente a José Antonio Pincheira en las lagunas de Epulafquen, cerrando uno de los capítulos más turbulentos de la frontera andina.",
    leyendasUrbanas:
      "En los pueblos precordilleranos del Maipo circulaban historias sobre cuevas ocultas donde las partidas asociadas a los Pincheira escondían plata robada, armas y arreos antes de desaparecer hacia las nieves altas.",
    libroRecomendado: {
      titulo: "Los Pincheira. Un caso de bandidaje social en Chile (1817-1833)",
      autor: "Ana María Contador Valenzuela",
      descripcion:
        "Rigurosa investigación historiográfica que analiza la montonera realista y el bandidaje social de los hermanos Pincheira tras la Independencia; se complementa idealmente con la célebre novela histórica «Los Pincheira» (1939) de Magdalena Petit.",
    },
    datosExplorador: [
      {
        etiqueta: "Periodo activo",
        valor: "1817–1832 (15 años desafiando a la República).",
      },
      {
        etiqueta: "Desenlace histórico",
        valor: "Derrotados por el general Manuel Bulnes en Epulafquen (1832).",
      },
    ],
    lupaInvestigacion: {
      id: "lupa-investigacion-hermanos-pincheira",
      nombre: "Lupa de Investigación · Dossier Hermanos Pincheira",
      subtitulo: "Premio a la Investigación Histórica · Bandidos Históricos",
      descripcion:
        "Reconocimiento otorgado por investigar la ruta precordillerana y la campaña republicana que puso fin a la montonera de los hermanos Pincheira en 1832.",
      imagenUrl: "/images/lupa-investigacion-historica.svg",
      xpBonus: 100,
    },
    preguntaTrivia:
      "¿Qué general chileno comandó la expedición militar definitiva que derrotó a la montonera de los hermanos Pincheira en 1832?",
    opciones: [
      "Manuel Bulnes",
      "Bernardo O'Higgins",
      "Arturo Prat",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 260,
    lat: -33.6115,
    lng: -70.5758,
    esHitoReal: true,
  },
  {
    id: "dinosaurios-valle-las-arenas-maipo",
    nombre: "Huellas de Dinosaurios · Valle de Las Arenas",
    categoria: "Dinosaurios de Santiago",
    rareza: "Legendario",
    epoca: "Jurásico Superior – Cretácico Inferior (~145 Ma) · Cajón del Maipo, RM",
    ubicacionCorta: "Valle de Las Arenas / Sector Lo Valdés, Cajón del Maipo",
    descripcionCorta:
      "Hace ~145 millones de años este valle cordillerano de la Región Metropolitana era una llanura costera junto a un mar antiguo: en sus estratos rocosos se han documentado icnitas (huellas fósiles) de dinosaurios que caminaron por Santiago.",
    historia:
      "En lo alto del Cajón del Maipo, cerca del sector de Lo Valdés y el Monumento Natural El Morado, el Valle de Las Arenas guarda una ventana directa hacia la era de los dinosaurios. Hace entre 145 y 150 millones de años —cuando la Cordillera de los Andes aún no se elevaba como hoy— este territorio formaba costas bajas y pantanosas bañadas por un mar mesozoico.\n\nSobre esos antiguos barros costeros quedaron impresas icnitas (huellas fósiles) de dinosaurios que más tarde se mineralizaron y fueron alzadas miles de metros por la tectónica andina. Todo hallazgo fósil en el sector está protegido por la Ley 17.288 de Monumentos Nacionales.",
    datoCurioso:
      "Las rocas de este sector cordillerano muestran el paso de un antiguo fondo marino a costas caminadas por dinosaurios: por eso conviven capas de ammonites marinos y huellas terrestres en la misma cuenca.",
    museoRecomendado: {
      nombre: "Museo Geológico de San José de Maipo",
      ubicacion: "San José de Maipo, Cajón del Maipo, Región Metropolitana",
      descripcion:
        "Espacio dedicado a divulgar el patrimonio geológico, mineralógico y fósil del Cajón del Maipo, ideal para comprender cómo los fondos marinos jurásicos se transformaron en la Cordillera de los Andes.",
    },
    libroRecomendado: {
      titulo: "Dinosaurios de Chile: Pasado y Presente",
      autor:
        "David Rubilar-Rogers, Sergio Soto-Acuña, Alexander Vargas y Rodrigo Otero",
      descripcion:
        "Primer libro dedicado exclusivamente a los dinosaurios y vertebrados mesozoicos de Chile (Editorial Surciencia, 2017), con reconstrucciones científicas y guía de sitios paleontológicos del país.",
    },
    datosExplorador: [
      {
        etiqueta: "Era geológica",
        valor: "Jurásico Superior – Cretácico Inferior (~145 millones de años).",
      },
      {
        etiqueta: "Protección patrimonial",
        valor: "Fósiles protegidos por la Ley 17.288 de Monumentos Nacionales.",
      },
    ],
    preguntaTrivia:
      "¿Cómo se denominan científicamente las huellas fósiles de dinosaurios documentadas en sectores como el Valle de Las Arenas?",
    opciones: ["Icnitas", "Estalactitas", "Obsidianas"],
    respuestaCorrecta: 0,
    xpRecompensa: 260,
    lat: -33.8165,
    lng: -70.0562,
    esHitoReal: true,
  },
  {
    id: "dinosaurios-formacion-lo-valdes-banos-morales",
    nombre: "Formación Lo Valdés y Baños Morales · Mar Jurásico",
    categoria: "Dinosaurios de Santiago",
    rareza: "Legendario",
    epoca: "Jurásico Superior (~150 Ma) · Lo Valdés / Baños Morales, Cajón del Maipo",
    ubicacionCorta: "Lo Valdés y Baños Morales, Cajón del Maipo, RM",
    descripcionCorta:
      "A más de 2.000 metros de altura en los Andes de Santiago, los estratos de la Formación Lo Valdés conservan un mar mesozoico de hace 150 millones de años repleto de ammonites, bivalvos y vestigios observados incluso por Charles Darwin.",
    historia:
      "La Formación Lo Valdés, expuesta entre las quebradas de Baños Morales y el cajón del río Volcán en la Región Metropolitana, constituye uno de los registros fosilíferos más célebres de Chile central. Durante el Jurásico Superior y el Cretácico Inferior —la misma era en que los dinosaurios dominaban los continentes— esta zona era el lecho de un océano templado habitado por ammonites, trigonias y reptiles marinos.\n\nEn su paso por los Andes centrales durante el viaje del HMS Beagle, el propio Charles Darwin observó con asombro estos fósiles marinos incrustados en las cumbres andinas, comprendiendo la magnitud del levantamiento geológico de Sudamérica.",
    datoCurioso:
      "Geólogos y paleontólogos describen el Cajón del Maipo como un verdadero «libro abierto» de la Tierra: sus paredes rocosas exponen más de 150 millones de años de evolución marina y continental.",
    museoRecomendado: {
      nombre: "Museo Nacional de Historia Natural (MNHN)",
      ubicacion: "Parque Quinta Normal, Santiago",
      descripcion:
        "El museo más antiguo de Chile (fundado en 1830): resguarda colecciones paleontológicas de la Formación Lo Valdés y exhibe fósiles originales y muestras dedicadas a la era mesozoica.",
    },
    libroRecomendado: {
      titulo: "Vertebrados Fósiles de Chile",
      autor:
        "David Rubilar-Rogers, Rodrigo Otero, Alexander Vargas y Marcelo Sallaberry",
      descripcion:
        "Volumen fundamental (Publicación Ocasional N.° 63 del MNHN, 2015) que compila décadas de investigación sobre dinosaurios, reptiles marinos y fauna fósil descubierta a lo largo del territorio chileno.",
    },
    datosExplorador: [
      {
        etiqueta: "Fósiles característicos",
        valor: "Ammonites, bivalvos, trigonias y estratos marinos del Mesozoico.",
      },
      {
        etiqueta: "Visitante histórico",
        valor: "Charles Darwin documentó estratos fósiles andinos en su viaje del Beagle.",
      },
    ],
    preguntaTrivia:
      "¿Qué célebre naturalista británico documentó fósiles marinos incrustados en la cordillera central de Chile durante su viaje a bordo del HMS Beagle?",
    opciones: ["Charles Darwin", "Alexander von Humboldt", "Ignacio Domeyko"],
    respuestaCorrecta: 0,
    xpRecompensa: 240,
    lat: -33.8256,
    lng: -70.0658,
    esHitoReal: true,
  },
  {
    id: "dinosaurios-quinta-normal-mnhn",
    nombre: "Dinosaurios del Sur del Mundo · Parque Quinta Normal",
    categoria: "Dinosaurios de Santiago",
    rareza: "Legendario",
    epoca: "Mesozoico · Museo Nacional de Historia Natural (1830), Santiago",
    ubicacionCorta: "Parque Quinta Normal · Museo Nacional de Historia Natural",
    descripcionCorta:
      "Epicentro urbano de la paleontología en Santiago: aquí se investigan los ecosistemas mesozoicos de Chile y se exhiben fósiles originales de dinosaurios chilenos únicos como el Chilesaurus diegosuarezi y el Stegouros elengassen.",
    historia:
      "En el corazón verde del Parque Quinta Normal se alza el Museo Nacional de Historia Natural (MNHN), fundado en 1830 por el naturalista francés Claudio Gay. Desde sus laboratorios de Paleontología se han estudiado y dado a conocer al mundo especies extraordinarias que habitaron el territorio chileno durante el Jurásico y el Cretácico.\n\nEntre sus hitos más recordados destacan las exposiciones «Dinosaurios del Sur del Mundo», donde el público de Santiago puede conocer de cerca los fósiles y reconstrucciones de especies icónicas como el enigmático Chilesaurus diegosuarezi y el acorazado Stegouros elengassen.",
    datoCurioso:
      "El Chilesaurus diegosuarezi —estudiado por paleontólogos del MNHN— desconcertó a la comunidad científica internacional por combinar rasgos anatómicos de dinosaurios terópodos, ornitisquios y sauropodomorfos.",
    museoRecomendado: {
      nombre: "Museo Nacional de Historia Natural (MNHN)",
      ubicacion: "Interior Parque Quinta Normal (Metro Quinta Normal), Santiago",
      descripcion:
        "Entrada liberada. Visita su área de Paleontología y exposiciones temporales sobre dinosaurios chilenos, megafauna y el mar jurásico de los Andes.",
    },
    libroRecomendado: {
      titulo: "Dinosaurios de Chile: Pasado y Presente",
      autor:
        "David Rubilar-Rogers, Sergio Soto-Acuña, Alexander Vargas y Rodrigo Otero",
      descripcion:
        "Obra divulgativa escrita por el equipo de paleontólogos vinculados al MNHN y la Universidad de Chile, con ilustraciones de dinosaurios chilenos y mapas de hallazgos fósiles.",
    },
    datosExplorador: [
      {
        etiqueta: "Especies emblemáticas",
        valor: "Chilesaurus diegosuarezi y Stegouros elengassen.",
      },
      {
        etiqueta: "Visita recomendada",
        valor: "Parque Quinta Normal, Santiago (acceso gratuito al MNHN).",
      },
    ],
    preguntaTrivia:
      "¿Qué célebre dinosaurio chileno, estudiado por paleontólogos del MNHN en Santiago, asombró al mundo por su singular mezcla de rasgos anatómicos?",
    opciones: [
      "Chilesaurus diegosuarezi",
      "Tyrannosaurus rex",
      "Velociraptor mongoliensis",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 220,
    lat: -33.4422,
    lng: -70.6817,
    esHitoReal: true,
  },
  {
    id: "la-quintrala-catalina-de-los-rios",
    nombre: "La Quintrala — Catalina de los Ríos y Lisperguer",
    categoria: "Monstruos",
    rareza: "Legendario",
    epoca: "1604–1665 · Esquina de Estado con Agustinas / Iglesia de San Agustín, Santiago",
    ubicacionCorta: "Calle Estado con Agustinas, Santiago Centro",
    descripcionCorta:
      "Terrateniente colonial de cabello rojizo procesada por la Real Audiencia por crueldad extrema contra sus encomendados y sirvientes. Su casona en Estado con Agustinas y su vínculo con el Cristo de Mayo marcaron la crónica negra de Santiago.",
    historia:
      "Catalina de los Ríos y Lisperguer (1604–1665), célebremente conocida como «La Quintrala», perteneció a una de las familias más poderosas y temidas del Santiago colonial. Desde su residencia solariega en el corazón de la ciudad —entre las actuales calles Estado, Agustinas y el entorno de la Iglesia de San Agustín— y sus vastas haciendas en La Ligua, enfrentó procesos judiciales ante la Real Audiencia por graves acusaciones de crueldad, torturas y homicidios cometidos contra sus sirvientes, esclavos y encomendados.\n\nProtegida durante décadas por su influencia social, su riqueza y la corrupción colonial, falleció en 1665 dejando un minucioso testamento —conservado hoy en el Archivo Nacional de Chile— donde pidió ser sepultada en la Iglesia de San Agustín y dispuso miles de misas por la salvación de su alma.",
    leyendasUrbanas:
      "La memoria popular santiaguina transformó a doña Catalina en un mito de terror colonial: se aseguraba que practicaba hechicerías junto a sus parientes Lisperguer y que expulsó de su casa la imagen del «Cristo de Mayo» (el Señor de la Agonía) gritando que no quería en su morada a un hombre con mala cara.\n\nSegún el relato popular, cada 13 de mayo —aniversario del gran terremoto de 1647 en el que la corona de espinas del Cristo bajó hasta su cuello— sombras y lamentos recorren la esquina de Estado con Agustinas recordando los tormentos de la casona.",
    museoRecomendado: {
      nombre: "Archivo Nacional Histórico y Templo de San Agustín",
      ubicacion: "Miraflores 50 / Estado con Agustinas, Santiago Centro",
      descripcion:
        "El Archivo Nacional resguarda el testamento original de 1665 y causas judiciales vinculadas a los Lisperguer, mientras que a pasos de allí la Iglesia de San Agustín conserva al célebre Cristo de Mayo.",
    },
    libroRecomendado: {
      titulo: "Los Lisperguer y la Quintrala (Doña Catalina de los Ríos)",
      autor: "Benjamín Vicuña Mackenna",
      descripcion:
        "Obra clásica de investigación histórica publicada en 1877 (disponible en Memoria Chilena), donde el historiador reconstruye el linaje, los expedientes judiciales y los mitos oscuros en torno a la figura más temida de la Colonia.",
    },
    preguntaTrivia:
      "¿En qué iglesia del centro de Santiago estipuló Catalina de los Ríos y Lisperguer en su testamento de 1665 que deseaba ser sepultada?",
    opciones: [
      "Iglesia de San Agustín",
      "Iglesia de San Francisco",
      "Basílica de la Merced",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4418,
    lng: -70.6498,
    esHitoReal: true,
  },
  {
    id: "el-monstruo-de-carrascal",
    nombre: "El Monstruo de Carrascal (El Viejo del Saco)",
    categoria: "Monstruos",
    rareza: "Legendario",
    epoca: "Abril de 1954 · Sector Carrascal, Quinta Normal, Santiago",
    ubicacionCorta: "Barrio Carrascal, Quinta Normal, Santiago",
    descripcionCorta:
      "Francisco Varela Pérez conmocionó al Santiago de 1954 con una serie de crímenes brutales en los márgenes del Mapocho y Quinta Normal, episodio que marcó la crónica roja nacional e inspiró la figura urbana del «Viejo del Saco».",
    historia:
      "En abril de 1954, durante la Semana Santa, el hallazgo de una víctima en un sitio eriazo del antiguo barrio industrial de Carrascal (Quinta Normal) destapó uno de los casos más estremecedores de la historia criminal chilena. La investigación de la Policía de Investigaciones (PDI), apoyada en pistas del sitio y en el testimonio clave de un joven sobreviviente, permitió capturar a Francisco Varela Pérez.\n\nNacido en Coquimbo en 1902, con la mano derecha mutilada y deambulando entre las riberas del Mapocho, la Vega Central y los extramuros ponientes de Santiago, Varela confesó haber cometido múltiples crímenes aprovechándose de la extrema vulnerabilidad social de la época. Fue juzgado y condenado a la pena máxima vigente entonces por los tribunales chilenos.",
    leyendasUrbanas:
      "El pánico que desató el caso en los barrios populares de Quinta Normal y la ribera del Mapocho quedó grabado en la memoria oral de varias generaciones de familias santiaguinas.\n\nCon el paso de las décadas, el recuerdo real del «Monstruo de Carrascal» se fundió con la advertencia tradicional del «Viejo del Saco», y vecinos antiguos aseguraban que al caer la neblina invernal por las calles industriales de Carrascal aún se percibía una opresiva sensación de alerta y silencio repentino.",
    museoRecomendado: {
      nombre: "Biblioteca Nacional de Chile · Hemeroteca de Prensa de 1954",
      ubicacion: "Av. Libertador Bernardo O'Higgins 651, Santiago Centro",
      descripcion:
        "En sus archivos de prensa histórica (como Las Noticias de Última Hora y Las Noticias Gráficas de abril de 1954) y en la serie Fallos Históricos del Poder Judicial se documenta el impacto social y judicial del caso.",
    },
    libroRecomendado: {
      titulo: "Psicópatas chilenos",
      autor: "Álvaro Matus",
      descripcion:
        "Investigación de crónica roja publicada por Penguin Random House que recopila los expedientes criminales más estremecedores de Chile, abriendo precisamente con la historia documentada del Monstruo de Carrascal.",
    },
    preguntaTrivia:
      "¿En qué año se produjo la captura en Quinta Normal de Francisco Varela Pérez, conocido por la prensa santiaguina como «El Monstruo de Carrascal»?",
    opciones: ["1931", "1954", "1972"],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4215,
    lng: -70.6955,
    esHitoReal: true,
  },
  {
    id: "dona-maria-de-la-concepcion",
    nombre: "Doña María de la Concepción",
    categoria: "Monstruos",
    rareza: "Legendario",
    epoca: "Siglo XVIII · Entorno de la Plaza de Armas y Antigua Real Audiencia, Santiago",
    ubicacionCorta: "Plaza de Armas / Real Audiencia, Santiago Centro",
    descripcionCorta:
      "Oscura protagonista de los archivos coloniales de la Real Audiencia en la Plaza de Armas de Santiago: símbolo de intrigas, abusos de poder y crímenes silenciados tras los muros de las casonas señoriales del casco histórico.",
    historia:
      "En el corazón institucional del Santiago colonial —frente a la Plaza de Armas y el antiguo Palacio de la Real Audiencia, donde hoy funciona el Museo Histórico Nacional— se tramitaron durante los siglos XVII y XVIII los más sombríos expedientes de causas criminales, litigios de honra y denuncias por abusos cometidos al interior de las familias de alcurnia.\n\nEl expediente asociado a Doña María de la Concepción refleja la cara oculta de la élite colonial santiaguina: disputas despiadadas por herencias, castigos desmedidos tras las puertas cerradas de los patios interiores y procesos judiciales sellados por el peso del apellido ante los oidores de la Capitanía General.",
    leyendasUrbanas:
      "Las tradiciones del casco antiguo relatan que, al cerrarse los portones de la Plaza de Armas durante las madrugadas de invierno, una dama vestida de luto colonial cruza silenciosamente desde el antiguo edificio de la Real Audiencia hacia las esquinas cercanas, murmurando sentencias y acusaciones olvidadas.\n\nQuienes han estudiado los legajos judiciales antiguos hablan del frío súbito que envuelve el entorno de los viejos juzgados coloniales, como si los expedientes sellados aún buscaran reparación en la memoria de la ciudad.",
    museoRecomendado: {
      nombre: "Museo Histórico Nacional (Antiguo Palacio de la Real Audiencia)",
      ubicacion: "Plaza de Armas 951, Santiago Centro",
      descripcion:
        "Ubicado en el mismísimo edificio colonial donde funcionó la Real Audiencia de Chile: sus salas coloniales permiten recorrer la sociedad, la justicia y la vida cotidiana del Santiago de los siglos XVII y XVIII.",
    },
    libroRecomendado: {
      titulo: "Fondo Real Audiencia · Causas Criminales del Santiago Colonial",
      autor: "Archivo Nacional Histórico de Chile",
      descripcion:
        "Catálogo y colección documental de los tribunales coloniales de Santiago, fuente primaria para explorar los procesos criminales, pleitos de honra y episodios oscuros de la sociedad colonial chilena.",
    },
    preguntaTrivia:
      "¿Qué histórica institución judicial colonial —cuyo edificio hoy alberga al Museo Histórico Nacional en la Plaza de Armas— tramitaba las causas criminales más graves de Santiago?",
    opciones: [
      "La Real Audiencia",
      "La Casa de Moneda",
      "El Tribunal del Consulado Marítimo",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4379,
    lng: -70.6489,
    esHitoReal: true,
  },
  {
    id: "maria-de-encio-primera-hechicera",
    nombre: "María de Encío — La Primera Hechicera Procesada (Siglo XVI)",
    categoria: "Brujildos de Antaño",
    rareza: "Legendario",
    epoca: "1579–1581 · Casco Histórico / Entorno Plaza de Armas, Santiago",
    ubicacionCorta: "Casco Histórico de Santiago (Siglo XVI)",
    descripcionCorta:
      "Acaudalada vecina del Santiago fundacional y abuela materna de La Quintrala. En 1579 enfrentó uno de los primeros procesos por hechicería, quiromancia y brebajes ante el Tribunal del Santo Oficio de la Inquisición.",
    historia:
      "María de Encío, llegada desde Galicia alrededor de 1549 y casada con el encomendero Gonzalo de los Ríos —abuela materna de Catalina de los Ríos y Lisperguer, «La Quintrala»—, pertenecía al círculo más acaudalado del Santiago fundacional. En 1579 fue arrestada y sus bienes confiscados tras abrirse contra ella un célebre proceso por hechicería y supersticiones bajo jurisdicción del Tribunal del Santo Oficio de la Inquisición de Lima.\n\nEn el expediente reconoció prácticas sincréticas habituales en la frontera colonial: haber recurrido en su juventud a una mujer indígena por un brebaje amoroso para asegurar la fidelidad de su marido, llevar una raíz protectora en el pecho, leer la línea de la vida en la palma de la mano y consultar sortilegios para saber si un hijo perdido en Arauco seguía vivo. Al comprobarse que varios acusadores eran enemigos políticos y locales de su clan, en 1581 el tribunal la condenó a abjurar «de levi», pagar una fuerte multa y cumplir penitencias espirituales.",
    leyendasUrbanas:
      "Los cronistas del viejo Santiago transmitieron durante siglos que la fama de artes oscuras de la familia Lisperguer y de La Quintrala nació precisamente en los patios interiores de María de Encío. Se susurraba que entre hierbas del Mapocho, raíces traídas del sur y velas encendidas en cuartos cerrados, doña María conocía secretos para torcer voluntades y leer destinos en la palma de la mano.\n\nAún hoy, quienes recorren de noche las antiguas calles aledañas a la Plaza de Armas evocan el rumor de conjuros en voz baja y el aroma acre de hierbas hervidas que dio origen a las primeras acusaciones inquisitoriales de la capital.",
    documentoHistorico: {
      titulo:
        "Proceso del Santo Oficio de la Inquisición contra María de Encío (1579–1581)",
      archivo:
        "Archivo Histórico Nacional de Madrid (Sección Inquisición, Lima) / Recopilación de José Toribio Medina",
      descripcion:
        "Legajo inquisitorial original que documenta las acusaciones de quiromancia, consultas adivinatorias, brebajes y la sentencia de abjuración «de levi».",
    },
    libroRecomendado: {
      titulo: "Historia del Tribunal del Santo Oficio de la Inquisición en Chile",
      autor: "José Toribio Medina",
      descripcion:
        "Obra monumental de 1890 (disponible en Memoria Chilena) donde el historiador transcribe y analiza el célebre juicio de María de Encío y otros procesos por hechicería en el Santiago colonial.",
    },
    museoRecomendado: {
      nombre: "Museo Histórico Nacional y Archivo Nacional Histórico",
      ubicacion: "Plaza de Armas 951 / Miraflores 50, Santiago Centro",
      descripcion:
        "Sus salas coloniales y fondos documentales permiten recorrer la religiosidad, las pugnas de poder y la vida cotidiana del Santiago del siglo XVI donde transcurrió el proceso.",
    },
    preguntaTrivia:
      "¿Qué figura clave del Santiago colonial, célebre también por leyendas de crueldad y hechicería, fue nieta de María de Encío?",
    opciones: [
      "Catalina de los Ríos y Lisperguer (La Quintrala)",
      "Inés de Suárez",
      "Javiera Carrera",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4375,
    lng: -70.6512,
    esHitoReal: true,
  },
  {
    id: "juana-codosero-juicio-brujeria-1693",
    nombre: "Juana Codosero — El Juicio por Brujería de 1693",
    categoria: "Brujildos de Antaño",
    rareza: "Legendario",
    epoca: "1693 · Sector La Chimba / Ribera Norte del Mapocho, Santiago",
    ubicacionCorta: "La Chimba / Recoleta, Santiago",
    descripcionCorta:
      "Célebre causa criminal de 1693 ante la Real Audiencia de Santiago: Juana Codosero fue procesada bajo la acusación de preparar un brebaje de sesos de asno y maleficios para doblegar y envenenar a su marido.",
    historia:
      "En 1693, la Real Audiencia de Santiago tramitó una de las causas por hechicería y venenos más citadas del archivo colonial chileno: el proceso seguido contra Juana Codosero. Según consta en el expediente, fue acusada de haber envenenado y provocado la muerte de su esposo mediante la administración de un brebaje preparado con sesos de asno e ingredientes mágicos, recurriendo además a intermediarios indígenas para la confección de los maleficios.\n\nEl oidor de la Real Justicia, Juan de Lecaroz, dejó constancia directa de la inspección practicada al difunto para buscar señales de tósigos y hechizos. En la tradición mágica europea transplantada a la Colonia, los sesos de asno eran considerados un filtro para «embobar» o anular la voluntad del hombre, reflejando el cruce entre justicia civil, superstición popular y persecución de la hechicería en el Santiago del siglo XVII.",
    leyendasUrbanas:
      "La memoria oral de La Chimba y la ribera norte del Mapocho conservó el eco de aquellas pócimas coloniales de sometimiento y veneno. Se decía que en noches de niebla junto al río, viejas curanderas y «brujildas» intercambiaban frascos de vidrio oscuro, cenizas y brebajes prohibidos capaces de nublar el entendimiento de los hombres.\n\nEntre los vecinos antiguos corría la advertencia de no aceptar jamás bebida ni mate de manos desconocidas al cruzar hacia La Chimba, recordando el trágico destino narrado en los folios de 1693.",
    documentoHistorico: {
      titulo:
        "Causa criminal contra Juana Codosero por hechicería y veneno (1693)",
      archivo:
        "Archivo Nacional Histórico de Chile · Fondo Real Audiencia, Volumen 2529, foja 24v",
      descripcion:
        "Expediente judicial original que registra el testimonio del oidor Juan de Lecaroz y las acusaciones sobre el brebaje de sesos de asno.",
    },
    libroRecomendado: {
      titulo:
        "Hechicería, religiosidad popular y justicia en el Chile colonial",
      autor: "Estudios del Fondo Real Audiencia / Memoria Chilena",
      descripcion:
        "Compilaciones historiográficas y artículos académicos basados en el Fondo Real Audiencia que analizan los juicios por maleficios, filtros amorosos y envenenamientos en el Santiago del siglo XVII.",
    },
    museoRecomendado: {
      nombre: "Archivo Nacional Histórico de Chile (Sala de Lectura y Exposiciones)",
      ubicacion: "Miraflores 50, Santiago Centro",
      descripcion:
        "Custodia el Fondo Real Audiencia —incluyendo el Volumen 2529 donde reposa la causa de 1693— junto a valiosos testimonios escritos de la vida colonial chilena.",
    },
    preguntaTrivia:
      "Según el expediente de 1693 del Fondo Real Audiencia, ¿qué insólito ingrediente de la tradición mágica colonial se acusó a Juana Codosero de usar en su brebaje?",
    opciones: [
      "Polvo de obsidiana volcánica",
      "Sesos de asno",
      "Agua bendita mezclada con azufre",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4282,
    lng: -70.6465,
    esHitoReal: true,
  },
  {
    id: "los-brujos-calle-lastra-1920",
    nombre: 'Los "Brujos de la calle Lastra" (Años 1920)',
    categoria: "Brujildos de Antaño",
    rareza: "Legendario",
    epoca: "Década de 1920 · Calle Lastra, La Chimba / Recoleta, Santiago",
    ubicacionCorta: "Calle Lastra, entorno Vega Central / Recoleta",
    descripcionCorta:
      "En el corazón popular de La Chimba de los años 1920, los conventillos y patios de calle Lastra saltaron a la crónica policial y a la prensa santiaguina por reuniones de curanderos, espiritistas y yerbateros apodados los «brujos» del barrio.",
    historia:
      "Durante la década de 1920, en pleno auge migratorio y bohemio del entorno de la Vega Central y La Chimba, la estrecha calle Lastra —en el corazón popular de Recoleta— albergaba conventillos, boticas informales y cuartos traseros donde operaban curanderos, «meicas», espiritistas y sanadores populares. Ante el alto costo de la medicina formal, obreros, comerciantes y hasta visitantes elegantes del centro cruzaban el Mapocho buscando sahumerios, yerbas medicinales, limpias y consultas ocultistas.\n\nLa prensa de la época y las crónicas policiales bautizaron sensacionalistamente a estos círculos como los «brujos de la calle Lastra», documentando allanamientos por ejercicio ilegal de la medicina, frascos con ungüentos, cartas, velas negras y recetas heredadas de la medicina tradicional campesina y del espiritismo urbano de comienzos del siglo XX.",
    leyendasUrbanas:
      "Los viejos comerciantes de la Vega y vecinos de Recoleta relataban que, al caer la medianoche en los pasajes de calle Lastra, se escuchaba el murmullo de rezos invertidos y el burbujeo de ollas de fierro con ruda, romero y pócimas secretas tras las puertas entornadas.\n\nSe aseguraba que los «brujos de Lastra» no solo adivinaban suertes y rompían «males de ojo», sino que guardaban sapos y culebras en frascos de botica para deshacer envidias comerciales y amores imposibles bajo la neblina del Mapocho.",
    documentoHistorico: {
      titulo:
        "Crónicas policiales y reportajes sobre curanderos y espiritistas de La Chimba (Años 1920)",
      archivo:
        "Hemeroteca de la Biblioteca Nacional de Chile · Revistas Sucesos, Zig-Zag y prensa santiaguina de la década de 1920",
      descripcion:
        "Recortes de crónica roja y reportajes gráficos que retrataron la vida nocturna, la medicina popular y los allanamientos a ocultistas en el barrio de La Chimba y calle Lastra.",
    },
    libroRecomendado: {
      titulo: "Santiago en el recuerdo / Crónicas de La Chimba y la Vega",
      autor: "Oreste Plath y cronistas urbanos de Memoria Chilena",
      descripcion:
        "Recorridos por el folclore médico, las supersticiones urbanas, los yerbateros y la memoria popular del barrio norte del Mapocho a inicios del siglo XX.",
    },
    museoRecomendado: {
      nombre:
        "Biblioteca Nacional de Chile (Hemeroteca) y Circuito Patrimonial La Chimba / Recoleta",
      ubicacion: "Alameda 651 / Sector Vega Central y Calle Lastra, Recoleta",
      descripcion:
        "En la Hemeroteca se conservan las revistas ilustradas de los años 1920, mientras que caminar por el entorno de La Chimba permite descubrir la historia viva del comercio, la hierba medicinal y el folclore popular santiaguino.",
    },
    preguntaTrivia:
      "¿En qué tradicional sector histórico del norte del río Mapocho —famoso por sus conventillos, yerbateros y la cercanía a la Vega Central— se ubicaba el círculo de los «Brujos de la calle Lastra» en los años 1920?",
    opciones: [
      "Barrio Yungay",
      "La Chimba / Recoleta",
      "Barrio Italia",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4288,
    lng: -70.6525,
    esHitoReal: true,
  },
  {
    id: "oro-cacique-vitacura",
    nombre: "El Oro del Cacique Vitacura",
    categoria: "Tesoros No Encontrados",
    rareza: "Legendario",
    epoca: "Siglo XVI · Sector Cerro Alvarado / Ribera del Mapocho, Las Condes – Vitacura",
    ubicacionCorta: "Las Condes / Vitacura, Región Metropolitana",
    descripcionCorta:
      "Tras la llegada de los conquistadores españoles al valle del Mapocho en 1541, la tradición oral señala que el jefe incaico-local Vitacura ocultó tributos de oro destinados al Cuzco entre las quebradas y lomajes del sector oriente.",
    historia:
      "Cuando Pedro de Valdivia irrumpió en el valle del Mapocho en 1541, el sector nororiente se encontraba bajo la autoridad del dignatario incaico Vitacura (Butacura), encargado de administrar los cultivos irrigados por el antiguo canal del Salto y custodiar el tributo de oro extraído de los lavaderos del valle central destinado al Tawantinsuyu.\n\nSegún relatan las crónicas coloniales y la memoria oral del oriente santiaguino, al interrumpirse definitivamente el camino hacia el Cuzco tras la conquista española, parte de aquel oro en tejos, vasijas y adornos rituales habría sido ocultado apresuradamente en cavernas y barrancas cercanas al curso del río Mapocho y las faldas de los cerros del sector Las Condes–Vitacura para evitar que cayera en manos de las huestes europeas.",
    leyendasUrbanas:
      "Durante siglos, arrieros y parceleros del antiguo sector rural de Vitacura afirmaron ver tenues «luces malas» azuladas ascendiendo desde los lomajes cercanos al río en las noches de invierno —señal clásica en el folclore chileno de un entierro metálico sin descubrir—. Hasta hoy, cada excavación profunda en el sector despierta el eco de la búsqueda del legendario tributo del cacique Vitacura.",
    pistaMapa:
      "Sigue la línea del antiguo canal incaico hacia el pie del lomaje oriente, allí donde el cauce del Mapocho dobla frente a las rocas del cerro. La «X» señala el antiguo barranco pedregoso donde, según la tradición, se ocultó el tributo destinado al Cuzco.",
    documentoHistorico: {
      titulo:
        "Actas del Cabildo de Santiago y repartimientos del valle del Mapocho (Siglo XVI)",
      archivo:
        "Archivo Nacional Histórico / Colección de Historiadores de Chile",
      descripcion:
        "Registros fundacionales que mencionan las tierras, acequias y cacicazgos indígenas de Vitacura y Apoquindo al momento de la llegada de Pedro de Valdivia.",
    },
    libroRecomendado: {
      titulo: "Santiago del Nuevo Extremo y los mitos del oro colonial",
      autor: "Benjamín Vicuña Mackenna / Oreste Plath",
      descripcion:
        "Obras clásicas de historia urbana y folclore chileno que recogen la presencia incaica en el valle del Mapocho y las tradiciones populares sobre entierros precolombinos.",
    },
    museoRecomendado: {
      nombre: "Museo Chileno de Arte Precolombino",
      ubicacion: "Bandera 361, Santiago Centro",
      descripcion:
        "Alberga piezas originales de orfebrería, cerámica y textiles del periodo incaico en Chile central (cultura Aconcagua-Inca), clave para comprender la época del cacique Vitacura.",
    },
    notaLegal:
      "En Chile, cualquier objeto arqueológico o histórico hallado en excavaciones pertenece por ley al Estado y está protegido por el Consejo de Monumentos Nacionales.",
    preguntaTrivia:
      "Según las crónicas y la tradición oral del valle del Mapocho, ¿a qué imperio estaba destinado originalmente el tributo de oro que administraba el jefe Vitacura antes de 1541?",
    opciones: [
      "Al Imperio Inca (Tawantinsuyu)",
      "Al Virreinato del Río de la Plata",
      "A la Corona Portuguesa",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 350,
    lat: -33.3845,
    lng: -70.5682,
    esHitoReal: true,
  },
  {
    id: "entierros-jesuitas-centro",
    nombre: "Los Entierros de los Jesuitas en el Centro",
    categoria: "Tesoros No Encontrados",
    rareza: "Legendario",
    epoca: "1767 · Entorno Compañía con Bandera / Antiguo Colegio Máximo, Santiago Centro",
    ubicacionCorta: "Santiago Centro, Región Metropolitana",
    descripcionCorta:
      "En agosto de 1767, la súbita orden de expulsión dictada por el rey Carlos III obligó a la Compañía de Jesús a abandonar Santiago de la noche a la mañana, desatando la más célebre leyenda de caudales, cálices y monedas enterradas en el casco histórico.",
    historia:
      "La madrugada del 26 de agosto de 1767, las autoridades coloniales ejecutaron en estricto secreto la Pragmática Sanción del rey Carlos III que ordenaba la expulsión inmediata de la Compañía de Jesús de todos los dominios españoles y la incautación de sus cuantiosos bienes. En Santiago, los jesuitas poseían haciendas, bodegas, talleres y el monumental complejo de la Iglesia de la Compañía y el Colegio Máximo en pleno casco céntrico.\n\nAunque la Junta de Temporalidades inventarió propiedades y caudales, el hallazgo de sumas menores a las rumoreadas por el vecindario alimentó inmediatamente la convicción de que los religiosos, alertados horas antes del allanamiento, habían escondido cofres con monedas de plata, objetos litúrgicos de oro y documentos en bóvedas tapiadas y pasadizos subterráneos del centro de Santiago.",
    leyendasUrbanas:
      "Generaciones de cronistas santiaguinos aseguraron que bajo las antiguas manzanas de Compañía, Bandera y Catedral existían recámaras selladas con cal y ladrillo donde aún reposaban los arcones jesuitas. Durante el siglo XIX, no pocos propietarios y aventureros obtuvieron permisos para perforar sótanos coloniales guiados por planos apócrifos heredados de antiguos sacristanes.",
    pistaMapa:
      "Desde el antiguo eje de calle Compañía hacia el poniente, cuenta los cimientos de las viejas bóvedas coloniales de ladrillo que rodeaban el claustro principal. La «X» marca el cruce subterráneo donde la tradición ubica el arcón sellado de 1767.",
    documentoHistorico: {
      titulo:
        "Inventarios de la Junta de Temporalidades tras la expulsión jesuita (1767)",
      archivo:
        "Archivo Nacional Histórico de Chile · Fondo Jesuitas de Chile",
      descripcion:
        "Volúmenes originales que detallan la confiscación de iglesias, colegios, bibliotecas y caudales de la Compañía de Jesús en Santiago.",
    },
    libroRecomendado: {
      titulo: "Historia de la Compañía de Jesús en Chile y la expulsión de 1767",
      autor: "Francisco Enrich / Archivo de Memoria Chilena",
      descripcion:
        "Relato histórico de la presencia jesuita en Santiago, su riqueza material y el dramático operativo nocturno de su salida del país.",
    },
    museoRecomendado: {
      nombre: "Museo Histórico Nacional y Jardines del Ex Congreso Nacional",
      ubicacion: "Plaza de Armas 951 / Compañía 1131, Santiago Centro",
      descripcion:
        "El Ex Congreso se levanta exactamente sobre el antiguo solar de la Iglesia de la Compañía, permitiendo recorrer el epicentro geográfico de estas crónicas coloniales.",
    },
    notaLegal:
      "En Chile, cualquier objeto arqueológico o histórico hallado en excavaciones pertenece por ley al Estado y está protegido por el Consejo de Monumentos Nacionales.",
    preguntaTrivia:
      "¿En qué año se ejecutó en Santiago la orden del rey Carlos III que expulsó a la Compañía de Jesús y originó la leyenda de sus entierros ocultos?",
    opciones: ["1647", "1767", "1818"],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.4391,
    lng: -70.6528,
    esHitoReal: true,
  },
  {
    id: "tesoro-laguna-aculeo",
    nombre: "El Tesoro de la Laguna de Aculeo",
    categoria: "Tesoros No Encontrados",
    rareza: "Legendario",
    epoca: "Siglos XVIII–XIX · Cuenca de Aculeo, Paine",
    ubicacionCorta: "Laguna de Aculeo, Paine, Región Metropolitana",
    descripcionCorta:
      "Entre los cerros de Cantillana y las antiguas orillas de la Laguna de Aculeo persiste la leyenda de cofres de plata colonial y caudales ocultados por familias realistas y bandoleros durante los turbulentos años de la Independencia.",
    historia:
      "Rodeada por los imponentes cordones montañosos de Altos de Cantillana, la cuenca de Aculeo —en la actual comuna de Paine— fue durante la Colonia un enclave de extensas haciendas y rutas de escape hacia la costa y el sur. Durante la guerra de la Independencia (1814–1818), el temor a confiscaciones llevó a acaudalados terratenientes realistas y viajeros a ocultar sus ahorros en monedas macuquinas y platería familiar en parajes aislados cercanos a la laguna.\n\nA esas historias se sumaron relatos sobre botines de salteadores de caminos escondidos entre los bosques esclerófilos y quebradas de la ribera, consolidando a Aculeo como uno de los enclaves favoritos de la tradición chilena de «entierros» nunca hallados.",
    leyendasUrbanas:
      "Campesinos antiguos de Pintué y Rangue contaban que en noches de San Juan (24 de junio) brillaban llamas pálidas sobre la antigua ribera y el islote de la laguna, señalando la ubicación exacta de los cofres hundidos o enterrados. Sin embargo, advertían que quien excavara movido por la codicia escucharía ruidos de cadenas y vería cómo el entierro «se corría» bajo tierra.",
    pistaMapa:
      "Desde el antiguo embarcadero mirando hacia los altos de Cantillana, sigue la línea de los espinos centenarios donde antiguamente lamía el agua de la ribera norte. La «X» marca la quebrada seca donde las luces de San Juan delataban el cofre.",
    documentoHistorico: {
      titulo:
        "Mensuras de tierras y crónicas de las haciendas de Aculeo y Paine (Siglos XVIII–XIX)",
      archivo:
        "Archivo Nacional Histórico / Fondo Escribanos de Santiago",
      descripcion:
        "Escrituras y deslindes rurales que retratan la importancia de las rutas campesinas y haciendas de la cuenca de Aculeo durante la Colonia y la Independencia.",
    },
    libroRecomendado: {
      titulo: "Geografía del Mito y la Leyenda Chilenos",
      autor: "Oreste Plath",
      descripcion:
        "Obra fundamental del folclore chileno donde se recopilan los ritos de la noche de San Juan, las «luces malas» y las leyendas de entierros en los valles y lagunas de la zona central.",
    },
    museoRecomendado: {
      nombre: "Reserva Natural Altos de Cantillana y Museo Histórico de Paine / Memorial",
      ubicacion: "Camino a Aculeo, Paine, Región Metropolitana",
      descripcion:
        "Permite conocer el patrimonio natural e histórico de la cuenca de Aculeo y las tradiciones rurales de la provincia del Maipo.",
    },
    notaLegal:
      "En Chile, cualquier objeto arqueológico o histórico hallado en excavaciones pertenece por ley al Estado y está protegido por el Consejo de Monumentos Nacionales.",
    preguntaTrivia:
      "En el folclore chileno asociado a los entierros de Aculeo, ¿en qué fecha tradicional se afirma que aparecen «luces malas» señalando tesoros ocultos?",
    opciones: [
      "La noche de San Juan (24 de junio)",
      "El primer domingo de enero",
      "El 12 de febrero",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 350,
    lat: -33.8365,
    lng: -70.9124,
    esHitoReal: true,
  },
  {
    id: "fortuna-general-san-martin-huechuraba",
    nombre: "La Fortuna del General San Martín en Huechuraba",
    categoria: "Tesoros No Encontrados",
    rareza: "Legendario",
    epoca: "1817–1818 · Paso de El Salto / Faldas del Cerro San Cristóbal, Huechuraba",
    ubicacionCorta: "Huechuraba, Región Metropolitana",
    descripcionCorta:
      "En las rutas de acceso norte hacia Santiago tras la Batalla de Chacabuco (1817), nació el mito de cajas de campaña, oro de intendencia y bienes realistas ocultados en las antiguas chacras y quebradas de Huechuraba.",
    historia:
      "En febrero de 1817, tras el triunfo del Ejército de los Andes liderado por José de San Martín y Bernardo O'Higgins en la Batalla de Chacabuco, las columnas patriotas avanzaron hacia Santiago atravesando los antiguos caminos del norte —el sector de Colina, El Salto y las tierras rurales de Huechuraba— mientras las autoridades realistas huían precipitadamente hacia Valparaíso.\n\nEn medio de ese caos logístico y de los preparativos posteriores para financiar la Expedición Libertadora del Perú, surgieron múltiples relatos populares sobre cajas de monedas de oro y suministros de guerra enterrados de emergencia en las antiguas haciendas y quebradas de Huechuraba —a resguardo de las acequias y cerros isla—, convirtiéndose en una de las leyendas más persistentes del sector norte capitalino.",
    leyendasUrbanas:
      "Antiguos trabajadores de las chacras de Huechuraba aseguraban que, en las noches despejadas de febrero, se oía el paso lejano de mulas cargadas de cajones metálicos descendiendo desde la cuesta hacia los viejos potreros de El Salto, donde un oficial habría dejado marcada una piedra con una cruz para volver algún día a recuperar la caja militar.",
    pistaMapa:
      "Orienta la brújula hacia el antiguo camino real de El Salto, al pie de los contrafuertes norte del cordón del San Cristóbal. La «X» roja marca la antigua pirca de piedra junto a la acequia donde la tradición sitúa la caja de campaña de 1817.",
    documentoHistorico: {
      titulo:
        "Partes de campaña y correspondencia del Ejército de los Andes tras Chacabuco (1817)",
      archivo:
        "Archivo Nacional Histórico de Chile · Fondo Ministerio de Guerra / Archivo O'Higgins",
      descripcion:
        "Documentos militares que registran el avance hacia Santiago por el camino norte y las urgentes finanzas de la campaña emancipadora.",
    },
    libroRecomendado: {
      titulo: "Historia General de Chile (Tomo XI: Campaña de los Andes)",
      autor: "Diego Barros Arana",
      descripcion:
        "Crónica detallada del cruce de los Andes, la entrada a Santiago en 1817 y el contexto económico de las fuerzas patriotas y realistas en la capital.",
    },
    museoRecomendado: {
      nombre: "Museo Histórico y Militar de Chile",
      ubicacion: "Blanco Encalada 1550, Santiago Centro",
      descripcion:
        "Conserva uniformes, cartas, armamento y cartografía de la época del Ejército de los Andes y las campañas de 1817–1818.",
    },
    notaLegal:
      "En Chile, cualquier objeto arqueológico o histórico hallado en excavaciones pertenece por ley al Estado y está protegido por el Consejo de Monumentos Nacionales.",
    preguntaTrivia:
      "¿Qué decisiva batalla de febrero de 1817 precedió al avance del Ejército de los Andes por el acceso norte hacia Santiago y Huechuraba?",
    opciones: [
      "Batalla de Maipú",
      "Batalla de Chacabuco",
      "Combate de Rancagua",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.3932,
    lng: -70.6258,
    esHitoReal: true,
  },
  {
    id: "entierro-fundo-lo-aguila",
    nombre: "El Entierro del Fundo Lo Águila",
    categoria: "Tesoros No Encontrados",
    rareza: "Legendario",
    epoca: "Siglos XVIII–XIX · Sector Lo Águila, Camino Real a Valparaíso, Curacaví",
    ubicacionCorta: "Fundo Lo Águila, Curacaví, Región Metropolitana",
    descripcionCorta:
      "Paso obligado de carretas, diligencias y arrieros entre Santiago y Valparaíso: el antiguo Fundo Lo Águila en Curacaví guarda la célebre historia de botines de salteadores y cofres patronales enterrados en sus quebradas.",
    historia:
      "Ubicado en el valle de Curacaví —paso histórico ineludible del Camino Real que unía Santiago con el puerto de Valparaíso tras descender la Cuesta Lo Prado o Zapata—, el antiguo Fundo Lo Águila fue testigo durante los siglos XVIII y XIX del tránsito constante de remesas de plata, carruajes comerciales y viajeros acaudalados.\n\nDebido a la geografía encajonada de sus cerros y quebradas, la zona también fue célebre por asaltos a diligencias y por la costumbre de los antiguos hacendados de enterrar sus monedas en botijas de greda o cajones herrados ante el peligro de montoneras y bandoleros. La tradición de Curacaví sostiene que uno de los mayores entierros del fundo jamás pudo ser recuperado tras fallecer sin revelar su ubicación exacta el capataz encargado de esconderlo.",
    leyendasUrbanas:
      "En las tertulias rurales de Curacaví se cuenta que un viejo quillay partido por un rayo servía de señal para medir veinte varas hacia el poniente hasta dar con la botija sellada del Fundo Lo Águila. Pero como el árbol desapareció hace décadas, el tesoro quedó perdido entre las quebradas y solo se anuncia con destellos fugaces tras las lluvias de invierno.",
    pistaMapa:
      "Desde el antiguo trazado del Camino Real hacia el valle de Curacaví, avanza veinte varas al poniente del viejo corral de pircas donde crecían los quillayes centenarios. La «X» marca la quebrada del Fundo Lo Águila.",
    documentoHistorico: {
      titulo:
        "Crónicas del Camino Real Santiago–Valparaíso y registros judiciales de Curacaví (Siglo XIX)",
      archivo:
        "Archivo Nacional Histórico / Hemeroteca Biblioteca Nacional de Chile",
      descripcion:
        "Expedientes de caminos, postas y causas contra salteadores que documentan el tráfico de valores y carruajes por el valle de Curacaví.",
    },
    libroRecomendado: {
      titulo: "Caminos de Chile y leyendas de entierros rurales",
      autor: "Oreste Plath / Crónicas de Memoria Chilena",
      descripcion:
        "Recopilación de tradiciones del mundo campesino de la zona central, las postas del camino a Valparaíso y los célebres relatos de botijas escondidas.",
    },
    museoRecomendado: {
      nombre: "Museo Histórico Nacional y Circuito Patrimonial del Valle de Curacaví",
      ubicacion: "Plaza de Armas 951, Santiago / Valle de Curacaví, RM",
      descripcion:
        "Permite conocer el transporte en diligencias, la vida de las haciendas del siglo XIX y las antiguas rutas entre la capital y el puerto.",
    },
    notaLegal:
      "En Chile, cualquier objeto arqueológico o histórico hallado en excavaciones pertenece por ley al Estado y está protegido por el Consejo de Monumentos Nacionales.",
    preguntaTrivia:
      "¿Qué importante ruta colonial y republicana pasaba por el valle de Curacaví y las cercanías del Fundo Lo Águila, motivando las leyendas de cofres y botijas ocultas?",
    opciones: [
      "El Camino Real entre Santiago y Valparaíso",
      "El Ferrocarril Trasandino del Norte",
      "La Ruta Marítima de Chiloé",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 350,
    lat: -33.4048,
    lng: -71.1325,
    esHitoReal: true,
  },
  {
    id: "motin-de-figueroa-1811",
    nombre: "Motín de Figueroa (1 de abril de 1811)",
    categoria: "Batallas Históricas",
    rareza: "Raro",
    epoca: "1 de abril de 1811 · Plaza de Armas de Santiago",
    ubicacionCorta: "Plaza de Armas, Santiago Centro",
    descripcionCorta:
      "Primer derramamiento de sangre del proceso de Independencia de Chile: el teniente coronel realista Tomás de Figueroa intentó disolver por las armas la elección del Primer Congreso Nacional en plena Plaza de Armas.",
    historia:
      "La mañana del 1 de abril de 1811 —día señalado para elegir a los diputados de Santiago al Primer Congreso Nacional—, el teniente coronel realista Tomás de Figueroa encabezó una sublevación del cuartel de San Pablo y marchó con sus soldados hasta la Plaza de Armas para derribar a la Primera Junta de Gobierno.\n\nJuan Martínez de Rozas y las autoridades patriotas respondieron desplegando granaderos y artillería frente al Palacio de la Real Audiencia. El breve pero feroz tiroteo y los disparos de cañón en la plaza dispersaron a los amotinados, dejando cerca de una decena de muertos. Figueroa se refugió en el convento de Santo Domingo, donde fue arrestado, sometido a un juicio sumarísimo esa misma noche y fusilado al amanecer del 2 de abril, precipitando además la disolución definitiva de la Real Audiencia.",
    datosAnecdoticos:
      "El motín marcó un punto de no retorno político: lo que hasta entonces había sido un movimiento autonomista prudente dio paso a una ruptura abierta con las instituciones coloniales. La mesa electoral volvió a instalarse poco después, y el Primer Congreso Nacional se inauguró solemnemente el 4 de julio de 1811.",
    libroRecomendado: {
      titulo: "Historia General de Chile (Tomo VIII: La Patria Vieja)",
      autor: "Diego Barros Arana",
      descripcion:
        "Relato riguroso del levantamiento de Tomás de Figueroa, la reacción de Juan Martínez de Rozas y el fin de la Real Audiencia de Santiago.",
    },
    museoRecomendado: {
      nombre: "Museo Histórico Nacional (Antiguo Palacio de la Real Audiencia)",
      ubicacion: "Plaza de Armas 951, Santiago Centro",
      descripcion:
        "Frente a sus propios portales ocurrieron las descargas de fusilería y cañón del 1 de abril de 1811; sus salas resguardan objetos y documentos de la Patria Vieja.",
    },
    medallaHonor: "Medalla al Honor: Defensor de la Junta (1811)",
    tipoAnimacionBatalla: "plaza-artilleria",
    preguntaTrivia:
      "¿Qué histórica institución judicial colonial fue disuelta definitivamente en Santiago a raíz del fallido Motín de Figueroa del 1 de abril de 1811?",
    opciones: [
      "La Real Audiencia",
      "La Casa de Moneda",
      "El Cabildo de Valparaíso",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 250,
    lat: -33.4378,
    lng: -70.6504,
    esHitoReal: true,
  },
  {
    id: "combate-tres-acequias-1814",
    nombre: "Combate de las Tres Acequias (26 de agosto de 1814)",
    categoria: "Batallas Históricas",
    rareza: "Raro",
    epoca: "26 de agosto de 1814 · Llano del Maipo (San Miguel / El Bosque / San Bernardo)",
    ubicacionCorta: "Llano del Maipo, Sur de Santiago",
    descripcionCorta:
      "Choque fratricida de la Patria Vieja entre las fuerzas patriotas de José Miguel Carrera y Bernardo O'Higgins en los potreros sur de Santiago, justo antes de unirse frente a la invasión realista de Mariano Osorio.",
    historia:
      "El 26 de agosto de 1814, en el sector rural del Llano del Maipo conocido como Las Tres Acequias (al sur de la antigua ciudad de Santiago), las profundas divisiones políticas de la Patria Vieja desembocaron en un enfrentamiento armado entre dos bandos patriotas: las tropas que marchaban desde el sur al mando de Bernardo O'Higgins y las fuerzas defensoras de la capital lideradas por Luis Carrera en respaldo de José Miguel Carrera.\n\nAprovechando las acequias de regadío, pircas y la artillería apostada en terreno ventajoso, la caballería e infantería carrerina repelió la carga inicial de O'Higgins tras varias horas de combate. Sin embargo, al día siguiente llegó la noticia del desembarco del ejército realista de Mariano Osorio en Talcahuano, lo que llevó a ambos caudillos a deponer sus diferencias para marchar unidos hacia el sur.",
    datosAnecdoticos:
      "Días después de este duelo en el Llano del Maipo, O'Higgins y Carrera se reconciliaron públicamente en Santiago ante la amenaza común de Osorio, preludio inmediato del heroico y trágico Desastre de Rancagua (1 y 2 de octubre de 1814).",
    libroRecomendado: {
      titulo: "El Ostracismo de los Carreras / Historia de la Independencia de Chile",
      autor: "Benjamín Vicuña Mackenna",
      descripcion:
        "Crónica clásica sobre las tensiones de la Patria Vieja, el combate de Las Tres Acequias y la reconciliación de los líderes patriotas.",
    },
    museoRecomendado: {
      nombre: "Museo Histórico y Militar de Chile",
      ubicacion: "Blanco Encalada 1550, Santiago Centro",
      descripcion:
        "Exhibe uniformes, armamento de época y maquetas de las campañas de la Patria Vieja y la Independencia nacional.",
    },
    medallaHonor: "Medalla al Honor: Estratega de las Acequias (1814)",
    tipoAnimacionBatalla: "acequias-cavalry",
    preguntaTrivia:
      "¿Qué dos bandos patriotas se enfrentaron el 26 de agosto de 1814 en el Combate de las Tres Acequias antes de reconciliarse frente a la invasión de Mariano Osorio?",
    opciones: [
      "Las fuerzas de Bernardo O'Higgins y las de los hermanos Carrera",
      "El Ejército de los Andes y los Húsares de la Muerte",
      "Las tropas de Ramón Freire y Diego Portales",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 250,
    lat: -33.5168,
    lng: -70.6565,
    esHitoReal: true,
  },
  {
    id: "batalla-de-chacabuco-1817",
    nombre: "Batalla de Chacabuco (12 de febrero de 1817)",
    categoria: "Batallas Históricas",
    rareza: "Legendario",
    epoca: "12 de febrero de 1817 · Cuesta y Hacienda de Chacabuco, Colina",
    ubicacionCorta: "Cuesta de Chacabuco, Norte de la RM",
    descripcionCorta:
      "Triunfo decisivo del Ejército de los Andes al mando de José de San Martín y Bernardo O'Higgins tras el épico cruce de la cordillera: abrió las puertas de Santiago y puso fin a la Reconquista española.",
    historia:
      "Tras completar el monumental Cruce de los Andes en pleno verano de 1817, el Ejército de los Andes —comandado por el general José de San Martín— enfrentó el 12 de febrero a las fuerzas realistas del brigadier Rafael Maroto en la Cuesta de Chacabuco, al norte de Santiago.\n\nEl plan táctico de San Martín consistía en una maniobra de pinza con dos columnas: la de Soler rodeando por el poniente y la de Bernardo O'Higgins avanzando frontalmente por el camino principal. Al verse bajo intenso fuego, O'Higgins lanzó una intrépida carga a la bayoneta que fijó al enemigo hasta la llegada oportuna de los Granaderos a Caballo y la división de Soler por el flanco, desbaratando por completo la línea realista y permitiendo el ingreso triunfal a Santiago el 14 de febrero.",
    datosAnecdoticos:
      "En el momento más crítico de la jornada, O'Higgins arengó a sus hombres al grito de «¡O vivir con honor o morir con gloria! ¡El que sea valiente, que me siga!». La victoria dio inicio al periodo de la Patria Nueva y llevó a la designación de Bernardo O'Higgins como Director Supremo.",
    libroRecomendado: {
      titulo: "San Martín y el Ejército de los Andes / Historia General de Chile (Tomo XI)",
      autor: "Diego Barros Arana / Bartolomé Mitre",
      descripcion:
        "Análisis detallado de la estrategia del Cruce de los Andes y de la maniobra de pinza ejecutada en la Cuesta de Chacabuco.",
    },
    museoRecomendado: {
      nombre: "Monumento Histórico a la Batalla de Chacabuco y Museo Histórico y Militar",
      ubicacion: "Cuesta de Chacabuco, Colina / Blanco Encalada 1550, Santiago",
      descripcion:
        "El monolito y parque conmemorativo en Chacabuco junto a las salas del Museo Histórico y Militar permiten recorrer los planos y reliquias de la campaña de 1817.",
    },
    medallaHonor: "Medalla al Honor: Vencedor de Chacabuco (1817)",
    tipoAnimacionBatalla: "chacabuco-pincer",
    preguntaTrivia:
      "¿Qué maniobra táctica diseñó José de San Martín en Chacabuco el 12 de febrero de 1817 junto a las divisiones de Soler y O'Higgins para derrotar a Rafael Maroto?",
    opciones: [
      "Un ataque envolvente en pinza con dos columnas combinando infantería y caballería",
      "Un desembarco anfibio desde la costa de Valparaíso",
      "Un asedio de artillería prolongado durante seis semanas",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 350,
    lat: -32.9922,
    lng: -70.6845,
    esHitoReal: true,
  },
  {
    id: "batalla-de-maipu-1818",
    nombre: "Batalla de Maipú (5 de abril de 1818)",
    categoria: "Batallas Históricas",
    rareza: "Legendario",
    epoca: "5 de abril de 1818 · Lomas Blancas y Hacienda Lo Espejo, Maipú",
    ubicacionCorta: "Campo de Batalla de Maipú, RM",
    descripcionCorta:
      "La batalla definitiva que selló para siempre la Independencia de Chile: tras el revés de Cancha Rayada, el Ejército Unido derrotó a Mariano Osorio en los llanos de Maipú y culminó en el histórico Abrazo de Maipú.",
    historia:
      "Apenas diecisiete días después del descalabro nocturno de Cancha Rayada, el Ejército Unido Libertador —reorganizado febrilmente por José de San Martín, Bernardo O'Higgins y Manuel Rodríguez— se desplegó en las lomas del llano del Maipo el domingo 5 de abril de 1818 para detener el avance de las tropas realistas de Mariano Osorio sobre Santiago.\n\nTras un feroz duelo de artillería y el asalto decisivo de las reservas patriotas sobre el cerro triangular de los realistas, la resistencia española se concentró en las casas de la Hacienda Lo Espejo, donde fue definitivamente rendida al caer la tarde. Con el triunfo asegurado llegó al campo de batalla Bernardo O'Higgins —con el brazo derecho herido en Cancha Rayada—, fundiéndose con San Martín en el inmortal Abrazo de Maipú.",
    datosAnecdoticos:
      "Al estrechar la mano y abrazar a San Martín sobre los caballos, O'Higgins exclamó: «¡Gloria al salvador de Chile!», a lo que el general argentino respondió: «General, Chile no olvidará jamás el nombre del ilustre inválido que el día de hoy se presentó al campo de batalla». Poco después se levantó en el lugar el Templo Votivo de Maipú en cumplimiento de la promesa a la Virgen del Carmen.",
    libroRecomendado: {
      titulo: "La Batalla de Maipú (5 de abril de 1818)",
      autor: "Benjamín Vicuña Mackenna / Estado Mayor del Ejército de Chile",
      descripcion:
        "Estudio táctico e histórico de los movimientos de infantería, caballería y artillería que aseguraron la emancipación chilena.",
    },
    museoRecomendado: {
      nombre: "Museo del Carmen de Maipú (Santuario Nacional)",
      ubicacion: "Camino a Rinconada 700, Maipú, Santiago",
      descripcion:
        "Ubicado en el mismísimo escenario histórico de la batalla: exhibe carrozas coloniales, armamento, pinturas monumentales del Abrazo de Maipú y reliquias de 1818.",
    },
    medallaHonor: "Medalla al Honor: Libertador de Chile (1818)",
    tipoAnimacionBatalla: "maipu-embrace",
    preguntaTrivia:
      "¿Qué célebre gesto histórico protagonizaron Bernardo O'Higgins y José de San Martín al concluir la Batalla de Maipú el 5 de abril de 1818?",
    opciones: [
      "La firma del Tratado de Lircay",
      "El Abrazo de Maipú, con O'Higgins herido en su brazo derecho",
      "La inauguración del Ferrocarril al Sur",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.5106,
    lng: -70.7645,
    esHitoReal: true,
  },
  {
    id: "motin-de-urriola-1851",
    nombre: "Motín de Urriola o Jornada del 20 de Abril (20 de abril de 1851)",
    categoria: "Batallas Históricas",
    rareza: "Raro",
    epoca: "20 de abril de 1851 · Alameda con Cerro Santa Lucía, Santiago",
    ubicacionCorta: "Alameda / Cerro Santa Lucía, Santiago Centro",
    descripcionCorta:
      "Sangriento alzamiento cívico-militar encabezado por el coronel Pedro Urriola y miembros de la Sociedad de la Igualdad contra la candidatura conservadora de Manuel Montt en las calles céntricas de Santiago.",
    historia:
      "Al amanecer del Domingo de Resurrección 20 de abril de 1851, el coronel Pedro Urriola sublevó al Batallón Valdivia con el apoyo de artesanos, jóvenes liberales e integrantes de la Sociedad de la Igualdad para impedir la elección presidencial de Manuel Montt y reformar la Constitución de 1833.\n\nLos insurrectos intentaron tomar el cuartel de artillería al pie del Cerro Santa Lucía y levantaron barricadas en la Alameda de las Delicias. El general Manuel Bulnes —aún Presidente de la República— asumió personalmente el mando de las fuerzas leales al gobierno. Tras horas de combates callejeros con fusilería y cañones en pleno centro, el coronel Urriola cayó abatido por un disparo de francotirador frente al Santa Lucía, sellando la derrota del levantamiento y anticipando la Revolución de 1851.",
    datosAnecdoticos:
      "Durante la jornada combatieron lado a lado soldados veteranos y jóvenes intelectuales como Benjamín Vicuña Mackenna, Francisco Bilbao y Eusebio Lillo —autor de la letra del Himno Nacional—, muchos de los cuales debieron huir al exilio tras la derrota.",
    libroRecomendado: {
      titulo: "Historia de la Jornada del 20 de Abril de 1851",
      autor: "Benjamín Vicuña Mackenna",
      descripcion:
        "Crónica testimonial escrita por uno de los propios protagonistas jóvenes de las barricadas de la Alameda y el Santa Lucía.",
    },
    museoRecomendado: {
      nombre: "Cerro Santa Lucía (Huelén) y Biblioteca Nacional de Chile",
      ubicacion: "Alameda con Santa Lucía, Santiago Centro",
      descripcion:
        "Recorrer el borde sur del Cerro Santa Lucía hacia la Alameda permite situar exactamente el emplazamiento del antiguo cuartel de artillería y los combates de 1851.",
    },
    medallaHonor: "Medalla al Honor: Cronista de la Alameda (1851)",
    tipoAnimacionBatalla: "alameda-barricades",
    preguntaTrivia:
      "¿Qué figura política y militar asumió personalmente la defensa del gobierno en las calles de Santiago durante el Motín de Urriola del 20 de abril de 1851?",
    opciones: [
      "El general y presidente Manuel Bulnes",
      "El almirante Lord Thomas Cochrane",
      "El general Manuel Baquedano",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 250,
    lat: -33.4425,
    lng: -70.6448,
    esHitoReal: true,
  },
  {
    id: "guerra-civil-santiago-1891",
    nombre: "Saqueo y Ocupación de Santiago en la Guerra Civil (28 y 29 de agosto de 1891)",
    categoria: "Batallas Históricas",
    rareza: "Legendario",
    epoca: "28 y 29 de agosto de 1891 · Entorno La Moneda y Centro de Santiago",
    ubicacionCorta: "Palacio de La Moneda / Centro de Santiago",
    descripcionCorta:
      "Tras las batallas de Concón y Placilla que pusieron fin a la Guerra Civil de 1891, el presidente José Manuel Balmaceda entregó el mando al general Manuel Baquedano mientras Santiago vivía horas dramáticas de saqueos y ocupación militar.",
    historia:
      "El 28 de agosto de 1891, al confirmarse en Santiago la derrota definitiva del ejército balmacedista en la Batalla de Placilla (Valparaíso), el presidente José Manuel Balmaceda delegó el mando en el respetado general Manuel Baquedano para evitar un baño de sangre en la capital y buscó asilo en la legación de Argentina.\n\nDurante la noche del 28 y la jornada del 29 de agosto, antes de que las columnas victoriosas del Ejército Congresista completaran la ocupación formal de Santiago y el entorno de La Moneda, turbas desbordadas protagonizaron violentos saqueos e incendios contra decenas de residencias, imprentas y clubes vinculados a partidarios de Balmaceda, cerrando trágicamente la Guerra Civil de 1891 y dando paso al régimen parlamentario.",
    datosAnecdoticos:
      "El general Manuel Baquedano ejerció el poder provisional durante apenas tres días (29 al 31 de agosto) hasta traspasar el mando a la Junta de Gobierno encabezada por Jorge Montt. Semanas después, el 19 de septiembre de 1891 —al día siguiente de expirar su mandato constitucional—, Balmaceda se quitó la vida en la legación argentina.",
    libroRecomendado: {
      titulo: "Historia de Chile (1891–1973) · La Guerra Civil de 1891",
      autor: "Gonzalo Vial Correa / Alejandro San Francisco",
      descripcion:
        "Investigaciones históricas de referencia sobre el quiebre institucional de 1891, las batallas de Concón y Placilla y los dramáticos días de agosto en Santiago.",
    },
    museoRecomendado: {
      nombre: "Palacio de La Moneda (Centro Cultural) y Museo Histórico Nacional",
      ubicacion: "Plaza de la Ciudadanía / Plaza de Armas 951, Santiago Centro",
      descripcion:
        "Sus archivos fotográficos y colecciones documentan el fin del gobierno de Balmaceda, la entrada de las tropas congresistas y la transición al Chile parlamentario.",
    },
    medallaHonor: "Medalla al Honor: Testigo de la Crisis del 91 (1891)",
    tipoAnimacionBatalla: "santiago-1891",
    preguntaTrivia:
      "¿A qué célebre militar entregó el mando provisional el presidente José Manuel Balmaceda en Santiago la noche del 28 de agosto de 1891 tras la Batalla de Placilla?",
    opciones: [
      "Al general Manuel Baquedano",
      "Al general José de San Martín",
      "Al coronel Pedro Urriola",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4429,
    lng: -70.6539,
    esHitoReal: true,
  },
  {
    id: "avistamiento-ufologico-embalse-el-yeso",
    nombre: "Embalse El Yeso · Avistamientos Ufológicos de la Cordillera",
    categoria: "Lugar de Avistamiento Ufológico",
    rareza: "Legendario",
    epoca: "Siglos XX–XXI · 2.500 m s. n. m., Cajón del Maipo, San José de Maipo",
    ubicacionCorta: "Embalse El Yeso, Cajón del Maipo, RM",
    descripcionCorta:
      "A 2.500 metros de altura en plena Cordillera de los Andes, las aguas turquesas del Embalse El Yeso y el Cajón del Maipo son uno de los escenarios más célebres de Chile para reportes de luces anómalas, esferas luminosas y platillos voladores.",
    historia:
      "Inaugurado en 1964 tras casi una década de obras de ingeniería en la alta montaña del Cajón del Maipo para abastecer de agua potable a Santiago, el Embalse El Yeso se convirtió rápidamente en uno de los enclaves cordilleranos con mayor concentración de reportes de fenómenos aéreos anómalos (OVNI / UAP) de la zona central de Chile.\n\nDesde fines de los años 1960 hasta la actualidad, excursionistas, arrieros, astrónomos aficionados y trabajadores de la cuenca del río Yeso han documentado esferas luminosas silenciosas, discos metálicos suspendidos sobre las cumbres nevadas y desplazamientos en ángulo recto sobre el espejo de agua. La zona del Cajón del Maipo —junto con sectores vecinos como El Melocotón y El Alfalfal— figura recurrentemente en la prensa chilena y en los archivos de investigación ufológica y de la SEFAA (ex CEFAA, organismo dependiente de la DGAC).",
    leyendasUrbanas:
      "Quienes acampan de noche en los alrededores del Embalse El Yeso relatan que, cuando el cielo andino queda completamente despejado y sin contaminación lumínica, objetos discoidales difuminados en un halo turquesa descienden en completo silencio sobre la presa antes de desaparecer a gran velocidad tras los picos cordilleranos.\n\nEntre los lugareños del Cajón del Maipo persiste la creencia de que las altas reservas de agua dulce y los cordones minerales de los Andes actúan como una ruta habitual de paso para estas misteriosas luces nocturnas.",
    libroRecomendado: {
      titulo: "OVNIS en Chile: Historia de los Avistamientos y Casos Documentados",
      autor: "Rodrigo Fuenzalida / Archivos de Ufología Chilena",
      descripcion:
        "Recopilación de testimonios, registros fotográficos y casos emblemáticos ocurridos en la Cordillera de los Andes, el Cajón del Maipo y el territorio chileno.",
    },
    museoRecomendado: {
      nombre: "Observatorio Turístico del Cajón del Maipo / Mirador Embalse El Yeso",
      ubicacion: "Ruta G-455, San José de Maipo, Región Metropolitana",
      descripcion:
        "Uno de los cielos más limpios cerca de Santiago para la observación astronómica y el avistamiento nocturno sobre los contrafuertes andinos.",
    },
    preguntaTrivia:
      "¿A qué altura aproximada sobre el nivel del mar se encuentra el Embalse El Yeso en el Cajón del Maipo, célebre por sus cielos despejados y reportes ufológicos?",
    opciones: [
      "500 metros sobre el nivel del mar",
      "2.500 metros sobre el nivel del mar",
      "5.800 metros sobre el nivel del mar",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.6758,
    lng: -70.0882,
    esHitoReal: true,
  },
  {
    id: "claudio-gay-naturalista",
    nombre: "Claudio Gay — El Naturalista que Cartografió Chile",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1800–1873 · Museo Nacional de Historia Natural (interior Quinta Normal), Santiago",
    ubicacionCorta: "Museo Nacional de Historia Natural (Quinta Normal), Santiago",
    descripcionCorta:
      "Naturalista e historiador francés que fundó en 1830 el Gabinete de Historia Natural de Santiago y publicó la monumental Historia Física y Política de Chile en 30 volúmenes.",
    historia:
      "Naturalista e historiador francés nacido en 1800, llegó a Chile en 1828 contratado para enseñar física y química, pero dedicó más de una década a recorrer el país recolectando flora, fauna, minerales y documentos. Fundó en 1830 el Gabinete de Historia Natural de Santiago (actual Museo Nacional de Historia Natural) y publicó la monumental Historia Física y Política de Chile en 30 volúmenes, acompañada de un atlas ilustrado que dio a conocer al mundo la biodiversidad y geografía chilena.",
    libroRecomendado: {
      titulo: "Atlas de la Historia Física y Política de Chile (1854)",
      autor: "Claudio Gay",
      descripcion:
        "Atlas ilustrado que acompaña su monumental obra de 30 volúmenes y dio a conocer al mundo la biodiversidad, geografía y costumbres de Chile.",
    },
    museoRecomendado: {
      nombre: "Museo Nacional de Historia Natural (MNHN) y Parque Quinta Normal",
      ubicacion: "Interior Parque Quinta Normal, Santiago",
      descripcion:
        "Ubicado dentro del Parque Quinta Normal, donde se conservan sus herbarios originales y colecciones fundacionales.",
    },
    preguntaTrivia:
      "¿En qué año fundó Claudio Gay el Gabinete de Historia Natural en Santiago?",
    opciones: ["1810", "1830", "1872"],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4422,
    lng: -70.6819,
    esHitoReal: true,
  },
  {
    id: "joaquin-toesca-arquitecto",
    nombre: "Joaquín Toesca — El Arquitecto del Santiago Neoclásico",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1752–1799 · Palacio de La Moneda (Plaza de la Constitución / Moneda), Santiago Centro",
    ubicacionCorta: "Palacio de La Moneda, Santiago Centro",
    descripcionCorta:
      "Arquitecto italiano que introdujo el estilo neoclásico en Chile y diseñó la Real Casa de Moneda, la fachada de la Catedral de Santiago, el Cabildo y los tajamares del Mapocho.",
    historia:
      "Arquitecto italiano nacido en Roma en 1752 y formado bajo el maestro Francesco Sabatini, arribó a Santiago en 1780 para dirigir las obras de la Catedral Metropolitana. Introdujo el estilo neoclásico en Chile y diseñó las obras civiles y religiosas más monumentales de finales de la Colonia: la Real Casa de Moneda (actual Palacio de La Moneda), la fachada de la Catedral de Santiago, el edificio del Cabildo y los tajamares de ladrillo del río Mapocho para proteger la ciudad de las inundaciones.",
    libroRecomendado: {
      titulo: "Joaquín Toesca: Arquitecto y Maestro",
      autor: "Gabriel Guarda",
      descripcion:
        "Estudio de referencia sobre la vida, formación romana y legado arquitectónico neoclásico de Joaquín Toesca en Santiago.",
    },
    museoRecomendado: {
      nombre: "Palacio de La Moneda y Catedral Metropolitana de Santiago",
      ubicacion: "Plaza de la Constitución / Plaza de Armas, Santiago Centro",
      descripcion:
        "Las dos obras civiles y religiosas más emblemáticas diseñadas por Toesca en el corazón histórico de la capital.",
    },
    preguntaTrivia:
      "¿Para qué institución colonial fue diseñado originalmente el Palacio de La Moneda por Joaquín Toesca?",
    opciones: [
      "El Tribunal de la Inquisición",
      "La Real Casa de Moneda para acuñar dinero",
      "La residencia del Gobernador",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4429,
    lng: -70.6539,
    esHitoReal: true,
  },
  {
    id: "andres-bello-humanista",
    nombre: "Andrés Bello — El Humanista y Fundador de la Universidad de Chile",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1781–1865 · Casa Central de la Universidad de Chile (Alameda 1058), Santiago Centro",
    ubicacionCorta: "Casa Central Universidad de Chile (Alameda 1058), Santiago Centro",
    descripcionCorta:
      "Filólogo, jurista, poeta y filósofo radicado en Santiago en 1829: primer rector de la Universidad de Chile (1843), redactor del Código Civil de 1855 y autor de la Gramática castellana.",
    historia:
      "Filólogo, jurista, poeta y filósofo nacido en Caracas en 1781, se radicó en Santiago en 1829 tras vivir en Londres. Fue el primer rector de la Universidad de Chile (inaugurada en 1843), redactó el Código Civil de Chile de 1855 —modelo jurídico para toda Hispanoamérica—, escribió la Gramática de la lengua castellana destinada al uso de los americanos y dirigió el periódico El Araucano, sentando las bases institucionales e intelectuales de la República.",
    libroRecomendado: {
      titulo: "Gramática de la lengua castellana (1847)",
      autor: "Andrés Bello",
      descripcion:
        "Obra fundacional de la filología hispanoamericana escrita en Santiago y destinada al uso de los americanos.",
    },
    museoRecomendado: {
      nombre: "Casa Central de la Universidad de Chile (Salón de Honor y Archivo Central Andrés Bello)",
      ubicacion: "Av. Libertador Bernardo O'Higgins 1058, Santiago Centro",
      descripcion:
        "Recinto patrimonial donde se custodian manuscritos, primeras ediciones y el legado intelectual del primer rector de la Universidad de Chile.",
    },
    preguntaTrivia:
      "¿En qué año asumió Andrés Bello como primer rector de la Universidad de Chile?",
    opciones: ["1818", "1843", "1865"],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4445,
    lng: -70.6509,
    esHitoReal: true,
  },
  {
    id: "eloisa-diaz-primera-medica",
    nombre: "Eloísa Díaz — La Primera Médica de Chile y Sudamérica",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1866–1950 · Facultad de Medicina U. de Chile / Hospital San José antiguo, Independencia",
    ubicacionCorta: "Av. Independencia 1027, Independencia",
    descripcionCorta:
      "Titulada el 2 de enero de 1887 tras el Decreto Amunátegui (1877), se convirtió en la primera médica cirujana de Chile y América del Sur e impulsó la salud preventiva y escolar.",
    historia:
      "Nacida en Santiago en 1866, ingresó a estudiar medicina tras la promulgación del Decreto Amunátegui (1877) que permitió a las mujeres acceder a la universidad. El 2 de enero de 1887 se tituló como médica cirujana, convirtiéndose en la primera mujer en obtener ese grado en Chile y América del Sur. Impulsó la medicina preventiva escolar, la vacunación obligatoria, los desayunos escolares y la creación de policlínicos para madres y niños en los barrios vulnerables de Santiago.",
    libroRecomendado: {
      titulo: "Eloísa Díaz Insunza: Entre la medicina, la psicología y la educación",
      autor: "María José Correa",
      descripcion:
        "Investigación histórica sobre la trayectoria pionera de Eloísa Díaz en la medicina social, la infancia y la salud pública chilena.",
    },
    museoRecomendado: {
      nombre: "Museo Nacional de Medicina Enrique Laval",
      ubicacion: "Av. Independencia 1027, Facultad de Medicina U. de Chile",
      descripcion:
        "Resguarda instrumentos médicos históricos, documentos y la memoria de las primeras médicas formadas en la Universidad de Chile.",
    },
    preguntaTrivia:
      "¿Qué decreto de 1877 permitió a Eloísa Díaz ingresar a estudiar medicina en la Universidad de Chile?",
    opciones: [
      "El Decreto Amunátegui",
      "La Ley de Instrucción Primaria",
      "El Decreto Balmaceda",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4218,
    lng: -70.6534,
    esHitoReal: true,
  },
  {
    id: "rodulfo-amando-philippi",
    nombre: "Rodulfo Amando Philippi — El Gran Investigador de la Naturaleza Chilena",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Raro",
    epoca: "1808–1904 · Quinta Normal / Paseo de las Palmeras (antiguo Jardín Botánico), Santiago",
    ubicacionCorta: "Quinta Normal / Paseo de las Palmeras, Santiago",
    descripcionCorta:
      "Naturalista, zoólogo y botánico alemán que dirigió el Museo Nacional de Historia Natural durante 44 años, describió más de 3.700 especies nuevas y creó el primer Jardín Botánico de Santiago.",
    historia:
      "Naturalista, zoólogo y botánico alemán nacido en 1808, llegó a Chile en 1851 y asumió la dirección del Museo Nacional de Historia Natural en 1853, cargo que ejerció durante 44 años. Describió más de 3.700 especies nuevas de plantas y animales chilenos, creó el primer Jardín Botánico en la Quinta Normal, exploró el desierto de Atacama y formó a toda una generación de científicos nacionales.",
    libroRecomendado: {
      titulo: "Viaje al Desierto de Atacama (1860)",
      autor: "Rodulfo Amando Philippi",
      descripcion:
        "Crónica científica de su célebre expedición naturalista por el norte chileno, acompañada de valiosas observaciones botánicas y geográficas.",
    },
    museoRecomendado: {
      nombre: "Parque Quinta Normal y Museo Nacional de Historia Natural",
      ubicacion: "Parque Quinta Normal, Santiago",
      descripcion:
        "Entorno del histórico Jardín Botánico de Santiago y del museo que Philippi dirigió y enriqueció durante más de cuatro décadas.",
    },
    preguntaTrivia:
      "¿Cuántos años dirigió Rodulfo Amando Philippi el Museo Nacional de Historia Natural de Santiago?",
    opciones: ["12 años", "44 años", "20 años"],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.4408,
    lng: -70.6805,
    esHitoReal: true,
  },
  {
    id: "pedro-lira-pintura-chilena",
    nombre: "Pedro Lira — El Maestro Fundador de la Pintura Chilena",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1845–1912 · Museo Nacional de Bellas Artes (Parque Forestal s/n), Santiago Centro",
    ubicacionCorta: "Museo Nacional de Bellas Artes (Parque Forestal), Santiago",
    descripcionCorta:
      "Pintor y crítico de arte fundador del Museo Nacional de Bellas Artes (1880), director de la Escuela de Bellas Artes y autor de La fundación de Santiago (1888) y El niño enfermo.",
    historia:
      "Pintor y crítico de arte nacido en Santiago en 1845, se formó en Europa y dedicó su vida a profesionalizar las artes visuales en Chile. Fue uno de los fundadores del Museo Nacional de Bellas Artes (en 1880, originalmente en el Partenón de la Quinta Normal), dirigió la Escuela de Bellas Artes y pintó obras maestras del realismo histórico y del paisaje nacional, como La fundación de Santiago (1888) y El niño enfermo.",
    libroRecomendado: {
      titulo: "Historia de la Pintura en Chile",
      autor: "Antonio Romera",
      descripcion:
        "Obra clásica de historia del arte chileno que sitúa a Pedro Lira como uno de los grandes maestros fundadores de la pintura nacional.",
    },
    museoRecomendado: {
      nombre: "Museo Nacional de Bellas Artes (MNBA) y Parque Forestal",
      ubicacion: "José Miguel de la Barra 650, Parque Forestal, Santiago Centro",
      descripcion:
        "Exhibe su monumental tela La fundación de Santiago y valiosas obras del realismo y paisajismo chileno del siglo XIX.",
    },
    preguntaTrivia:
      "¿Qué célebre cuadro histórico de gran formato pintado por Pedro Lira en 1888 representa a Pedro de Valdivia en el cerro Huelén?",
    opciones: [
      "El Abrazo de Maipú",
      "La fundación de Santiago",
      "La Batalla de Rancagua",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4354,
    lng: -70.6435,
    esHitoReal: true,
  },
  {
    id: "rebeca-matte-escultora",
    nombre: "Rebeca Matte — La Primera Escultora Monumental de Chile",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1875–1929 · Frontis Museo Nacional de Bellas Artes (Parque Forestal), Santiago",
    ubicacionCorta: "Frontis MNBA · Escultura Ícaro y Dédalo, Parque Forestal",
    descripcionCorta:
      "Formada en Roma y París bajo la influencia de Rodin y autora de la emblemática escultura en bronce Unidos en la Gloria y en la Muerte (Ícaro y Dédalo), instalada en 1930 frente al MNBA.",
    historia:
      "Escultora nacida en Santiago en 1875, rompió los moldes sociales de su época para formarse en Roma y París bajo la influencia de Auguste Rodin. Fue la primera mujer chilena en ser nombrada profesora honoraria de la Academia de Bellas Artes de Florencia. Su obra maestra en bronce, Unidos en la Gloria y en la Muerte (conocida popularmente como Ícaro y Dédalo), fue instalada en 1930 frente al Museo Nacional de Bellas Artes y se convirtió en un símbolo escultórico de la ciudad.",
    libroRecomendado: {
      titulo: "Rebeca Matte: Vida y Obra",
      autor: "Isabel Cruz de Amenábar",
      descripcion:
        "Monografía dedicada a la trayectoria internacional, sensibilidad escultórica y obras monumentales de la primera gran escultora chilena.",
    },
    museoRecomendado: {
      nombre: "Parque Forestal (frontis del MNBA) y Museo Nacional de Bellas Artes",
      ubicacion: "Frontis del MNBA, Parque Forestal, Santiago Centro",
      descripcion:
        "Frente al acceso del museo se alza Unidos en la Gloria y en la Muerte, complementada por otras esculturas de Rebeca Matte en las salas permanentes.",
    },
    preguntaTrivia:
      "¿Qué figuras mitológicas representa la escultura de bronce de Rebeca Matte ubicada frente al Museo Nacional de Bellas Artes?",
    opciones: [
      "Prometeo y Pandora",
      'Ícaro y Dédalo ("Unidos en la Gloria y en la Muerte")',
      "Apolo y Dafne",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4351,
    lng: -70.6438,
    esHitoReal: true,
  },
  {
    id: "benjamin-vicuna-mackenna",
    nombre: "Benjamín Vicuña Mackenna — El Transformador Urbano e Historiador de Santiago",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1831–1886 · Cerro Santa Lucía (Terraza Neptuno / Plaza Pedro de Valdivia), Santiago Centro",
    ubicacionCorta: "Cerro Santa Lucía (Terraza Neptuno), Santiago Centro",
    descripcionCorta:
      "Historiador, periodista e intendente de Santiago (1872–1875) que escribió más de cien libros y transformó el Cerro Santa Lucía en un paseo público, trazó el Camino de Cintura y creó el Parque Cousiño.",
    historia:
      "Historiador, periodista, político e intendente de Santiago (1872–1875), nacido en la capital en 1831. Escribió más de un centenar de libros y crónicas históricas rescatando el pasado colonial y republicano de Chile. Como intendente, ejecutó una modernización sin precedentes: transformó el árido peñón del Cerro Santa Lucía en un paseo público arbolado, trazó el Camino de Cintura (actuales avenidas Vicuña Mackenna, Matta y Blanco Encalada), canalizó sectores del Mapocho y creó el Parque Cousiño (hoy Parque O'Higgins).",
    libroRecomendado: {
      titulo: "Historia Crítica y Social de la Ciudad de Santiago (1869)",
      autor: "Benjamín Vicuña Mackenna",
      descripcion:
        "Clásico imprescindible para comprender el nacimiento, las costumbres y la evolución urbana de la capital chilena.",
    },
    museoRecomendado: {
      nombre: "Cerro Santa Lucía y Museo Benjamín Vicuña Mackenna",
      ubicacion: "Cerro Santa Lucía / Av. Vicuña Mackenna 94, Providencia",
      descripcion:
        "El paseo del Santa Lucía y la antigua casa-museo del intendente conservan planos urbanos, retratos y su valiosa biblioteca histórica.",
    },
    preguntaTrivia:
      "¿Qué cerro rocoso del centro de Santiago transformó Benjamín Vicuña Mackenna en un paseo público con jardines, fuentes y terrazas entre 1872 y 1874?",
    opciones: [
      "Cerro Blanco",
      "Cerro Santa Lucía (Huelén)",
      "Cerro Renca",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4402,
    lng: -70.6438,
    esHitoReal: true,
  },
  {
    id: "gabriela-mistral-nobel",
    nombre: "Gabriela Mistral — La Primera Nobel Latinoamericana en las Aulas de Santiago",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1889–1957 · Liceo N° 6 Teresa Prats / Biblioteca Nacional de Chile (Alameda 651), Santiago Centro",
    ubicacionCorta: "Biblioteca Nacional de Chile (Alameda 651), Santiago Centro",
    descripcionCorta:
      "Lucila Godoy Alcayaga dirigió el Liceo N° 6 de Niñas en Santiago, recibió en 1945 el primer Premio Nobel de Literatura para América Latina y legó manuscritos esenciales a la Biblioteca Nacional.",
    historia:
      "Lucila Godoy Alcayaga, nacida en Vicuña en 1889, desarrolló una intensa labor pedagógica y literaria en Santiago durante la década de 1920, dirigiendo el Liceo N° 6 de Niñas de la capital y publicando parte fundamental de su obra poética y educativa. En 1945 recibió el Premio Nobel de Literatura, convirtiéndose en la primera persona de América Latina en obtenerlo, dejando además un legado invaluable de archivos manuscritos resguardados en la Biblioteca Nacional de Chile.",
    libroRecomendado: {
      titulo: "Desolación (1922) y Tala (1938)",
      autor: "Gabriela Mistral",
      descripcion:
        "Dos cumbres de la poesía hispanoamericana que consagraron universalmente la voz lírica y humanista de Gabriela Mistral.",
    },
    museoRecomendado: {
      nombre: "Biblioteca Nacional de Chile (Sala Medina / Archivo del Escritor) y Centro Cultural Gabriela Mistral (GAM)",
      ubicacion: "Alameda 651 / Alameda 227, Santiago Centro",
      descripcion:
        "La Biblioteca Nacional resguarda sus manuscritos y cartas originales, mientras el GAM celebra su memoria cultural en plena Alameda.",
    },
    preguntaTrivia:
      "¿En qué año recibió Gabriela Mistral el Premio Nobel de Literatura?",
    opciones: ["1932", "1945", "1971"],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.4422,
    lng: -70.6456,
    esHitoReal: true,
  },
  {
    id: "claudio-arrau-pianista",
    nombre: "Claudio Arrau — El Pianista Prodigio del Barrio Yungay",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1903–1991 · Teatro Municipal de Santiago (Agustinas 794), Santiago Centro",
    ubicacionCorta: "Teatro Municipal de Santiago (Agustinas 794), Santiago Centro",
    descripcionCorta:
      "Ofreció su primer concierto a los cinco años, debutó en el Teatro Municipal antes de ser becado a Berlín en 1911 y protagonizó un inolvidable regreso a Santiago en 1984.",
    historia:
      "Nacido en Chillán en 1903, ofreció su primer concierto en Santiago a los cinco años y debutó en el Teatro Municipal de Santiago antes de recibir una beca del Congreso chileno en 1911 para estudiar en Berlín. Reconocido mundialmente como uno de los intérpretes más profundos de Beethoven, Liszt, Chopin y Brahms del siglo XX, regresó triunfalmente a Santiago en 1984 tras décadas de ausencia en una presentación histórica que paralizó culturalmente a la ciudad.",
    libroRecomendado: {
      titulo: "Conversaciones con Arrau",
      autor: "Joseph Horowitz",
      descripcion:
        "Diálogos profundos sobre la técnica pianística, la interpretación musical y la extraordinaria trayectoria internacional del maestro chileno.",
    },
    museoRecomendado: {
      nombre: "Teatro Municipal de Santiago (Monumento Nacional)",
      ubicacion: "Agustinas 794, Santiago Centro",
      descripcion:
        "Escenario histórico donde debutó de niño y donde protagonizó su emotivo retorno en 1984 frente al público santiaguino.",
    },
    preguntaTrivia:
      "¿A qué edad ofreció Claudio Arrau su primer recital público en Chile antes de ser becado a Alemania?",
    opciones: ["A los 5 años", "A los 15 años", "A los 21 años"],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4411,
    lng: -70.6476,
    esHitoReal: true,
  },
  {
    id: "ernestina-perez-medicina",
    nombre: "Ernestina Pérez — Pionera de la Medicina y la Higiene Social",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Raro",
    epoca: "1865–1951 · Hospital San Juan de Dios antiguo / Entorno Alameda con Matucana, Santiago",
    ubicacionCorta: "Entorno Alameda con Matucana (Estación Central / Quinta Normal)",
    descripcionCorta:
      "Titulada médica cirujana en enero de 1887 siete días después de Eloísa Díaz, primera mujer sudamericana en la Academia de Medicina de Berlín y líder de campañas sanitarias en Santiago.",
    historia:
      "Nacida en Valparaíso en 1865 y formada en Santiago junto a Eloísa Díaz, se tituló como médica cirujana en la Universidad de Chile apenas siete días después de su compañera, en enero de 1887. Fue la primera mujer sudamericana aceptada en la Academia de Medicina de Berlín, especializándose en ginecología y puericultura. En Santiago lideró campañas sanitarias contra el cólera, el alcoholismo y la mortalidad infantil, fundando la Asociación de Mujeres Universitarias de Chile.",
    libroRecomendado: {
      titulo: "Mujeres Chilenas: Fragmentos de una Historia",
      autor: "Sonia Montecino",
      descripcion:
        "Recorrido histórico por el aporte transformador de pioneras chilenas de la ciencia, la educación y la medicina social como Ernestina Pérez.",
    },
    museoRecomendado: {
      nombre: "Museo Nacional de Medicina Enrique Laval",
      ubicacion: "Av. Independencia 1027, Santiago",
      descripcion:
        "Conserva colecciones y registros históricos de la medicina preventiva, la ginecología y las campañas sanitarias chilenas de fines del siglo XIX.",
    },
    preguntaTrivia:
      "¿En qué ciudad europea se perfeccionó Ernestina Pérez tras titularse en Santiago en 1887?",
    opciones: ["Madrid", "Berlín", "Londres"],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.4458,
    lng: -70.6792,
    esHitoReal: true,
  },
  {
    id: "pablo-neruda-la-chascona",
    nombre: "Pablo Neruda — El Poeta de La Chascona a los Pies del San Cristóbal",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1904–1973 · Casa Museo La Chascona (Fernando Márquez de la Plata 0192, Bellavista), Providencia",
    ubicacionCorta: "Casa Museo La Chascona (Barrio Bellavista), Providencia",
    descripcionCorta:
      "Premio Nobel de Literatura 1971: construyó en la década de 1950 a los pies del Cerro San Cristóbal su célebre casa La Chascona, bautizada en honor a Matilde Urrutia.",
    historia:
      "Neftalí Reyes Basoalto (1904–1973), ganador del Premio Nobel de Literatura en 1971, vivió su etapa universitaria en el barrio República y Maruri de Santiago, donde escribió Veinte poemas de amor y una canción desesperada (1924). En la década de 1950 construyó en los faldeos del Cerro San Cristóbal su célebre casa santiaguina La Chascona, bautizada así en honor a la cabellera rojiza de Matilde Urrutia, convirtiéndola en un refugio lleno de arte, mascarones de proa, libros raros y tertulias literarias.",
    libroRecomendado: {
      titulo: "Confieso que he vivido (Memorias) y Canto General",
      autor: "Pablo Neruda",
      descripcion:
        "Sus memorias literarias y su gran epopeya americana, esenciales para acercarse al universo poético y vital del Nobel chileno.",
    },
    museoRecomendado: {
      nombre: "Casa Museo La Chascona y Parque Metropolitano de Santiago (Cerro San Cristóbal)",
      ubicacion: "Fernando Márquez de la Plata 0192, Barrio Bellavista, Providencia",
      descripcion:
        "Conserva sus colecciones de arte, libros raros, mascarones de proa y el célebre retrato de Matilde Urrutia pintado por Diego Rivera.",
    },
    preguntaTrivia:
      '¿En honor a quién bautizó Pablo Neruda su casa en el Barrio Bellavista de Santiago como "La Chascona"?',
    opciones: ["Gabriela Mistral", "Matilde Urrutia", "Violeta Parra"],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.4312,
    lng: -70.6345,
    esHitoReal: true,
  },
  {
    id: "violeta-parra-folclore-louvre",
    nombre: "Violeta Parra — La Investigadora del Folclore y Artista Visual del Louvre",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Legendario",
    epoca: "1917–1967 · Museo Violeta Parra (Av. Vicuña Mackenna 37), Santiago Centro",
    ubicacionCorta: "Museo Violeta Parra (Av. Vicuña Mackenna 37), Santiago Centro",
    descripcionCorta:
      "Cantautora, folklorista, pintora, ceramista y bordadora que rescató el canto campesino en Chile y en 1964 fue la primera artista latinoamericana en exponer individualmente en el Louvre.",
    historia:
      "Cantautora, folklorista, pintora, ceramista y bordadora nacida en San Carlos en 1917, realizó en Santiago y sus comunas rurales (como Barrancas y Puente Alto) una monumental labor de recopilación de décimas, cantos a lo poeta y tonadas campesinas en peligro de desaparecer. En 1964 se convirtió en la primera artista latinoamericana en exponer individualmente sus arpilleras, óleos y esculturas de alambre en el Museo de Artes Decorativas del Louvre en París, instalando luego su célebre carpa cultural en La Reina.",
    libroRecomendado: {
      titulo: "Décimas: Autobiografía en Verso (1970)",
      autor: "Violeta Parra",
      descripcion:
        "Obra maestra de la poesía popular chilena donde Violeta relata en décimas su infancia, sus viajes de recopilación y su visión del mundo.",
    },
    museoRecomendado: {
      nombre: "Museo Violeta Parra y Centro Cultural Gabriela Mistral (GAM)",
      ubicacion: "Av. Vicuña Mackenna 37 / Alameda 227, Santiago Centro",
      descripcion:
        "Espacios culturales donde se preserva y difunde su legado musical, sus arpilleras, pinturas y obras textiles originales.",
    },
    preguntaTrivia:
      "¿En qué famoso museo de París expuso Violeta Parra sus arpilleras, óleos y esculturas en 1964, siendo la primera artista latinoamericana en lograrlo de forma individual?",
    opciones: [
      "Museo de Orsay",
      "Museo del Louvre (Pabellón Marsan / Artes Decorativas)",
      "Centro Pompidou",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.4388,
    lng: -70.6349,
    esHitoReal: true,
  },
  {
    id: "jose-toribio-medina-bibliografo",
    nombre: "José Toribio Medina — El Bibliógrafo más Grande de América",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Raro",
    epoca: "1852–1930 · Sala Medina de la Biblioteca Nacional de Chile (Alameda 651), Santiago Centro",
    ubicacionCorta: "Sala Medina · Biblioteca Nacional (Alameda 651), Santiago Centro",
    descripcionCorta:
      "Historiador, bibliógrafo y numismático que publicó más de 400 obras y donó al Estado su biblioteca personal de más de 22.000 volúmenes antiguos, dando origen a la Sala Medina.",
    historia:
      "Historiador, bibliógrafo, numismático y coleccionista nacido en Santiago en 1852. Recorrió archivos de Europa y América rescatando documentos coloniales y publicando más de 400 obras sobre historia, imprenta colonial, inquisición, lenguas indígenas y monedas americanas, muchas impresas en su propia imprenta privada en calle Doce de Febrero en Santiago. Donó su biblioteca personal de más de 22.000 volúmenes antiguos y manuscritos originales al Estado de Chile, dando origen a la Sala Medina de la Biblioteca Nacional.",
    libroRecomendado: {
      titulo: "La Imprenta en Santiago de Chile desde sus orígenes hasta febrero de 1817",
      autor: "José Toribio Medina",
      descripcion:
        "Investigación bibliográfica cumbre sobre los primeros impresos y la historia editorial de la capital chilena.",
    },
    museoRecomendado: {
      nombre: "Sala Medina de la Biblioteca Nacional de Chile",
      ubicacion: "Alameda 651, Santiago Centro",
      descripcion:
        "Custodia los más de 22.000 volúmenes antiguos, incunables americanos y manuscritos coloniales donados por José Toribio Medina.",
    },
    preguntaTrivia:
      "¿A qué institución chilena donó José Toribio Medina su monumental colección de más de 22.000 libros antiguos y manuscritos coloniales?",
    opciones: [
      "Al Congreso Nacional",
      "A la Biblioteca Nacional de Chile (Sala Medina)",
      "Al Museo de Bellas Artes",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.4424,
    lng: -70.6451,
    esHitoReal: true,
  },
  {
    id: "matilde-perez-arte-cinetico",
    nombre: "Matilde Pérez — Pionera del Arte Cinético y Geométrico en Chile",
    categoria: "Saberes, Ciencia y Arte",
    rareza: "Raro",
    epoca: "1916–2014 · Entorno GAM / Paseo Ahumada, Santiago Centro",
    ubicacionCorta: "Mural Cinético / Centro de Santiago",
    descripcionCorta:
      "Pintora, escultora y artista visual santiaguina, máxima exponente del arte cinético y óptico en Chile tras perfeccionarse en París junto a Victor Vasarely en los años 1960.",
    historia:
      "Pintora, escultora y artista visual nacida en Santiago en 1916, fue la máxima exponente del arte cinético y óptico en Chile. Formada en la Escuela de Bellas Artes de la Universidad de Chile y perfeccionada en París junto a Victor Vasarely en la década de 1960, investigó el movimiento virtual, la luz, el color y la geometría en obras monumentales integradas a la arquitectura urbana de Santiago, como su célebre friso cinético El Túnel y murales geométricos en espacios públicos.",
    libroRecomendado: {
      titulo: "Matilde Pérez: El Ojo Móvil",
      autor: "Archivo Museo Nacional de Bellas Artes",
      descripcion:
        "Catálogo y estudio visual dedicado a las investigaciones ópticas, geométricas y cinéticas de Matilde Pérez.",
    },
    museoRecomendado: {
      nombre: "Museo de Arte Contemporáneo (MAC) y Museo Nacional de Bellas Artes",
      ubicacion: "Parque Forestal y Quinta Normal, Santiago",
      descripcion:
        "Resguardan y exhiben obras de arte geométrico, óptico y contemporáneo vinculadas a la trayectoria vanguardista de Matilde Pérez.",
    },
    preguntaTrivia:
      "¿Con qué corriente artística vanguardista vinculada al movimiento óptico y la geometría se consagró Matilde Pérez en Chile?",
    opciones: [
      "El Muralismo Indigenista",
      "El Arte Cinético",
      "El Surrealismo Clásico",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.4406,
    lng: -70.6502,
    esHitoReal: true,
  },
  // =========================================================================
  // FAUNA SILVESTRE DE SANTIAGO — AVISTAMIENTOS Y FÓSIL VIVIENTE
  // =========================================================================
  {
    id: "fauna-puma-lo-barnechea",
    nombre: "Puma Chileno — Corredor de Lo Barnechea y Faldeos del Manquehue",
    categoria: "Fauna Silvestre de Santiago",
    faunaSilueta: "puma",
    especie: "Puma concolor",
    rareza: "Legendario",
    epoca: "Avistamientos históricos y recientes · Precordillera Norte",
    ubicacionCorta: "Precordillera de Lo Barnechea / Los Trapenses",
    descripcionCorta:
      "El mayor felino de los Andes centrales desciende desde la cordillera por quebradas de Lo Barnechea, La Dehesa y faldeos del Cerro Manquehue, con avistamientos documentados hasta barrios urbanos de Santiago.",
    historia:
      "Conocido por los pueblos originarios como «pangui» o «león de la cordillera», el puma chileno (Puma concolor) habita históricamente la precordillera que abraza a Santiago. En las quebradas de Lo Barnechea, La Dehesa, San Carlos de Apoquindo y los faldeos del Cerro Manquehue existen corredores biológicos ancestrales que estos felinos recorren silenciosamente al amanecer y durante las noches de invierno. En distintas décadas —y especialmente en años recientes— ejemplares solitarios han descendido incluso hasta sectores residenciales de Lo Barnechea, Las Condes, Providencia y Ñuñoa, recordando a la capital que la cordillera sigue viva a pocos kilómetros de la ciudad.",
    leyendasUrbanas:
      "Los arrieros antiguos del Cajón del Arrayán aseguraban que el puma nunca ataca si percibe respeto en el caminante, y que su silueta difuminada entre los boldos y quillayes anuncia el cambio de nieve en las altas cumbres.",
    libroRecomendado: {
      titulo: "Mamíferos de Chile",
      autor: "Agustín Iriarte",
      descripcion:
        "Guía de referencia sobre la distribución, ecología y corredores precordilleranos del puma en Chile central.",
    },
    museoRecomendado: {
      nombre: "Museo Nacional de Historia Natural (MNHN) y Santuario Yerba Loca",
      ubicacion: "Quinta Normal / Camino a Farellones, Lo Barnechea",
      descripcion:
        "Exhibiciones de fauna andina nativa y senderos de interpretación ecológica en el hábitat cordillerano del puma.",
    },
    imagenUrl: "/images/fauna/puma-chileno-1898.jpg",
    creditoFoto:
      "Fotografía antigua en sepia · Archivo Naturalista de Fauna Andina (ca. 1898)",
    preguntaTrivia:
      "¿Con qué nombre mapudungun y tradicional era conocido históricamente el puma en los campos y cordilleras de Chile central?",
    opciones: ["Chingue", "Pangui", "Quique"],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.357222,
    lng: -70.497778,
    esHitoReal: true,
  },
  {
    id: "fauna-puma-quebrada-de-macul",
    nombre: "Puma de Quebrada de Macul — Guardián de la Precordillera Sur",
    categoria: "Fauna Silvestre de Santiago",
    faunaSilueta: "puma",
    especie: "Puma concolor",
    rareza: "Legendario",
    epoca: "Avistamientos en cámaras trampa y huellas · Peñalolén / La Reina",
    ubicacionCorta: "Parque Natural Quebrada de Macul, Peñalolén",
    descripcionCorta:
      "Refugio esclerófilo a los pies del Cerro San Ramón donde cámaras trampa y guardaparques han registrado el paso silencioso de pumas descendiendo hacia el valle de Santiago.",
    historia:
      "La Quebrada de Macul, en el borde oriente de Peñalolén y La Reina, conforma uno de los últimos bosques esclerófilos continuos que conectan la Sierra de Ramón con la cuenca de Santiago. Desde tiempos coloniales, los cronistas relataban el merodeo de «leones cordilleranos» en las antiguas haciendas de Macul y Peñalolén. Hoy, monitoreos científicos con cámaras trampa han confirmado la presencia activa de pumas recorriendo los senderos altos de la quebrada, cumpliendo un rol ecológico clave como depredadores tope de la precordillera metropolitana.",
    leyendasUrbanas:
      "Guardaparques y vecinos antiguos del sector cuentan que en noches despejadas de otoño puede escucharse un silbido grave y seco resonando desde las rocas del Salto de San Juan: el llamado territorial del puma entre las quebradas.",
    libroRecomendado: {
      titulo: "Fauna Silvestre de la Región Metropolitana",
      autor: "CONAF / Servicio Agrícola y Ganadero (SAG)",
      descripcion:
        "Catastro histórico y científico sobre fauna nativa y convivencia responsable en la precordillera de Santiago.",
    },
    museoRecomendado: {
      nombre: "Parque Natural Quebrada de Macul",
      ubicacion: "Final de Avenida Grecia, Peñalolén, Santiago",
      descripcion:
        "Área de conservación precordillerana con senderos de avistamiento de flora esclerófila y fauna silvestre.",
    },
    imagenUrl: "/images/fauna/puma-chileno-1898.jpg",
    creditoFoto:
      "Fotografía antigua en sepia · Archivo Naturalista de Fauna Andina (ca. 1898)",
    preguntaTrivia:
      "¿Qué formación natural de Peñalolén sirve como corredor biológico precordillerano donde se han registrado pumas con cámaras trampa?",
    opciones: [
      "Quebrada de Macul",
      "Loma de Renca",
      "Estero Lampa",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4958,
    lng: -70.5065,
    esHitoReal: true,
  },
  {
    id: "fauna-condor-andino-maipo",
    nombre: "Cóndor Andino — Señor de los Cielos del Cajón del Maipo",
    categoria: "Fauna Silvestre de Santiago",
    faunaSilueta: "condor",
    especie: "Vultur gryphus",
    rareza: "Legendario",
    epoca: "Avistamientos ancestrales · Precordillera y Cajón del Maipo",
    ubicacionCorta: "Mirador de los Cóndores / Cajón del Maipo",
    descripcionCorta:
      "Con más de tres metros de envergadura alar, el cóndor andino planea sobre los farallones del Cajón del Maipo y suele ser avistado sobrevolando el borde cordillerano de Santiago.",
    historia:
      "Ave emblemática del escudo nacional y de la cosmovisión andina, el cóndor (Vultur gryphus) es una de las aves voladoras más grandes del planeta, alcanzando hasta 3,2 metros de envergadura. En la Región Metropolitana mantiene condoreras históricas en los acantilados del Cajón del Maipo, el estero Coyanco, el Santuario Yerba Loca y el Cordón de Ramón. Aprovechando las corrientes térmicas matinales, los cóndores ascienden sin apenas batir las alas y en días claros se les ha observado planear sobre los cerros Manquehue, Provincia e incluso el cielo oriental de Santiago.",
    leyendasUrbanas:
      "Según las crónicas de arrieros del siglo XIX en San José de Maipo, ver tres cóndores trazando círculos sobre un paso cordillerano era augurio de protección en la travesía hacia la alta montaña.",
    libroRecomendado: {
      titulo: "Aves de Chile: Guía de Campo",
      autor: "Álvaro Jaramillo",
      descripcion:
        "Clásico de ornitología chilena con detalles de identificación, vuelo y hábitats del cóndor andino.",
    },
    museoRecomendado: {
      nombre: "Centro de Rehabilitación de Aves Rapaces (CRAR) y Mirador de los Cóndores",
      ubicacion: "Talagante / El Alfalfal, Cajón del Maipo",
      descripcion:
        "Espacios dedicados a la conservación y observación respetuosa del cóndor andino en la Región Metropolitana.",
    },
    imagenUrl: "/images/fauna/condor-andino-1895.jpg",
    creditoFoto:
      "Fotografía antigua en sepia · Placa Cordillerana del Cajón del Maipo (ca. 1895)",
    preguntaTrivia:
      "¿Qué envergadura alar puede alcanzar un cóndor andino adulto al planear sobre los farallones de la cordillera de Santiago?",
    opciones: [
      "Cerca de 1 metro",
      "Más de 3 metros",
      "Aproximadamente 60 centímetros",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.5915,
    lng: -70.3545,
    esHitoReal: true,
  },
  {
    id: "fauna-tucuquere-san-cristobal",
    nombre: "Tucúquere — El Gran Búho Nocturno de Santiago",
    categoria: "Fauna Silvestre de Santiago",
    faunaSilueta: "tucuquere",
    especie: "Bubo magellanicus",
    rareza: "Raro",
    epoca: "Avistamientos crepusculares · Cerro San Cristóbal y Parques",
    ubicacionCorta: "Cerro San Cristóbal / Parque Metropolitano",
    descripcionCorta:
      "El búho más grande de Chile, reconocible por sus penachos de plumas y mirada dorada, habita en las quebradas del Cerro San Cristóbal, Quinta Normal y bosques precordilleranos.",
    historia:
      "El tucúquere (Bubo magellanicus) es el ave rapaz nocturna de mayor tamaño de Chile, alcanzando cerca de 50 centímetros de altura y una presencia inconfundible gracias a sus dos penachos erguidos sobre la cabeza y su vuelo completamente silencioso. Su nombre onomatopéyico proviene de su canto grave y profundo («tu-cú-quere») que aún resuena al caer la tarde en los bosques del Cerro San Cristóbal, el Parque O'Higgins, la Quinta Normal y los faldeos de La Reina. Cumple una función vital como controlador biológico natural en los parques urbanos de Santiago.",
    leyendasUrbanas:
      "En el antiguo Santiago colonial, escuchar el ulular del tucúquere sobre los tejados de teja chilena era interpretado como el aviso de un secreto oculto en el barrio o la visita de un espíritu guardián de los árboles centenarios.",
    libroRecomendado: {
      titulo: "Aves Rapaces de Chile",
      autor: "Andrés Muñoz-Pedreros, Jaime Rau y José Yáñez",
      descripcion:
        "Obra científica esencial sobre búhos, lechuzas y rapaces nativas presentes en bosques y ciudades chilenas.",
    },
    museoRecomendado: {
      nombre: "Parque Metropolitano de Santiago (Cerro San Cristóbal) y MNHN",
      ubicacion: "Providencia / Recoleta y Quinta Normal, Santiago",
      descripcion:
        "Refugio urbano de flora nativa donde habita el tucúquere y museo con colecciones ornitológicas históricas.",
    },
    imagenUrl: "/images/fauna/tucuquere-1905.jpg",
    creditoFoto:
      "Fotografía antigua en sepia · Archivo Ornitológico de Santiago (ca. 1905)",
    preguntaTrivia:
      "¿De dónde proviene el nombre popular «tucúquere» con que se conoce al búho más grande de Chile?",
    opciones: [
      "Del color rojizo de sus patas",
      "De la onomatopeya de su canto nocturno grave",
      "Del apellido de un explorador europeo",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.4238,
    lng: -70.6312,
    esHitoReal: true,
  },
  {
    id: "fauna-zorro-culpeo-aguas-ramon",
    nombre: "Zorro Culpeo — El Rastreador de Aguas de Ramón",
    categoria: "Fauna Silvestre de Santiago",
    faunaSilueta: "zorro",
    especie: "Lycalopex culpaeus",
    rareza: "Raro",
    epoca: "Avistamientos frecuentes · La Reina y Precordillera",
    ubicacionCorta: "Parque Natural Aguas de Ramón, La Reina / Las Condes",
    descripcionCorta:
      "El cánido silvestre más grande de Chile, de pelaje rojizo y cola frondosa, recorre habitualmente los senderos de Aguas de Ramón, Cerro Provincia y Farellones.",
    historia:
      "El zorro culpeo (Lycalopex culpaeus) es el segundo cánido más grande de Sudamérica y un habitante histórico de la precordillera santiaguina. De orejas aguzadas, hocico fino y una espesa cola con punta negra, suele dejarse ver entre los matorrales de quillayes, peumos y espinos del Parque Natural Aguas de Ramón, Cerro Manquehue y el camino a Farellones. A diferencia de los animales domésticos, es un dispersor esencial de semillas nativas del bosque esclerófilo y regulador de roedores silvestres en toda la cuenca oriental.",
    leyendasUrbanas:
      "Los viajeros antiguos que cruzaban la cordillera hacia Mendoza decían que el zorro culpeo aparecía al borde del sendero para medir la astucia del forastero, desapareciendo tras una roca apenas intentaban seguir su rastro.",
    libroRecomendado: {
      titulo: "Historia Física y Política de Chile — Zoología",
      autor: "Claudio Gay (1847)",
      descripcion:
        "Clásico decimonónico que describió por primera vez con rigor científico al zorro culpeo y la fauna central chilena.",
    },
    museoRecomendado: {
      nombre: "Parque Natural Aguas de Ramón (Asociación Parque Cordillera)",
      ubicacion: "Álvaro Casanova 2583, La Reina, Santiago",
      descripcion:
        "Puerta de entrada al bosque esclerófilo precordillerano donde es posible observar huellas y ejemplares de zorro culpeo.",
    },
    imagenUrl: "/images/fauna/zorro-culpeo-1902.jpg",
    creditoFoto:
      "Fotografía antigua en sepia · Expedición Naturalista Andina (ca. 1902)",
    preguntaTrivia:
      "¿Qué importante rol ecológico cumple el zorro culpeo en el bosque esclerófilo de la precordillera de Santiago?",
    opciones: [
      "Construye represas en los ríos",
      "Dispersa semillas nativas y regula poblaciones de roedores",
      "Poliniza únicamente cactus costeros",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.4342,
    lng: -70.5085,
    esHitoReal: true,
  },
  {
    id: "fauna-gato-colocolo-quebrada-plata",
    nombre: "Gato Colo-Colo — El Felino Fantasma de Quebrada de la Plata",
    categoria: "Fauna Silvestre de Santiago",
    faunaSilueta: "gato-colocolo",
    especie: "Leopardus colocolo",
    rareza: "Legendario",
    epoca: "Registros recientes en cámaras trampa · Rinconada de Maipú",
    ubicacionCorta: "Santuario Quebrada de la Plata, Maipú",
    descripcionCorta:
      "Pequeño felino silvestre nativo, esquivo y amenazado, documentado en el Santuario de la Naturaleza Quebrada de la Plata y los Altos de Cantillana al poniente de Santiago.",
    historia:
      "El gato colo-colo (Leopardus colocolo) es uno de los felinos silvestres más sigilosos y difíciles de observar en Chile central. De tamaño similar a un gato doméstico pero de contextura más robusta, orejas redondeadas, franjas oscuras en las patas y cola gruesa, ha sido registrado mediante cámaras trampa científicas en el Santuario de la Naturaleza Quebrada de la Plata (Rinconada de Maipú) y en los Altos de Cantillana. Su supervivencia en las quebradas costeras de la Región Metropolitana constituye un verdadero tesoro viviente frente a la expansión urbana y los incendios forestales.",
    leyendasUrbanas:
      "En el folclore rural del Chile central, el gato colo-colo era envuelto en aura mística por su capacidad de camuflarse completamente entre los espinos y rocas grises, apareciendo y desvaneciéndose como una sombra en el crepúsculo.",
    libroRecomendado: {
      titulo: "Felinos de Chile",
      autor: "Agustín Iriarte y Fabián Jaksic",
      descripcion:
        "Monografía especializada en los cinco felinos silvestres de Chile, incluyendo los registros metropolitanos del gato colo-colo.",
    },
    museoRecomendado: {
      nombre: "Santuario de la Naturaleza Quebrada de la Plata y MNHN",
      ubicacion: "Rinconada de Maipú / Quinta Normal, Santiago",
      descripcion:
        "Área protegida universitaria en la Cordillera de la Costa donde se estudian felinos nativos y bosque esclerófilo.",
    },
    imagenUrl: "/images/fauna/gato-colocolo-1910.jpg",
    creditoFoto:
      "Fotografía antigua en sepia · Archivo Zoológico de Chile Central (ca. 1910)",
    preguntaTrivia:
      "¿En qué santuario de la naturaleza ubicado al poniente de Santiago (Maipú) se ha documentado la presencia del esquivo gato colo-colo?",
    opciones: [
      "Quebrada de la Plata",
      "Plaza Baquedano",
      "Cerro Navia",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 350,
    lat: -33.4945,
    lng: -70.8925,
    esHitoReal: true,
  },
  {
    id: "fauna-bagre-grande-fosil-viviente",
    nombre: "Bagre Grande — El Fósil Viviente de la Cuenca del Maipo",
    categoria: "Fauna Silvestre de Santiago",
    faunaSilueta: "bagre",
    especie: "Nematogenys inermis",
    rareza: "Legendario",
    epoca: "Linaje prehistórico (fósil viviente) · Río Maipo, San Bernardo / Buin",
    ubicacionCorta: "Río Maipo (33°41'21.3\"S 70°43'21.1\"W)",
    descripcionCorta:
      "Pez endémico de Chile y único representante vivo de una familia prehistórica de más de 90 millones de años, históricamente registrado en pozones claros del estero Angostura y el río Maipo.",
    historia:
      "El bagre grande o bagre chileno (Nematogenys inermis) es una auténtica joya evolutiva: un verdadero «fósil viviente» de agua dulce, único sobreviviente en todo el planeta de la antiquísima familia Nematogenyidae, cuyo linaje se remonta a la era de los dinosaurios y la fragmentación de Gondwana. Endémico de Chile central, puede superar los 40 centímetros de longitud, carece de escamas y posee característicos bigotes sensoriales (barbillas) para explorar los fondos rocosos y vegetados. En el siglo XIX fue descrito por naturalistas en los ríos y esteros de la cuenca del Maipo y Angostura al sur de Santiago; hoy se encuentra en Peligro Crítico y cada avistamiento científico es celebrado como un milagro de conservación.",
    leyendasUrbanas:
      "Los pescadores antiguos de Paine y Angostura hablaban de un pez gigante, oscuro y bigotudo que dormía bajo las piedras más hondas del estero desde antes de que llegaran los conquistadores, dejándose ver solo cuando el agua bajaba cristalina en verano.",
    libroRecomendado: {
      titulo: "Peces Nativos de Aguas Continentales de Chile",
      autor: "Irma Vila, Alberto Veloso y Evelyn Habit",
      descripcion:
        "Referencia científica clave sobre Nematogenys inermis y la conservación de los peces dulceacuícolas endémicos de Chile.",
    },
    museoRecomendado: {
      nombre: "Museo Nacional de Historia Natural — Colección Ictiológica",
      ubicacion: "Parque Quinta Normal, Santiago",
      descripcion:
        "Resguarda ejemplares históricos del siglo XIX del bagre grande y documentación científica sobre su estatus de fósil viviente.",
    },
    imagenUrl: "/images/fauna/bagre-grande-1899.jpg",
    creditoFoto:
      "Fotografía antigua en sepia · Placa Ictiológica de la Cuenca del Maipo (ca. 1899)",
    preguntaTrivia:
      "¿Por qué el bagre grande chileno (Nematogenys inermis) es considerado por la ciencia un verdadero «fósil viviente»?",
    opciones: [
      "Porque solo vive en agua salada del océano",
      "Porque es el único representante vivo de una familia prehistórica antiquísima endémica de Chile",
      "Porque fue introducido desde Europa en 1900",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.68925,
    lng: -70.722528,
    esHitoReal: true,
  },
  // =========================================================================
  // LUGARES DE AVISTAMIENTO UFOLÓGICO — EXPEDIENTES HISTÓRICOS DE SANTIAGO Y RM
  // =========================================================================
  {
    id: "ovni-base-aerea-el-bosque-2010",
    nombre: "Base Aérea El Bosque — El Caso Oficial CEFAA (2010)",
    categoria: "Lugar de Avistamiento Ufológico",
    rareza: "Legendario",
    epoca: "4 de noviembre de 2010 · Base Aérea El Bosque, Santiago Sur",
    ubicacionCorta: "Base Aérea El Bosque (FACh), El Bosque",
    descripcionCorta:
      "Uno de los expedientes ufológicos oficiales más célebres del mundo: siete videos independientes captaron un objeto elipsoidal metálico cruzando a velocidad hipersónica entre aviones de la FACh.",
    historia:
      "El 4 de noviembre de 2010, durante una solemne ceremonia de cambio de mando de la Fuerza Aérea de Chile (FACh) en la Base Aérea El Bosque con exhibición aérea de la escuadrilla acrobática Los Halcones y cazas F-16, nadie en tierra notó anomalía alguna a simple vista. Sin embargo, días después, al revisar las grabaciones tomadas por asistentes y cámaras oficiales, aparecieron siete videos independientes desde ángulos distintos mostrando un objeto físico sólido, de forma elipsoidal con cúpula y reflejos metálicos, cruzando el cielo a una velocidad estimada entre 6.000 y 10.000 km/h, sin ruido ni estampido sónico. El caso fue investigado oficialmente por el CEFAA (Comité de Estudios de Fenómenos Aéreos Anómalos de la DGAC) y presentado internacionalmente en 2012 en Phoenix, Estados Unidos.",
    leyendasUrbanas:
      "Entre pilotos y aficionados aeronáuticos del sector sur de Santiago se comenta que la zona de El Bosque, por ser la cuna histórica de la aviación chilena, ha atraído en más de una ocasión la silenciosa escolta de objetos luminosos imposibles de igualar por el radar.",
    documentoHistorico: {
      titulo: "Informe Técnico Caso Base Aérea El Bosque (CEFAA / DGAC)",
      archivo: "Sección de Estudios de Fenómenos Aéreos Anómalos (SEFAA — DGAC Chile)",
      descripcion:
        "Expediente oficial presentado por el general (r) Ricardo Bermúdez en el International UFO Congress de 2012 tras analizar siete registros audiovisuales independientes.",
    },
    libroRecomendado: {
      titulo: "OVNIs en Chile: Expedientes Oficiales",
      autor: "Rodrigo Fuenzalida / Archivos CEFAA–SEFAA",
      descripcion:
        "Recopilación de investigaciones aeronáuticas y casos desclasificados en el espacio aéreo chileno.",
    },
    museoRecomendado: {
      nombre: "Museo Nacional Aeronáutico y del Espacio",
      ubicacion: "Av. Pedro Aguirre Cerda 5000, Cerrillos, Santiago",
      descripcion:
        "Resguarda la memoria de la aviación chilena y aeronaves históricas vinculadas a los registros aeronáuticos de la capital.",
    },
    imagenUrl: "/images/foto-ovnis-el-yeso.svg",
    creditoFoto:
      "Archivo ufológico · Caso Base Aérea El Bosque (CEFAA, 2010)",
    preguntaTrivia:
      "¿Qué organismo oficial chileno investigó y presentó internacionalmente los siete videos del fenómeno aéreo captado en la Base Aérea El Bosque en noviembre de 2010?",
    opciones: [
      "El Servicio Meteorológico de Valparaíso",
      "El CEFAA (actual SEFAA, dependiente de la DGAC)",
      "El Observatorio de Tololo",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.5618,
    lng: -70.6884,
    esHitoReal: true,
  },
  {
    id: "ovni-laguna-el-morado-1997",
    nombre: "Laguna El Morado — El Encuentro de Claudio Pastén (1997)",
    categoria: "Lugar de Avistamiento Ufológico",
    rareza: "Legendario",
    epoca: "Septiembre de 1997 · Monumento Natural El Morado, Cajón del Maipo",
    ubicacionCorta: "Laguna El Morado, Baños Morales, Cajón del Maipo",
    descripcionCorta:
      "Escenario de uno de los relatos de encuentro cercano más investigados de Chile: una cegadora esfera de luz posada sobre la laguna glacial en plena alta cordillera del Cajón del Maipo.",
    historia:
      "En septiembre de 1997, el montañista Claudio Pastén ascendió al Monumento Natural El Morado, en el corazón cordillerano del Cajón del Maipo, y acampó cerca de la laguna glacial bajo los paredones del Cerro El Morado. Según su célebre testimonio —investigado por ufólogos chilenos y difundido a todo el país en el recordado programa «OVNI» de TVN—, una esfera luminosa intensa descendió silenciosamente sobre las aguas de la laguna, seguida de un inexplicable vacío temporal. Posteriores sesiones de análisis y relatos de otros excursionistas consolidaron al Cajón del Maipo y El Morado como el gran «punto caliente» de la ufología metropolitana.",
    leyendasUrbanas:
      "Arrieros y andinistas aseguran que las noches sin luna en El Morado y la vecina Cascada del Puma suelen mostrar luces silenciosas descendiendo entre los glaciares y alterando brújulas y baterías de cámaras.",
    libroRecomendado: {
      titulo: "Contacto en los Andes: Casos Ufológicos del Cajón del Maipo",
      autor: "Archivo Documental Programa OVNI (TVN) / Investigadores Chilenos",
      descripcion:
        "Crónicas de montaña, testimonios de andinistas y análisis del célebre episodio de Laguna El Morado.",
    },
    museoRecomendado: {
      nombre: "Monumento Natural El Morado (CONAF)",
      ubicacion: "Baños Morales, San José de Maipo, Región Metropolitana",
      descripcion:
        "Sendero cordillerano de alta montaña que conduce hasta el mirador del glaciar y la histórica Laguna El Morado.",
    },
    imagenUrl: "/images/foto-ovnis-el-yeso.svg",
    creditoFoto:
      "Expediente cordillerano · Laguna El Morado, Cajón del Maipo (1997)",
    preguntaTrivia:
      "¿En qué paraje cordillerano del Cajón del Maipo ocurrió en 1997 el famoso caso ufológico protagonizado por el montañista Claudio Pastén?",
    opciones: [
      "Laguna El Morado",
      "Cerro Santa Lucía",
      "Parque Quinta Normal",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 350,
    lat: -33.7985,
    lng: -70.0642,
    esHitoReal: true,
  },
  {
    id: "ovni-cerro-san-cristobal-1995",
    nombre: "Cerro San Cristóbal — La «Gota de Mercurio» sobre Santiago (1995)",
    categoria: "Lugar de Avistamiento Ufológico",
    rareza: "Raro",
    epoca: "1995 · Cumbre del Cerro San Cristóbal, Santiago",
    ubicacionCorta: "Cerro San Cristóbal / Parque Metropolitano",
    descripcionCorta:
      "A plena luz del día en 1995, un deportista y testigos de distintas comunas observaron un objeto metálico espejado similar a una «gota de mercurio» descendiendo sobre el Cerro San Cristóbal.",
    historia:
      "Aunque los fenómenos ufológicos suelen asociarse a montañas aisladas, el propio corazón de Santiago protagonizó uno de los avistamientos urbanos más recordados a mediados de 1995. Un trotador que ascendía por los caminos del Cerro San Cristóbal —junto a transeúntes que miraban desde Providencia, Recoleta y el centro— divisó a plena luz del día un objeto metálico completamente liso y reflectante, descrito como una «gota de mercurio» suspendida en el aire. Tras mantenerse estático y reflejar el sol con brillo cegador sobre la ladera del cerro, el artefacto realizó una aceleración silenciosa y desapareció en segundos hacia la Cordillera de los Andes.",
    leyendasUrbanas:
      "Desde el mirador de la Virgen, observadores nocturnos reportan periódicamente luces inmóviles sobre el cordón oriental que se apagan al instante cuando alguien apunta hacia ellas con binoculares o láser.",
    libroRecomendado: {
      titulo: "Cielos Extraños sobre Santiago",
      autor: "Hemeroteca de Prensa Chilena y Archivos Ufológicos (1990–2000)",
      descripcion:
        "Recuento de avistamientos urbanos diurnos y nocturnos registrados sobre el valle de Santiago.",
    },
    museoRecomendado: {
      nombre: "Observatorio Manuel Foster (UC) y Cumbre Cerro San Cristóbal",
      ubicacion: "Parque Metropolitano de Santiago, Providencia / Recoleta",
      descripcion:
        "Histórico observatorio astronómico de 1903 situado en el mismo cerro donde se han registrado múltiples avistamientos capitalinos.",
    },
    imagenUrl: "/images/foto-ovnis-el-yeso.svg",
    creditoFoto:
      "Archivo urbano · Avistamiento del Cerro San Cristóbal (1995)",
    preguntaTrivia:
      "¿Con qué llamativa comparación describieron los testigos el aspecto del objeto metálico avistado a plena luz del día sobre el Cerro San Cristóbal en 1995?",
    opciones: [
      "Un globo de tela con fuego",
      "Una «gota de mercurio» o espejo brillante flotante",
      "Un dirigible con hélices",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4258,
    lng: -70.6345,
    esHitoReal: true,
  },
  {
    id: "ovni-cerro-chena-san-bernardo",
    nombre: "Cerro Chena — Las Luces Silenciosas del Pukará (San Bernardo)",
    categoria: "Lugar de Avistamiento Ufológico",
    rareza: "Raro",
    epoca: "Décadas de 1960–1980 y registros 2010–2013 · San Bernardo",
    ubicacionCorta: "Cerro Chena / Pukará de Chena, San Bernardo",
    descripcionCorta:
      "Histórico cerro isla y fortaleza incaica al sur de Santiago donde vecinos de San Bernardo y Calera de Tango han reportado durante décadas esferas luminosas emergiendo tras la cumbre.",
    historia:
      "El Cerro Chena, que corona el límite entre San Bernardo y Calera de Tango y resguarda las ruinas del ancestral Pukará incaico, posee una larga tradición de reportes ufológicos que se remonta a la prensa y testimonios vecinales de las décadas de 1960 y 1980. Entre 2010 y 2013 —y nuevamente en registros recientes— decenas de vecinos filmaron formaciones de luces silenciosas que parecían «nacer» detrás del perfil del cerro, quedarse inmóviles durante varios minutos sobre el valle del Maipo y luego desplazarse en trayectorias bruscas sin seguir rutas aéreas comerciales.",
    leyendasUrbanas:
      "Los relatos locales entrelazan el pasado precolombino del Pukará de Chena con las luces modernas, afirmando que bajo el cerro existen antiguas galerías de piedra y vetas minerales que atraen a los objetos luminosos en las noches despejadas de verano.",
    libroRecomendado: {
      titulo: "San Bernardo: Crónicas, Mitos y Misterios del Sur de Santiago",
      autor: "Archivo Local y Hemeroteca de la Biblioteca Nacional",
      descripcion:
        "Recopilación de relatos vecinales, historia del Pukará de Chena y crónicas de fenómenos luminosos en el valle del Maipo.",
    },
    museoRecomendado: {
      nombre: "Parque Metropolitano Sur Cerro Chena y Pukará de Chena",
      ubicacion: "Catemito / Autopista Central, San Bernardo",
      descripcion:
        "Sitio arqueológico incaico y mirador panorámico del sur de Santiago.",
    },
    imagenUrl: "/images/foto-ovnis-el-yeso.svg",
    creditoFoto:
      "Archivo del sur de Santiago · Avistamientos sobre Cerro Chena",
    preguntaTrivia:
      "¿Qué monumento arqueológico precolombino se ubica en el mismo Cerro Chena donde vecinos de San Bernardo reportan avistamientos luminosos desde los años 60?",
    opciones: [
      "El Pukará de Chena (fortaleza incaica)",
      "Las Ruinas de Huanchaca",
      "El Fuerte Niebla",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.6052,
    lng: -70.7418,
    esHitoReal: true,
  },
  {
    id: "ovni-humedal-de-batuco",
    nombre: "Humedal de Batuco — Esferas Naranjas sobre el Espejo de Agua",
    categoria: "Lugar de Avistamiento Ufológico",
    rareza: "Raro",
    epoca: "Décadas de 1980–1990 · Batuco, Comuna de Lampa",
    ubicacionCorta: "Laguna y Humedal de Batuco, Lampa",
    descripcionCorta:
      "En la planicie norte de Santiago, antiguos residentes y radioaficionados registraron esferas anaranjadas y figuras triangulares deslizándose silenciosamente sobre el espejo de agua de Batuco.",
    historia:
      "Antes del avance urbano hacia el norte de la Región Metropolitana, la amplia planicie agrícola de Batuco y su laguna natural ofrecían uno de los cielos más oscuros y despejados de la cuenca de Santiago. Durante los años 80 y 90, residentes antiguos, trabajadores rurales y grupos de radioaficionados documentaron repetidos avistamientos de esferas de luz naranja intensa y siluetas triangulares desplazándose a muy baja altura sobre el espejo de agua del Humedal de Batuco, muchas veces en completo silencio y reflejándose nítidamente en la laguna antes de elevarse hacia la Cordillera de la Costa.",
    leyendasUrbanas:
      "Quienes acudían en los años 90 a realizar vigilias nocturnas al borde de la laguna recuerdan que, segundos antes de aparecer las luces sobre el agua, las aves acuáticas del humedal guardaban un silencio absoluto e inquietante.",
    libroRecomendado: {
      titulo: "Rutas de Vigilia Ufológica en Chile Central",
      autor: "Archivos de Agrupaciones Ufológicas Metropolitanas",
      descripcion:
        "Bitácoras de observación nocturna en Batuco, Colina, Paine y la precordillera central.",
    },
    museoRecomendado: {
      nombre: "Santuario de la Naturaleza Humedal de Batuco",
      ubicacion: "Camino a Batuco, Lampa, Región Metropolitana",
      descripcion:
        "El humedal natural más importante de la Región Metropolitana, famoso por su avifauna y cielos abiertos.",
    },
    imagenUrl: "/images/foto-ovnis-el-yeso.svg",
    creditoFoto:
      "Archivo norte metropolitano · Vigilias en el Humedal de Batuco",
    preguntaTrivia:
      "¿Qué tipo de fenómeno luminoso reportaban con mayor frecuencia los residentes y radioaficionados de Batuco durante los años 80 y 90 sobre la laguna?",
    opciones: [
      "Esferas de luz naranja y objetos triangulares silenciosos a baja altura",
      "Rayos verdes subterráneos bajo la carretera",
      "Columnas de humo blanco durante el mediodía",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.2045,
    lng: -70.8248,
    esHitoReal: true,
  },
  // =========================================================================
  // GOLPES Y QUIEBRES — CRISIS Y QUIEBRES INSTITUCIONALES DE LA REPÚBLICA
  // =========================================================================
  {
    id: "guerra-civil-1829-1830",
    nombre: "Guerra Civil de 1829–1830",
    categoria: "Golpes y Quiebres",
    rareza: "Raro",
    epoca: "1829–1830 · Plaza de Armas / Santiago Centro",
    ubicacionCorta: "Plaza de Armas, Santiago Centro",
    descripcionCorta:
      "Enfrentamiento entre pipiolos (liberales) y pelucones (conservadores) tras la crisis electoral de 1829, que culminó en Lircay y dio origen al orden portaliano y la Constitución de 1833.",
    historia:
      "Tras la abdicación de Bernardo O'Higgins en 1823, Chile atravesó años de intensos ensayos constitucionales y pugnas entre liberales («pipiolos») y conservadores («pelucones»). El quiebre estalló en 1829 a raíz de la controvertida elección de vicepresidente en el Congreso, lo que desató un alzamiento armado encabezado por el Ejército del Sur al mando de José Joaquín Prieto. Tras el reñido Combate de Ochagavía en las afueras de Santiago (diciembre de 1829) y la decisiva Batalla de Lircay (17 de abril de 1830), el bando conservador se impuso, abriendo paso a la influencia decisiva del ministro Diego Portales y a la promulgación de la Constitución de 1833, que rigió el país por casi un siglo.",
    datosAnecdoticos:
      "Durante el tenso impasse de fines de 1829, la Plaza de Armas y el antiguo Palacio de Gobierno en Santiago se convirtieron en escenario de cabildos abiertos, renuncias sucesivas y juntas provisorias; incluso la figura de Diego Portales gobernó como ministro omnipotente sin ocupar jamás la Presidencia de la República.",
    librosRecomendados: [
      {
        titulo: "Historia de Chile (1808–1994)",
        autor: "Simon Collier y William F. Sater",
        descripcion:
          "Síntesis clásica de la crisis de 1829–1830 y la consolidación del Estado republicano conservador.",
      },
      {
        titulo: "Portales: La fuerza de los hechos",
        autor: "Bernardino Bravo Lira",
        descripcion:
          "Estudio histórico sobre el orden institucional que emergió tras la Guerra Civil de 1829–1830.",
      },
    ],
    imagenUrl: "/images/foto-golpes-quiebres.svg",
    creditoFoto:
      "Archivo republicano · Plaza de Armas y crisis constitucional de 1829–1830",
    preguntaTrivia:
      "¿Qué batalla decisiva de abril de 1830 puso fin a la Guerra Civil de 1829–1830 y consolidó el predominio conservador y portaliano?",
    opciones: [
      "Batalla de Maipú",
      "Batalla de Lircay",
      "Batalla de Placilla",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 250,
    lat: -33.4376,
    lng: -70.6508,
    esHitoReal: true,
  },
  {
    id: "crisis-golpes-militares-1924-ruido-de-sables",
    nombre: "Crisis y Golpes Militares de 1924 (El Ruido de Sables)",
    categoria: "Golpes y Quiebres",
    rareza: "Raro",
    epoca: "Septiembre de 1924 · Ex Congreso Nacional, Santiago Centro",
    ubicacionCorta: "Ex Congreso Nacional, Santiago Centro",
    descripcionCorta:
      "El 3 de septiembre de 1924, jóvenes oficiales del Ejército hicieron resonar sus sables en las tribunas del Senado para protestar por el estancamiento de las leyes sociales, precipitando el fin de la República Parlamentaria.",
    historia:
      "A comienzos de la década de 1920, la República Parlamentaria mostraba un agudo desgaste político mientras urgentes leyes laborales permanecían estancadas en el Congreso. La noche del 3 de septiembre de 1924, un grupo de más de cincuenta jóvenes oficiales del Ejército acudió a las galerías del Senado en el edificio del Congreso Nacional (hoy Ex Congreso) mientras se discutía la dieta parlamentaria. En señal de repudio, arrastraron y golpearon sus sables contra el suelo de mármol en un episodio bautizado como el «Ruido de Sables». Presionado por la irrupción militar, el Congreso despachó en una sola jornada las históricas leyes sociales el 8 de septiembre; días después se instaló una Junta de Gobierno, el presidente Arturo Alessandri Palma abandonó el país y se abrió el proceso que culminaría con la Constitución Presidencialista de 1925.",
    datosAnecdoticos:
      "Cuando el senador conservador Enrique Zañartu exigió desalojar las tribunas, los oficiales salieron marchando en formación haciendo chocar deliberadamente sus sables contra las escaleras del Congreso. Apenas cinco días después, leyes laborales que llevaban años bloqueadas fueron aprobadas sin debate en menos de una hora.",
    librosRecomendados: [
      {
        titulo: "Historia de Chile Contemporáneo",
        autor: "Sofía Correa, Consuelo Figueroa, Alfredo Jocelyn-Holt, Claudio Rolle y Manuel Vicuña",
        descripcion:
          "Análisis profundo del agotamiento del régimen parlamentario, el Ruido de Sables y el quiebre institucional de 1924–1925.",
      },
      {
        titulo: "El Ruido de Sables y la crisis de 1924",
        autor: "Gonzalo Vial Correa (Historia de Chile 1891–1973)",
        descripcion:
          "Crónica detallada de las jornadas parlamentarias y militares de septiembre de 1924 en Santiago.",
      },
    ],
    imagenUrl: "/images/foto-golpes-quiebres.svg",
    creditoFoto:
      "Archivo parlamentario · Ex Congreso Nacional de Santiago (1924)",
    preguntaTrivia:
      "¿En qué recinto histórico de Santiago ocurrió el famoso episodio del «Ruido de Sables» en septiembre de 1924?",
    opciones: [
      "En las galerías del Senado del antiguo Congreso Nacional",
      "En el Teatro Municipal de Santiago",
      "En la Estación Central de Ferrocarriles",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 250,
    lat: -33.4394,
    lng: -70.6531,
    esHitoReal: true,
  },
  {
    id: "republica-socialista-1931-1932",
    nombre: "Inestabilidad de 1931–1932 (La República Socialista de los 12 Días)",
    categoria: "Golpes y Quiebres",
    rareza: "Legendario",
    epoca: "1931–1932 · Plaza de la Constitución, Santiago",
    ubicacionCorta: "Plaza de la Constitución, Santiago Centro",
    descripcionCorta:
      "Golpeado con dureza por la Gran Depresión mundial, Chile vivió entre 1931 y 1932 una vertiginosa sucesión de gobiernos y juntas, incluida la célebre República Socialista de junio de 1932.",
    historia:
      "Según informes de la Liga de las Naciones, Chile fue el país más golpeado del mundo por la Gran Depresión de 1929 tras el desplome de las exportaciones de salitre y cobre. La crisis económica y las movilizaciones estudiantiles y profesionales provocaron la caída de Carlos Ibáñez del Campo en julio de 1931 y sumieron al país en una intensa inestabilidad institucional. El 4 de junio de 1932, un movimiento cívico-militar encabezado por Marmaduke Grove, Carlos Dávila, Eugenio Matte y el general Arturo Puga derrocó al presidente constitucional Juan Esteban Montero y proclamó desde La Moneda la «República Socialista de Chile». Su primera fase duró apenas doce días antes de un nuevo contragolpe, encadenando varios gobiernos breves hasta el retorno a la normalidad electoral a fines de 1932.",
    datosAnecdoticos:
      "En un lapso de apenas diecisiete meses entre 1931 y 1932, Chile tuvo cerca de una decena de jefes de Estado, juntas de gobierno y vicepresidentes. Durante los doce días de la República Socialista se decretó la devolución de herramientas y ropa empeñadas en la Caja de Crédito Popular («La Tía Rica») y se acuñó el lema de «pan, techo y abrigo».",
    librosRecomendados: [
      {
        titulo: "La República Socialista de Chile (1932)",
        autor: "Julio César Jobet / Paul W. Drake",
        descripcion:
          "Recorrido histórico por la crisis de la Gran Depresión, los doce días de junio de 1932 y sus consecuencias políticas.",
      },
      {
        titulo: "Historia del Siglo XX Chileno",
        autor: "Sofía Correa et al.",
        descripcion:
          "Contextualiza la inestabilidad de 1931–1932 y la reconstrucción del sistema democrático bajo el Estado desarrollista.",
      },
    ],
    imagenUrl: "/images/foto-golpes-quiebres.svg",
    creditoFoto:
      "Archivo republicano · Plaza de la Constitución y crisis de 1931–1932",
    preguntaTrivia:
      "¿Qué detonante económico global agravó la crisis política chilena que derivó en la inestabilidad de 1931–1932 y la República Socialista de los 12 Días?",
    opciones: [
      "La Gran Depresión mundial iniciada en 1929",
      "La crisis del petróleo de 1973",
      "La fiebre del oro en California de 1849",
    ],
    respuestaCorrecta: 0,
    xpRecompensa: 300,
    lat: -33.4418,
    lng: -70.6542,
    esHitoReal: true,
  },
  {
    id: "golpe-de-estado-11-septiembre-1973",
    nombre: "Golpe de Estado del 11 de Septiembre de 1973",
    categoria: "Golpes y Quiebres",
    rareza: "Legendario",
    epoca: "11 de septiembre de 1973 · Palacio de La Moneda, Santiago Centro",
    ubicacionCorta: "Palacio de La Moneda, Santiago Centro",
    descripcionCorta:
      "El mayor quiebre democrático de la historia contemporánea de Chile: las Fuerzas Armadas y Carabineros derrocaron al gobierno de Salvador Allende tras el bombardeo al Palacio de La Moneda.",
    historia:
      "El martes 11 de septiembre de 1973 se produjo el quiebre institucional más profundo del siglo XX chileno. En medio de una extrema polarización política, social y económica marcada por el contexto de la Guerra Fría, las Fuerzas Armadas y Carabineros —encabezados por una Junta Militar integrada por Augusto Pinochet, José Toribio Merino, Gustavo Leigh y César Mendoza— se alzaron contra el gobierno constitucional del presidente Salvador Allende Gossens. Tras la negativa de Allende a renunciar y su último discurso transmitido por Radio Magallanes, aviones Hawker Hunter bombardearon el Palacio de La Moneda, donde el mandatario falleció esa tarde. El golpe clausuró el Congreso Nacional, suspendió los partidos políticos e inauguró una dictadura militar de diecisiete años marcada por profundas transformaciones económicas y graves violaciones a los derechos humanos, hasta el plebiscito de 1988 y el retorno a la democracia en 1990.",
    datosAnecdoticos:
      "A las 9:10 de la mañana, mientras las radios simpatizantes iban siendo silenciadas una a una, Salvador Allende logró emitir su último mensaje a través de Radio Magallanes —la última emisora que permaneció brevemente al aire—, cuyas grabaciones fueron rescatadas clandestinamente y se convirtieron en uno de los documentos sonoros más estudiados de la historia latinoamericana.",
    librosRecomendados: [
      {
        titulo: "Historia Contemporánea de Chile (Volúmenes I–V)",
        autor: "Gabriel Salazar y Julio Pinto",
        descripcion:
          "Análisis historiográfico amplio de los procesos sociales, políticos e institucionales que desembocaron en 1973.",
      },
      {
        titulo: "La conjura: Los mil y un días del golpe",
        autor: "Mónica González",
        descripcion:
          "Investigación periodística e histórica documentada sobre la trama previa y los acontecimientos del 11 de septiembre de 1973.",
      },
    ],
    imagenUrl: "/images/foto-golpes-quiebres.svg",
    creditoFoto:
      "Memoria republicana · Palacio de La Moneda, Santiago Centro (1973)",
    preguntaTrivia:
      "¿A través de qué emisora logró el presidente Salvador Allende transmitir su último discurso la mañana del 11 de septiembre de 1973 desde La Moneda?",
    opciones: [
      "Radio Cooperativa",
      "Radio Magallanes",
      "Radio Minería",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 350,
    lat: -33.4429,
    lng: -70.6539,
    esHitoReal: true,
  },
  {
    id: "estallido-social-octubre-2019",
    nombre: "Estallido Social de Octubre de 2019 (18-O)",
    categoria: "Golpes y Quiebres",
    rareza: "Legendario",
    epoca: "Octubre de 2019 · Plaza Baquedano / Plaza Italia, Santiago",
    ubicacionCorta: "Plaza Baquedano (Plaza Italia), Santiago",
    descripcionCorta:
      "Crisis social y política detonada el 18 de octubre de 2019 en Santiago tras el alza del pasaje del Metro, que derivó en las mayores movilizaciones ciudadanas de la historia reciente y en el Acuerdo del 15 de Noviembre.",
    historia:
      "El viernes 18 de octubre de 2019, una semana de evasiones masivas protagonizadas por estudiantes secundarios contra el alza de 30 pesos en la tarifa del Metro de Santiago escaló abruptamente en protestas simultáneas, suspensión de la red de transporte, incendios en estaciones y declaración de estado de emergencia con toque de queda. Bajo la consigna «No son 30 pesos, son 30 años», el malestar acumulado por pensiones, salud, educación y desigualdad convirtió a Plaza Baquedano (Plaza Italia) en el epicentro simbólico de movilizaciones nacionales, alcanzando su punto culminante el 25 de octubre con una marcha pacífica que reunió a más de 1,2 millones de personas en la capital. La crisis política dio paso al «Acuerdo por la Paz Social y la Nueva Constitución» del 15 de noviembre de 2019, abriendo un ciclo histórico de plebiscitos y debate constitucional en Chile.",
    datosAnecdoticos:
      "El viernes 25 de octubre de 2019, la llamada «Marcha más grande de Chile» cubrió simultáneamente la Alameda, Avenida Providencia, Vicuña Mackenna y el Parque Bustamante alrededor de Plaza Baquedano, siendo registrada desde el aire como la mayor concentración ciudadana en la historia de Santiago.",
    librosRecomendados: [
      {
        titulo: "El estallido: ¿Por qué? ¿Hacia dónde?",
        autor: "Carlos Peña y Patricio Silva (eds.)",
        descripcion:
          "Ensayos de historiadores y sociólogos analizando las causas estructurales y el impacto institucional del 18 de octubre de 2019.",
      },
      {
        titulo: "Pensar el malestar: La crisis de octubre y la cuestión constitucional",
        autor: "Carlos Peña",
        descripcion:
          "Reflexión política y sociológica sobre las demandas ciudadanas y el ciclo constitucional abierto en noviembre de 2019.",
      },
    ],
    imagenUrl: "/images/foto-golpes-quiebres.svg",
    creditoFoto:
      "Archivo contemporáneo · Plaza Baquedano / Santiago (octubre de 2019)",
    preguntaTrivia:
      "¿Qué acuerdo político firmado el 15 de noviembre de 2019 buscó encauzar institucionalmente la crisis del Estallido Social mediante un itinerario constitucional?",
    opciones: [
      "El Pacto de Ochagavía",
      "El Acuerdo por la Paz Social y la Nueva Constitución",
      "El Tratado de Ancón",
    ],
    respuestaCorrecta: 1,
    xpRecompensa: 300,
    lat: -33.4369,
    lng: -70.6344,
    esHitoReal: true,
  },
];
