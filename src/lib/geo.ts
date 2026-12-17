import type { Coordinates } from "@/types/game";

const EARTH_RADIUS_METERS = 6371000;

export const UNLOCK_RADIUS_METERS = 40;
export const BANDIT_STAIN_RADIUS_METERS = 160;
export const HAUNTED_HORROR_RADIUS_METERS = 160;
export const DINO_WILD_RADIUS_METERS = 160;
export const MONSTER_CHASE_RADIUS_METERS = 160;
export const UNFOUND_TREASURE_STAIN_RADIUS_METERS = 175;
export const SPAWN_MIN_METERS = 100;
export const SPAWN_MAX_METERS = 500;

/**
 * Default historic city center fallback when browser GPS is unavailable or denied.
 */
export const DEFAULT_FALLBACK_COORDS: Coordinates = {
  lat: -34.6083,
  lng: -58.3712,
};

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculates the great-circle distance in meters between two WGS84 coordinates
 * using the Haversine formula.
 */
export function calculateDistanceMeters(
  from: Coordinates,
  to: Coordinates
): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);

  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);

  const sinHalfLat = Math.sin(dLat / 2);
  const sinHalfLng = Math.sin(dLng / 2);

  const a =
    sinHalfLat * sinHalfLat +
    Math.cos(lat1) * Math.cos(lat2) * sinHalfLng * sinHalfLng;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_METERS * c;
}

/**
 * Formats a distance in meters into a crisp Spanish UI string.
 */
export function formatDistance(meters: number): string {
  const rounded = Math.max(0, Math.round(meters));
  if (rounded >= 1000) {
    return `${(rounded / 1000).toFixed(2)} km`;
  }
  return `${rounded}m`;
}

/**
 * Generates a coordinate offset from an origin by a given distance (in meters)
 * and bearing (in radians).
 */
export function offsetCoordinates(
  origin: Coordinates,
  distanceMeters: number,
  bearingRadians: number
): Coordinates {
  const angularDistance = distanceMeters / EARTH_RADIUS_METERS;
  const lat1 = toRadians(origin.lat);
  const lng1 = toRadians(origin.lng);

  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(angularDistance) +
      Math.cos(lat1) * Math.sin(angularDistance) * Math.cos(bearingRadians)
  );

  const lng2 =
    lng1 +
    Math.atan2(
      Math.sin(bearingRadians) * Math.sin(angularDistance) * Math.cos(lat1),
      Math.cos(angularDistance) - Math.sin(lat1) * Math.sin(lat2)
    );

  return {
    lat: (lat2 * 180) / Math.PI,
    lng: (lng2 * 180) / Math.PI,
  };
}

export interface EstiloDistancia {
  opacity: number;
  blurPx: number;
  scale: number;
  filter: string;
  transform: string;
  brilloActivo: boolean;
  streetOpacity: number;
  streetFillOpacity: number;
  tier: "unlocked" | "clear-view" | "capture" | "transition" | "far";
}

const FOG_MAX_METERS = 500;

/**
 * Calcula los estilos dinámicos de opacidad, desenfoque (blur) y escala
 * según la distancia en metros entre el usuario y un punto o calle histórica.
 */
