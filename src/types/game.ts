export type TreasureCategory =
  | "Iglesia"
  | "Monumento"
  | "Calle Histórica"
  | "Árbol Legendario"
  | "Mitos y Leyendas"
  | "Mito Rural / Memoria Histórica"
  | "Patrimonial Histórico Embrujado"
  | "Túnel Patrimonial"
  | "Competencias Históricas"
  | "Bandidos Históricos"
  | "Dinosaurios de Santiago"
  | "Monstruos"
  | "Brujildos de Antaño"
  | "Tesoros No Encontrados"
  | "Batallas Históricas"
  | "Lugar de Avistamiento Ufológico"
  | "Saberes, Ciencia y Arte"
  | "Fauna Silvestre de Santiago"
  | "Golpes y Quiebres";

export type WildlifeSilhouetteType =
  | "puma"
  | "condor"
  | "tucuquere"
  | "zorro"
  | "gato-colocolo"
  | "bagre";

export type BattleAnimationType =
  | "plaza-artilleria"
  | "acequias-cavalry"
  | "chacabuco-pincer"
  | "maipu-embrace"
  | "alameda-barricades"
  | "santiago-1891";

export type TreasureRarity = "Común" | "Raro" | "Legendario";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface HistoricalMilestone {
  anio: string;
  titulo: string;
  detalle: string;
}

export interface ExplorerFact {
  etiqueta: string;
  valor: string;
}

export interface HistoricalDocument {
  titulo: string;
  archivo: string;
  descripcion: string;
}

export interface RecommendedBook {
  titulo: string;
  autor: string;
  descripcion: string;
}

export interface RecommendedMuseum {
  nombre: string;
  ubicacion: string;
  descripcion: string;
}

export type MissionDifficulty =
  | "Explorador Urbano"
  | "Cazador de Leyendas"
  | "Maestro Historiador";

export interface MissionMedal {
  id: string;
  nombre: string;
  icono:
    | "ghost-crown"
    | "scroll-crown"
    | "paleontologist-hat"
    | "expiation-cross"
    | "alchemical-cauldron"
    | "treasure-chest-map"
    | "marshal-swords"
    | "enlightened-feather"
    | "naturalist-paw"
    | "ufo-watcher"
    | "republican-column";
  imagenUrl: string;
  descripcion: string;
}

export interface MisionTematica {
  id: string;
  titulo: string;
  descripcion: string;
  dificultad: MissionDifficulty;
  puntosRequeridosIds: string[];
  xpBonus: number;
  medalla: MissionMedal;
}

export interface CollectionMedal {
  id: string;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  imagenUrl: string;
  xpBonus: number;
  requiredTreasureIds: string[];
}

export interface BraveryMedal {
  id: string;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  imagenUrl: string;
  xpBonus: number;
}

export interface ResearchLupa {
  id: string;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  imagenUrl: string;
  xpBonus: number;
}

export interface Treasure {
  id: string;
  nombre: string;
  categoria: TreasureCategory;
  rareza: TreasureRarity;
  epoca: string;
  descripcionCorta?: string;
  historia: string;
  leyendasUrbanas?: string;
  datosAnecdoticos?: string;
  documentoHistorico?: HistoricalDocument;
  libroRecomendado?: RecommendedBook;
  librosRecomendados?: RecommendedBook[];
  museoRecomendado?: RecommendedMuseum;
  fuentesYMemoria?: string[];
  pistaMapa?: string;
  notaLegal?: string;
  medallaHonor?: string;
  tipoAnimacionBatalla?: BattleAnimationType;
  faunaSilueta?: WildlifeSilhouetteType;
  medallaValentia?: BraveryMedal;
  lupaInvestigacion?: ResearchLupa;
  datoCurioso?: string;
  leyendaLocal?: string;
  mitoUrbano?: string;
  datosExplorador?: ExplorerFact[];
  hitosHistoricos?: HistoricalMilestone[];
  coleccion?: string;
  edicionCarta?: string;
  especie?: string;
  ubicacionCorta?: string;
  alturaEstimada?: string;
  edadEstimada?: string;
  creditoFoto?: string;
  imagenUrl?: string;
  imagenesUsuario?: string[];
  preguntaTrivia: string;
  opciones: [string, string, string];
  respuestaCorrecta: 0 | 1 | 2;
  xpRecompensa: number;
  lat: number;
  lng: number;
  rutaCalle?: [number, number][];
  esHitoReal?: boolean;
  autoAbrirAlLlegar?: boolean;
}

export interface PlayerProgress {
  xp: number;
  nivel: number;
  unlockedIds: string[];
  unlockedAt: Record<string, string>;
  earnedMedals?: Record<string, string>;
  customPhotos?: Record<string, string[]>;
  treasures: Treasure[];
  originCoords: Coordinates | null;
}

export type ActiveTab = "mapa" | "misiones" | "grimorio";

export type MapTheme = "dark" | "parchment" | "satellite";

export type GpsStatus = "locating" | "active" | "fallback" | "simulated";