export function calcularEstiloPorDistancia(
  distanciaMetros: number,
  estaDesbloqueado: boolean,
  vistaClara = false
): EstiloDistancia {
  const dist = Math.max(0, distanciaMetros);
  const enRangoCaptura = dist <= UNLOCK_RADIUS_METERS;

  // 1. Si ya está desbloqueado en localStorage: siempre totalmente nítido
  if (estaDesbloqueado) {
    return {
      opacity: 1,
      blurPx: 0,
      scale: 1,
      filter: "blur(0px)",
      transform: "scale(1)",
      brilloActivo: false,
      streetOpacity: 0.9,
      streetFillOpacity: 0.42,
      tier: "unlocked",
    };
  }

  // 2. Si el usuario activó el interruptor "Ver Todo" (vista nítida sin niebla)
  if (vistaClara) {
    const scale = enRangoCaptura ? 1.1 : 1;
    return {
      opacity: 1,
      blurPx: 0,
      scale,
      filter: enRangoCaptura
        ? "blur(0px) drop-shadow(0 0 14px rgba(52, 211, 153, 0.9))"
        : "blur(0px)",
      transform: `scale(${scale})`,
      brilloActivo: enRangoCaptura,
      streetOpacity: 0.9,
      streetFillOpacity: 0.42,
      tier: "clear-view",
    };
  }

  // 3. De 0 a 40 metros (Rango de captura)
  if (enRangoCaptura) {
    return {
      opacity: 1,
      blurPx: 0,
      scale: 1.1,
      filter: "blur(0px) drop-shadow(0 0 14px rgba(52, 211, 153, 0.92))",
      transform: "scale(1.1)",
      brilloActivo: true,
      streetOpacity: 0.9,
      streetFillOpacity: 0.42,
      tier: "capture",
    };
  }

  // 4. De 40 a 500 metros (Transición gradual con difuminación tenue para mantenerlos ubicables)
  if (dist <= FOG_MAX_METERS) {
    const t = Math.min(
      1,
      Math.max(0, (dist - UNLOCK_RADIUS_METERS) / (FOG_MAX_METERS - UNLOCK_RADIUS_METERS))
    );
    const opacity = Number((0.95 - t * (0.95 - 0.58)).toFixed(3));
    const blurPx = Number((t * 2.0).toFixed(2));
    const scale = Number((1 - t * (1 - 0.86)).toFixed(3));
    const streetOpacity = Number((0.9 - t * (0.9 - 0.45)).toFixed(3));
    const streetFillOpacity = Number((0.4 - t * (0.4 - 0.22)).toFixed(3));

    return {
      opacity,
      blurPx,
      scale,
      filter: `blur(${blurPx}px)`,
      transform: `scale(${scale})`,
      brilloActivo: false,
      streetOpacity,
      streetFillOpacity,
      tier: "transition",
    };
  }

  // 5. Más de 500 metros (Lejano: difuminación tenue pero claramente ubicable en el mapa)
  return {
    opacity: 0.48,
    blurPx: 2.4,
    scale: 0.82,
    filter: "blur(2.4px)",
    transform: "scale(0.82)",
    brilloActivo: false,
    streetOpacity: 0.35,
    streetFillOpacity: 0.16,
    tier: "far",
  };
}

/**
 * Calcula la distancia mínima en metros (usando Haversine) entre la ubicación
 * del usuario y una polilínea de calle histórica (incluyendo segmentos intermedios).
 */
export function calcularDistanciaMinimaACalle(
  userCoords: Coordinates,
  rutaCalle?: [number, number][],
  fallbackCoords?: Coordinates
): number {
  if (!rutaCalle || rutaCalle.length === 0) {
    return fallbackCoords
      ? calculateDistanceMeters(userCoords, fallbackCoords)
      : Infinity;
  }

  if (rutaCalle.length === 1) {
    return calculateDistanceMeters(userCoords, {
      lat: rutaCalle[0][0],
      lng: rutaCalle[0][1],
    });
  }

  const cosLat = Math.cos(toRadians(userCoords.lat));
  let minDistance = Infinity;

  for (let i = 0; i < rutaCalle.length - 1; i++) {
    const [latA, lngA] = rutaCalle[i];
    const [latB, lngB] = rutaCalle[i + 1];

    const ax = lngA * cosLat;
    const ay = latA;
    const bx = lngB * cosLat;
    const by = latB;
    const px = userCoords.lng * cosLat;
    const py = userCoords.lat;

    const abx = bx - ax;
    const aby = by - ay;
    const abLenSq = abx * abx + aby * aby;

    let closestLat = latA;
    let closestLng = lngA;

    if (abLenSq > 0) {
      const t = Math.max(0, Math.min(1, ((px - ax) * abx + (py - ay) * aby) / abLenSq));
      closestLat = latA + t * (latB - latA);
      closestLng = lngA + t * (lngB - lngA);
    }

    const dist = calculateDistanceMeters(userCoords, {
      lat: closestLat,
      lng: closestLng,
    });
    if (dist < minDistance) {
      minDistance = dist;
    }
  }

  if (fallbackCoords) {
    const centerDist = calculateDistanceMeters(userCoords, fallbackCoords);
    if (centerDist < minDistance) {
      minDistance = centerDist;
    }
  }

  return minDistance;
}
