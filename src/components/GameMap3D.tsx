"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { StyleSpecification } from "maplibre-gl";
import type { Coordinates, MapTheme, Treasure } from "@/types/game";
import {
  BANDIT_STAIN_RADIUS_METERS,
  calcularDistanciaMinimaACalle,
  calcularEstiloPorDistancia,
  calculateDistanceMeters,
  DINO_WILD_RADIUS_METERS,
  HAUNTED_HORROR_RADIUS_METERS,
  MONSTER_CHASE_RADIUS_METERS,
  offsetCoordinates,
  UNLOCK_RADIUS_METERS,
} from "@/lib/geo";
import { getCategoryVisual } from "@/lib/categoryVisuals";
import { Rdr2ParchmentOverlay } from "@/components/Rdr2ParchmentOverlay";
import {
  buildParchmentCathedralsGeoJson,
  buildParchmentForestsGeoJson,
  buildParchmentMountainsGeoJson,
  registerParchmentCartographySprites,
} from "@/utils/parchmentCartographySprites";
import { buildBlurredFaunaMarkerHtml } from "@/utils/faunaSilhouettes";

export interface GameMap3DProps {
  userCoords: Coordinates;
  treasures: Treasure[];
  unlockedIds: string[];
  isVirtualMode: boolean;
  isClearVision?: boolean;
  mapTheme: MapTheme;
  is3DView: boolean;
  recenterSignal: number;
  zoomCommand?: { delta: number; seq: number } | null;
  overviewSignal?: number;
  focusTarget: { coords: Coordinates; seq: number } | null;
  selectedTreasureId: string | null;
  highlightedTreasureIds?: string[];
  onMapClickMove: (coords: Coordinates) => void;
  onSelectTreasure: (treasure: Treasure) => void;
  onUserPan: () => void;
  onBanditZoneHoverChange?: (bandit: Treasure | null) => void;
}

const DARK_STYLE_URL = "https://tiles.openfreemap.org/styles/fiord";
const PARCHMENT_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

function getMapStyleForTheme(theme: MapTheme): string | StyleSpecification {
  if (theme === "satellite") return SATELLITE_STYLE;
  if (theme === "parchment") return PARCHMENT_STYLE_URL;
  return DARK_STYLE_URL;
}

const SATELLITE_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    "esri-satellite": {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      maxzoom: 18,
      attribution: "Tiles &copy; Esri · World Imagery",
    },
    "esri-labels": {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      maxzoom: 18,
    },
  },
  layers: [
    {
      id: "esri-satellite-layer",
      type: "raster",
      source: "esri-satellite",
      paint: {
        "raster-contrast": 0.06,
        "raster-saturation": 0.08,
      },
    },
    {
      id: "esri-labels-layer",
      type: "raster",
      source: "esri-labels",
      paint: {
        "raster-opacity": 0.82,
      },
    },
  ],
};

function buildGeodesicCircleFeature(center: Coordinates, radiusMeters: number) {
  const steps = 64;
  const ring: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const bearing = (i / steps) * Math.PI * 2;
    const pt = offsetCoordinates(center, radiusMeters, bearing);
    ring.push([pt.lng, pt.lat]);
  }
  return {
    type: "FeatureCollection" as const,
    features: [
      {
        type: "Feature" as const,
        properties: {},
        geometry: {
          type: "Polygon" as const,
          coordinates: [ring],
        },
      },
    ],
  };
}

function buildHistoricStreetsGeoJson(
  treasures: Treasure[],
  userCoords: Coordinates,
  unlockedSet: Set<string>,
  isClearVision: boolean
) {
  const features = treasures
    .filter((t) => t.rutaCalle && t.rutaCalle.length >= 2)
    .map((t) => {
      const isUnlocked = unlockedSet.has(t.id);
      const minDist = calcularDistanciaMinimaACalle(userCoords, t.rutaCalle, {
        lat: t.lat,
        lng: t.lng,
      });
      const estilo = calcularEstiloPorDistancia(
        minDist,
        isUnlocked,
        isClearVision
      );
      const state =
        isUnlocked || minDist <= UNLOCK_RADIUS_METERS ? "emerald" : "gold";
      return {
        type: "Feature" as const,
        properties: {
          id: t.id,
          state,
          coreOpacity: estilo.streetOpacity,
          haloOpacity: Number((estilo.streetOpacity * 0.72).toFixed(3)),
          bloomOpacity: estilo.streetFillOpacity,
          coreBlur: Number((estilo.blurPx * 0.85).toFixed(2)),
        },
        geometry: {
          type: "LineString" as const,
          coordinates: t.rutaCalle!.map(([lat, lng]) => [lng, lat]),
        },
      };
    });

  return {
    type: "FeatureCollection" as const,
    features,
  };
}

function buildBanditStainsGeoJson(
  treasures: Treasure[],
  unlockedSet: Set<string>
) {
  const features = treasures
    .filter((t) => t.categoria === "Bandidos Históricos")
    .map((t) => ({
      type: "Feature" as const,
      properties: {
        id: t.id,
        unlocked: unlockedSet.has(t.id) ? 1 : 0,
      },
      geometry: {
        type: "Point" as const,
        coordinates: [t.lng, t.lat],
      },
    }));

  return {
    type: "FeatureCollection" as const,
    features,
  };
}

function buildDinoStainsGeoJson(
  treasures: Treasure[],
  unlockedSet: Set<string>
) {
  const features = treasures
    .filter((t) => t.categoria === "Dinosaurios de Santiago")
    .map((t) => ({
      type: "Feature" as const,
      properties: {
        id: t.id,
        unlocked: unlockedSet.has(t.id) ? 1 : 0,
      },
      geometry: {
        type: "Point" as const,
        coordinates: [t.lng, t.lat],
      },
    }));

  return {
    type: "FeatureCollection" as const,
    features,
  };
}

function buildUnfoundTreasureStainsGeoJson(
  treasures: Treasure[],
  unlockedSet: Set<string>
) {
  const features = treasures
    .filter((t) => t.categoria === "Tesoros No Encontrados")
    .map((t) => ({
      type: "Feature" as const,
      properties: {
        id: t.id,
        unlocked: unlockedSet.has(t.id) ? 1 : 0,
      },
      geometry: {
        type: "Point" as const,
        coordinates: [t.lng, t.lat],
      },
    }));

  return {
    type: "FeatureCollection" as const,
    features,
  };
}

function buildUfoStainsGeoJson(
  treasures: Treasure[],
  unlockedSet: Set<string>
) {
  const features = treasures
    .filter((t) => t.categoria === "Lugar de Avistamiento Ufológico")
    .map((t) => ({
      type: "Feature" as const,
      properties: {
        id: t.id,
        unlocked: unlockedSet.has(t.id) ? 1 : 0,
      },
      geometry: {
        type: "Point" as const,
        coordinates: [t.lng, t.lat],
      },
    }));

  return {
    type: "FeatureCollection" as const,
    features,
  };
}

function getRarityAccent(rarity: Treasure["rareza"]): {
  ring: string;
  badgeBg: string;
  glow: string;
} {
  switch (rarity) {
    case "Legendario":
      return {
        ring: "#f59e0b",
        badgeBg: "linear-gradient(135deg, #fbbf24, #b45309)",
        glow: "rgba(245, 158, 11, 0.72)",
      };
    case "Raro":
      return {
        ring: "#38bdf8",
        badgeBg: "linear-gradient(135deg, #38bdf8, #1d4ed8)",
        glow: "rgba(56, 189, 248, 0.58)",
      };
    default:
      return {
        ring: "#eab308",
        badgeBg: "linear-gradient(135deg, #a8a29e, #57534e)",
        glow: "rgba(234, 179, 8, 0.45)",
      };
  }
}

function getCategoryGlyph(categoria: Treasure["categoria"]): string {
  switch (categoria) {
    case "Iglesia":
      return `<path d="M12 2v4M10 4h4M6 21v-8l6-4 6 4v8M9 21v-4a3 3 0 0 1 6 0v4"/>`;
    case "Monumento":
      return `<path d="M4 21h16M6 21V10M10 21V10M14 21V10M18 21V10M3 10l9-6 9 6H3Z"/>`;
    case "Árbol Legendario":
      return `<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/>`;
    case "Mitos y Leyendas":
    case "Mito Rural / Memoria Histórica":
      return `<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8Z"/>`;
    case "Patrimonial Histórico Embrujado":
      // Mansion silhouette with ghostly attic gable
      return `<path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M9 21v-5a3 3 0 0 1 6 0v5M10 11h.01M14 11h.01"/>`;
    case "Túnel Patrimonial":
      // Subterranean arched stone tunnel with explorer's torch flame
      return `<path d="M4 21V12a8 8 0 0 1 16 0v9M8 21v-6a4 4 0 0 1 8 0v6M12 10.5v2M2 21h20"/>`;
    case "Competencias Históricas":
      // Championship trophy cup glyph
      return `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/>`;
    case "Bandidos Históricos":
      // Outlaw skull emblem
      return `<circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2"/><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/>`;
    case "Monstruos":
      // Dark skull / flame crest
      return `<circle cx="9" cy="11" r="1.1"/><circle cx="15" cy="11" r="1.1"/><path d="M8 19v3h8v-3"/><path d="M12 14.5v2"/><path d="M16.5 19A2.5 2.5 0 0 0 18 14.4a7.5 7.5 0 1 0-12 0A2.5 2.5 0 0 0 7.5 19"/>`;
    case "Brujildos de Antaño":
      // Alchemical flask / cauldron glyph
      return `<path d="M10 2v7.5L4.7 19a2 2 0 0 0 1.7 3h11.2a2 2 0 0 0 1.7-3L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>`;
    case "Dinosaurios de Santiago":
      // Prehistoric fossil / claw track glyph
      return `<path d="M12 20V8M12 8 7 4M12 8l5-4M12 13l-6-2M12 13l6-2M9 20h6"/>`;
    case "Batallas Históricas":
      // Crossed sabers glyph
      return `<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 17.5 21 6V3h-3L6.5 14.5"/><path d="M11 19l-6-6"/><path d="M8 16l-4 4"/><path d="M5 21l-2-2"/>`;
    case "Saberes, Ciencia y Arte":
      // Classic quill feather glyph
      return `<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>`;
    default:
      return `<path d="M4 20 8 4M20 20 16 4M12 6v2M12 11v2M12 16v3"/>`;
  }
}

function getCategoryColor(categoria: Treasure["categoria"]): string {
  switch (categoria) {
    case "Iglesia":
      return "#c4b5fd";
    case "Monumento":
      return "#fde68a";
    case "Árbol Legendario":
      return "#6ee7b7";
    case "Mitos y Leyendas":
    case "Mito Rural / Memoria Histórica":
      return "#d8b4fe";
    case "Patrimonial Histórico Embrujado":
      return "#fde047";
    case "Túnel Patrimonial":
      return "#fdba74";
    case "Competencias Históricas":
      return "#fda4af";
    case "Bandidos Históricos":
      return "#fca5a5";
    default:
      return "#fbbf24";
  }
}

function buildPlayerElement(isVirtualMode: boolean, mapTheme: MapTheme): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.setAttribute("data-testid", "explorer-avatar");
  wrapper.style.pointerEvents = "none";

  if (mapTheme === "parchment") {
    const accent = isVirtualMode ? "#8B1E1E" : "#7C1D1D";
    wrapper.setAttribute("data-rdr2-avatar", "true");
    wrapper.innerHTML = `
      <div style="position:relative;width:124px;height:124px;display:flex;align-items:center;justify-content:center;">
        <!-- Topographic dashed ink radar rings (RDR2 style) -->
        <div class="animate-sonar-wave-1" style="position:absolute;width:48px;height:48px;border-radius:9999px;border:1.8px dashed rgba(139,30,30,0.68);background:radial-gradient(circle, rgba(139,30,30,0.12), transparent 72%);"></div>
        <div class="animate-sonar-wave-2" style="position:absolute;width:48px;height:48px;border-radius:9999px;border:1.5px dashed rgba(44,30,22,0.58);"></div>
        <div style="position:absolute;width:78px;height:78px;border-radius:9999px;border:1.5px dashed rgba(44,30,22,0.55);box-shadow:0 0 0 1px rgba(244,232,209,0.45);"></div>
        <!-- Engraved Red & Black Ink Explorer Compass Arrow -->
        <div style="position:relative;width:44px;height:44px;border-radius:9999px;background:radial-gradient(circle at 35% 30%, #FAF2E1, #EBD9B9 82%);border:2.5px solid #2C1E16;box-shadow:0 0 0 2px rgba(244,232,209,0.75), 0 4px 12px rgba(31,20,14,0.52);display:flex;align-items:center;justify-content:center;">
          <div style="position:absolute;inset:3px;border-radius:9999px;border:1px dashed ${accent};opacity:0.85;"></div>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <!-- Red explorer spearhead pointing North -->
            <polygon points="12,2.2 16.4,13.5 12,10.8 7.6,13.5" fill="${accent}" stroke="#2C1E16" stroke-width="1.2" stroke-linejoin="round" />
            <!-- Black ink counterweight tail -->
            <polygon points="12,21.5 14.8,14.2 12,15.6 9.2,14.2" fill="#1F140E" stroke="#2C1E16" stroke-width="0.9" stroke-linejoin="round" />
            <!-- Brass/cream pivot center -->
            <circle cx="12" cy="12" r="2.2" fill="#F4E8D1" stroke="#2C1E16" stroke-width="1.2" />
          </svg>
        </div>
      </div>
    `;
    return wrapper;
  }

  const primary = isVirtualMode ? "#fbbf24" : "#34d399";
  const secondary = isVirtualMode ? "#f59e0b" : "#fbbf24";
  const waveGold = "rgba(251, 191, 36, 0.62)";
  const waveEmerald = "rgba(16, 185, 129, 0.62)";

  wrapper.innerHTML = `
    <div style="position:relative;width:120px;height:120px;display:flex;align-items:center;justify-content:center;">
      <div class="animate-sonar-wave-1" style="position:absolute;width:46px;height:46px;border-radius:9999px;border:2px solid ${waveGold};background:radial-gradient(circle, rgba(251,191,36,0.24), transparent 70%);"></div>
      <div class="animate-sonar-wave-2" style="position:absolute;width:46px;height:46px;border-radius:9999px;border:2px solid ${waveEmerald};background:radial-gradient(circle, rgba(16,185,129,0.24), transparent 70%);"></div>
      <div class="animate-sonar-wave-3" style="position:absolute;width:46px;height:46px;border-radius:9999px;border:1.5px solid ${waveGold};"></div>
      <div class="animate-radar-sweep" style="position:absolute;width:78px;height:78px;border-radius:9999px;background:conic-gradient(from 0deg, rgba(16,185,129,0.38) 0deg, rgba(251,191,36,0.14) 55deg, transparent 90deg);opacity:0.9;"></div>
      <div style="position:relative;width:44px;height:44px;border-radius:9999px;background:radial-gradient(circle at 32% 28%, #1e293b, #070b14 80%);border:2.5px solid ${primary};box-shadow:0 0 26px ${waveEmerald}, 0 0 14px ${waveGold}, 0 8px 18px rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;">
        <div style="position:absolute;inset:3px;border-radius:9999px;border:1px dashed ${secondary};opacity:0.7;"></div>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2 12 2" fill="rgba(251,191,36,0.28)" stroke="${secondary}"/>
          <polygon points="12 4 14 12 12 10 10 12 12 4" fill="${primary}" stroke="none"/>
          <circle cx="12" cy="12" r="2.2" fill="#fef3c7" stroke="#090d16" stroke-width="1"/>
        </svg>
      </div>
    </div>
  `;
  return wrapper;
}

function buildTreasureInnerHtml(
  treasure: Treasure,
  distanceMeters: number,
  isUnlocked: boolean,
  isSelected: boolean,
  isMissionHighlighted: boolean,
  mapTheme: MapTheme
): string {
  const inRange = distanceMeters <= UNLOCK_RADIUS_METERS;
  const visual = getCategoryVisual(treasure.categoria);
  const isParchment = mapTheme === "parchment";

  // Mandatory exclusive visualization for "Golpes y Quiebres":
  // Deep Blue fill (#1D4ED8) + bold visible Red border (3px solid #DC2626) + crisp white Landmark icon
  if (treasure.categoria === "Golpes y Quiebres") {
    const pinSize = isSelected ? 40 : inRange ? 38 : isUnlocked ? 36 : 34;
    const iconSize = isSelected ? 19 : inRange ? 18 : 16;
    const pulseRingHtml =
      inRange && !isUnlocked
        ? `<div class="animate-treasure-pulse" style="position:absolute;width:52px;height:52px;border-radius:9999px;border:2px solid #DC2626;background:rgba(29,78,216,0.28);pointer-events:none;"></div>`
        : isMissionHighlighted
          ? `<div class="animate-treasure-pulse" style="position:absolute;width:52px;height:52px;border-radius:9999px;border:2px solid #DC2626;background:rgba(220,38,38,0.26);pointer-events:none;"></div>`
          : "";

    return `
      <div
        data-category-dot="Golpes y Quiebres"
        data-dot-color="#1D4ED8"
        data-golpes-marker="${treasure.id}"
        style="position:relative;width:50px;height:50px;display:flex;align-items:center;justify-content:center;"
      >
        ${pulseRingHtml}
        <span
          data-testid="golpes-pin-${treasure.id}"
          style="position:relative;width:${pinSize}px;height:${pinSize}px;border-radius:9999px;background:#1D4ED8;border:3px solid #DC2626;box-shadow:${
            isSelected
              ? "0 0 0 3px rgba(220,38,38,0.45), 0 0 22px rgba(29,78,216,0.88), 0 4px 12px rgba(0,0,0,0.78)"
              : "0 0 0 1.5px rgba(255,255,255,0.28), 0 0 14px rgba(220,38,38,0.58), 0 3px 9px rgba(0,0,0,0.72)"
          };display:flex;align-items:center;justify-content:center;transition:all 0.2s ease;"
        >
          <svg width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="position:relative;z-index:1;">
            <path d="M4 21h16M6 21V10M10 21V10M14 21V10M18 21V10M3 10l9-6 9 6H3Z"/>
          </svg>
        </span>
      </div>
    `;
  }

  // Exclusive visualization for "Fauna Silvestre de Santiago":
  // Blurred animal silhouette (Puma, Cóndor Andino, Tucúquere, Zorro Culpeo, Gato Colo-Colo, Bagre Grande)
  if (
    treasure.categoria === "Fauna Silvestre de Santiago" &&
    treasure.faunaSilueta
  ) {
    return buildBlurredFaunaMarkerHtml(
      treasure.id,
      treasure.faunaSilueta,
      isUnlocked,
      isSelected,
      inRange,
      mapTheme
    );
  }

  // Exclusive visualization for "Lugar de Avistamiento Ufológico":
  // Blurred hovering flying saucer (platillo volador difuminado) — adapts cleanly to sepia ink in Parchment mode
  if (treasure.categoria === "Lugar de Avistamiento Ufológico") {
    const auraPx = isSelected ? 116 : inRange ? 108 : 98;
    const saucerW = isSelected ? 84 : inRange ? 78 : 72;
    const saucerH = Math.round(saucerW * 0.72);
    const activeRing = isSelected
      ? `<div style="position:absolute;width:72px;height:72px;border-radius:9999px;border:2px solid ${isParchment ? "#8B1E1E" : "rgba(103,232,249,0.85)"};box-shadow:0 0 18px ${isParchment ? "rgba(139,30,30,0.45)" : "rgba(34,211,238,0.85)"};pointer-events:none;"></div>`
      : isUnlocked
        ? `<div style="position:absolute;width:64px;height:64px;border-radius:9999px;border:1.5px solid ${isParchment ? "rgba(44,30,22,0.7)" : "rgba(52,211,153,0.65)"};pointer-events:none;"></div>`
        : "";

    return `
      <div
        data-category-dot="${treasure.categoria}"
        data-dot-color="${isParchment ? "#2C1E16" : "#22d3ee"}"
        data-ufo-marker="${treasure.id}"
        style="position:relative;width:${auraPx}px;height:${auraPx}px;display:flex;align-items:center;justify-content:center;"
      >
        <div
          style="position:absolute;inset:0;border-radius:9999px;background:${
            isParchment
              ? "radial-gradient(circle, rgba(244,232,209,0.55) 0%, rgba(139,30,30,0.12) 48%, rgba(44,30,22,0) 76%)"
              : "radial-gradient(circle, rgba(34,211,238,0.34) 0%, rgba(16,185,129,0.12) 48%, rgba(34,211,238,0) 76%)"
          };filter:blur(7px);pointer-events:none;"
        ></div>
        ${activeRing}
        <svg
          data-testid="ufo-saucer-${treasure.id}"
          width="${saucerW}"
          height="${saucerH}"
          viewBox="0 0 96 68"
          fill="none"
          style="position:relative;z-index:2;opacity:0.95;filter:blur(0.75px) drop-shadow(0 0 ${isParchment ? "6px rgba(44,30,22,0.55)" : "10px rgba(34,211,238,0.95)"});user-select:none;"
        >
          <polygon points="35,36 61,36 74,66 22,66" fill="${isParchment ? "rgba(139,30,30,0.22)" : "rgba(103,232,249,0.32)"}" />
          <path d="M31 28 C33 12, 63 12, 65 28 Z" fill="${isParchment ? "#F4E8D1" : "rgba(224,242,254,0.92)"}" stroke="${isParchment ? "#2C1E16" : "#ffffff"}" stroke-width="2" />
          <ellipse cx="48" cy="31" rx="40" ry="12" fill="${isParchment ? "#2C1E16" : "#082f49"}" stroke="${isParchment ? "#F4E8D1" : "#a5f3fc"}" stroke-width="2.4" />
          <ellipse cx="48" cy="29.5" rx="31" ry="6.8" fill="${isParchment ? "#8B1E1E" : "#22d3ee"}" opacity="0.88" />
          <circle cx="20" cy="31" r="3" fill="#F4E8D1" />
          <circle cx="34" cy="35.2" r="3.2" fill="${isParchment ? "#D9B382" : "#5eead4"}" />
          <circle cx="48" cy="36.6" r="3.4" fill="#F4E8D1" />
          <circle cx="62" cy="35.2" r="3.2" fill="${isParchment ? "#D9B382" : "#5eead4"}" />
          <circle cx="76" cy="31" r="3" fill="#F4E8D1" />
        </svg>
      </div>
    `;
  }

  // Exclusive visualization for "Tesoros No Encontrados":
  // Ultra-diffused ethereal white mist + softly blurred black "$" (#000000) in the center
  if (treasure.categoria === "Tesoros No Encontrados") {
    const stainPx = isSelected ? 128 : inRange ? 118 : 108;
    const dollarFontSize = isSelected ? 34 : inRange ? 31 : 28;
    const activeRing = isSelected
      ? `<div style="position:absolute;width:44px;height:44px;border-radius:9999px;border:1.5px solid ${isParchment ? "rgba(139,30,30,0.72)" : "rgba(251,191,36,0.55)"};box-shadow:0 0 16px ${isParchment ? "rgba(139,30,30,0.28)" : "rgba(251,191,36,0.38)"};pointer-events:none;"></div>`
      : isMissionHighlighted
        ? `<div class="animate-treasure-pulse" style="position:absolute;width:54px;height:54px;border-radius:9999px;border:1.5px solid rgba(253,224,71,0.45);background:rgba(255,255,255,0.06);pointer-events:none;"></div>`
        : isUnlocked
          ? `<div style="position:absolute;width:40px;height:40px;border-radius:9999px;border:1px solid ${isParchment ? "rgba(44,30,22,0.45)" : "rgba(245,158,11,0.32)"};pointer-events:none;"></div>`
          : "";

    return `
      <div
        data-category-dot="${treasure.categoria}"
        data-dot-color="#ffffff"
        data-unfound-treasure-marker="${treasure.id}"
        style="position:relative;width:${stainPx}px;height:${stainPx}px;display:flex;align-items:center;justify-content:center;"
      >
        <div
          style="position:absolute;inset:0;border-radius:9999px;background:radial-gradient(circle, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0) 75%);filter:blur(10px);pointer-events:none;"
        ></div>
        ${activeRing}
        <span
          data-testid="unfound-treasure-dollar-${treasure.id}"
          style="position:relative;z-index:2;color:#000000;opacity:${isParchment ? "0.7" : "0.52"};filter:blur(1.2px);font-family:'Cinzel', Georgia, 'Times New Roman', serif;font-size:${dollarFontSize}px;font-weight:900;line-height:1;text-shadow:0 0 12px rgba(255,255,255,0.55), 0 0 22px rgba(255,255,255,0.35);user-select:none;display:flex;align-items:center;justify-content:center;"
        >$</span>
      </div>
    `;
  }

  // RDR2 1899 Engraved Ink-Stamp Marker Style when "Mapa Pergamino" is active
  if (isParchment) {
    const isCrimsonInkCategory =
      treasure.categoria === "Bandidos Históricos" ||
      treasure.categoria === "Monstruos" ||
      treasure.categoria === "Batallas Históricas" ||
      treasure.categoria === "Patrimonial Histórico Embrujado";
    const stampSize = isSelected ? 36 : inRange ? 34 : isUnlocked ? 30 : 28;
    const glyphSize = isSelected ? 17 : inRange ? 16 : 14;
    const inkColor =
      isSelected || isCrimsonInkCategory || !isUnlocked ? "#8B1E1E" : "#2C1E16";
    const borderColor = isSelected
      ? "#8B1E1E"
      : isCrimsonInkCategory
        ? "#8B1E1E"
        : "#2C1E16";
    const glyphPath = getCategoryGlyph(treasure.categoria);

    const pulseRingHtml =
      inRange && !isUnlocked
        ? `<div class="animate-treasure-pulse" style="position:absolute;width:46px;height:46px;border-radius:9999px;border:1.5px dashed #8B1E1E;background:rgba(139,30,30,0.14);pointer-events:none;"></div>`
        : isMissionHighlighted
          ? `<div class="animate-treasure-pulse" style="position:absolute;width:46px;height:46px;border-radius:9999px;border:1.8px dashed #8B1E1E;background:rgba(139,30,30,0.18);pointer-events:none;"></div>`
          : "";

    return `
      <div
        data-category-dot="${treasure.categoria}"
        data-dot-color="${borderColor}"
        data-rdr2-stamp="true"
        style="position:relative;width:46px;height:46px;display:flex;align-items:center;justify-content:center;font-family:'Cinzel', Georgia, 'Times New Roman', serif;"
      >
        ${pulseRingHtml}
        <span
          style="position:relative;width:${stampSize}px;height:${stampSize}px;border-radius:9999px;background:radial-gradient(circle at 35% 30%, #FAF3E3, #F4E8D1 68%, #E6D3B3 100%);border:2.4px solid ${borderColor};box-shadow:${
            isSelected
              ? "0 0 0 3px rgba(139,30,30,0.28), 0 4px 10px rgba(31,20,14,0.55)"
              : "0 0 0 1.2px rgba(244,232,209,0.7), 0 2px 7px rgba(31,20,14,0.45)"
          };display:flex;align-items:center;justify-content:center;transition:all 0.2s ease;"
        >
          <span style="position:absolute;inset:2.5px;border-radius:9999px;border:0.8px dashed rgba(44,30,22,0.55);pointer-events:none;"></span>
          <svg width="${glyphSize}" height="${glyphSize}" viewBox="0 0 24 24" fill="none" stroke="${inkColor}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="position:relative;z-index:1;">
            ${glyphPath}
          </svg>
        </span>
      </div>
    `;
  }

  const dotSize = isSelected ? 28 : inRange ? 26 : isUnlocked ? 24 : 22;
  const ringBorder =
    treasure.categoria === "Brujildos de Antaño"
      ? "2.5px solid #f3d68a"
      : isUnlocked
        ? "2.5px solid #34d399"
        : inRange
          ? "2.5px solid #ffffff"
          : `2.5px solid ${visual.dotBorder}`;
  const shadow = isSelected
    ? `0 0 0 4px rgba(255,255,255,0.28), 0 0 28px ${visual.dotGlow}, 0 0 12px ${visual.dotColor}, 0 3px 10px rgba(0,0,0,0.85)`
    : inRange
      ? `0 0 0 2px rgba(255,255,255,0.22), 0 0 26px ${visual.dotGlow}, 0 0 14px rgba(52,211,153,0.9), 0 3px 10px rgba(0,0,0,0.8)`
      : `0 0 0 2px rgba(255,255,255,0.16), 0 0 22px ${visual.dotGlow}, 0 0 10px ${visual.dotColor}, 0 3px 8px rgba(0,0,0,0.8)`;

  const pulseRingHtml =
    inRange && !isUnlocked
      ? `<div class="animate-treasure-pulse" style="position:absolute;width:44px;height:44px;border-radius:9999px;background:${visual.dotGlow};pointer-events:none;"></div>`
      : isMissionHighlighted
        ? `<div class="animate-treasure-pulse" style="position:absolute;width:44px;height:44px;border-radius:9999px;border:2px solid #fde047;background:rgba(251,191,36,0.28);pointer-events:none;"></div>`
        : "";

  return `
    <div
      data-category-dot="${treasure.categoria}"
      data-dot-color="${visual.dotColor}"
      style="position:relative;width:44px;height:44px;display:flex;align-items:center;justify-content:center;"
    >
      ${pulseRingHtml}
      <span
        style="position:relative;width:${dotSize}px;height:${dotSize}px;border-radius:9999px;background:radial-gradient(circle at 30% 28%, #ffffff, ${visual.dotBorder} 28%, ${visual.dotColor} 76%, rgba(9,13,22,0.55) 100%);border:${ringBorder};box-shadow:${shadow};transition:width 0.2s ease, height 0.2s ease, box-shadow 0.2s ease;display:block;"
      ></span>
    </div>
  `;
}

/**
 * Enhances OpenFreeMap vector styles with a rich game-grade palette,
 * 3D extruded buildings, and atmospheric lighting.
 */
function enhanceVectorStyleForGame(map: maplibregl.Map, theme: MapTheme) {
  if (theme === "satellite") return;

  const layers = map.getStyle().layers ?? [];

  const safeSetPaint = (
    layerId: string,
    prop: Parameters<maplibregl.Map["setPaintProperty"]>[1],
    value: Parameters<maplibregl.Map["setPaintProperty"]>[2]
  ): void => {
    if (map.getLayer(layerId)) {
      try {
        map.setPaintProperty(layerId, prop, value);
      } catch {
        // Ignore incompatible paint properties across style variants
      }
    }
  };

  const safeSetLayout = (
    layerId: string,
    prop: Parameters<maplibregl.Map["setLayoutProperty"]>[1],
    value: Parameters<maplibregl.Map["setLayoutProperty"]>[2]
  ): void => {
    if (map.getLayer(layerId)) {
      try {
        map.setLayoutProperty(layerId, prop, value);
      } catch {
        // Ignore incompatible layout properties across style variants
      }
    }
  };

  if (theme === "parchment") {
    // Register crisp 1899 engraved cartographic drawings (mountains, forests, church/cathedral crosses)
    registerParchmentCartographySprites(map);

    // Red Dead Redemption 2 (1899) Aged Ochre + Aged Sepia-Celeste Water + High-Legibility Ink Labels
    for (const rawLayer of layers) {
      const id = rawLayer.id;
      const idLower = id.toLowerCase();
      const sourceLayer =
        "source-layer" in rawLayer && typeof rawLayer["source-layer"] === "string"
          ? rawLayer["source-layer"].toLowerCase()
          : "";

      if (rawLayer.type === "background") {
        safeSetPaint(id, "background-color", "#D9B67C");
        continue;
      }

      if (rawLayer.type === "fill") {
        // Oceans, lakes, reservoirs, lagoons -> Aged Sepia-Celeste (#7FA8AE)
        if (
          sourceLayer === "water" ||
          idLower.includes("water") ||
          idLower.includes("ocean") ||
          idLower.includes("lake") ||
          idLower.includes("sea")
        ) {
          safeSetPaint(id, "fill-color", "#7FA8AE");
          safeSetPaint(id, "fill-outline-color", "#4D7076");
          safeSetPaint(id, "fill-opacity", 0.96);
          continue;
        }

        // Glaciers / snow peaks -> Warm ivory ochre
        if (idLower.includes("ice") || idLower.includes("glacier")) {
          safeSetPaint(id, "fill-color", "#E6D5B0");
          continue;
        }

        // Parks, forests, woods, grass -> Muted antique olive-ochre
        if (
          sourceLayer === "park" ||
          sourceLayer === "landcover" ||
          idLower.includes("park") ||
          idLower.includes("wood") ||
          idLower.includes("forest") ||
          idLower.includes("grass") ||
          idLower.includes("wetland") ||
          idLower.includes("sand")
        ) {
          safeSetPaint(
            id,
            "fill-color",
            idLower.includes("wood") || idLower.includes("forest")
              ? "#B39E68"
              : "#C3AE76"
          );
          safeSetPaint(id, "fill-opacity", 0.65);
          continue;
        }

        // 2D buildings -> Warm ochre-sepia footprints
        if (sourceLayer === "building" || idLower.includes("building")) {
          safeSetPaint(id, "fill-color", "#C49D64");
          safeSetPaint(id, "fill-outline-color", "#84623B");
          safeSetPaint(id, "fill-opacity", 0.45);
          continue;
        }

        // Urban landuse blocks -> Deeper aged ochre
        safeSetPaint(id, "fill-color", "#CFA86C");
        safeSetPaint(id, "fill-opacity", 0.55);
        continue;
      }

      if (rawLayer.type === "fill-extrusion") {
        safeSetPaint(id, "fill-extrusion-color", "#C8A166");
        safeSetPaint(id, "fill-extrusion-opacity", 0.68);
        continue;
      }

      if (rawLayer.type === "line") {
        // Rivers, streams, canals, creeks -> Crisp Aged Sepia-Celeste (#5F8F96)
        if (
          sourceLayer === "waterway" ||
          idLower.includes("waterway") ||
          idLower.includes("river") ||
          idLower.includes("stream") ||
          idLower.includes("canal")
        ) {
          safeSetPaint(id, "line-color", "#5F8F96");
          safeSetPaint(id, "line-opacity", 0.92);
          continue;
        }

        // Park outlines
        if (idLower.includes("park")) {
          safeSetPaint(id, "line-color", "#8A7446");
          safeSetPaint(id, "line-opacity", 0.55);
          continue;
        }

        // Administrative / comuna / country borders
        if (
          sourceLayer === "boundary" ||
          idLower.includes("boundary") ||
          idLower.includes("border") ||
          idLower.includes("admin")
        ) {
          safeSetPaint(id, "line-color", "#5E3B20");
          safeSetPaint(id, "line-opacity", 0.68);
          continue;
        }

        // Railways
        if (idLower.includes("rail")) {
          safeSetPaint(id, "line-color", "#4A311E");
          safeSetPaint(id, "line-opacity", 0.72);
          continue;
        }

        // Roads, avenues, highways -> Vintage sepia-ochre cartographic inks
        if (idLower.includes("casing")) {
          safeSetPaint(id, "line-color", "#775431");
          safeSetPaint(id, "line-opacity", 0.78);
        } else if (
          idLower.includes("motorway") ||
          idLower.includes("trunk") ||
          idLower.includes("primary") ||
          idLower.includes("major")
        ) {
          safeSetPaint(id, "line-color", "#B47A3C");
          safeSetPaint(id, "line-opacity", 0.9);
        } else if (idLower.includes("path") || idLower.includes("footway")) {
          safeSetPaint(id, "line-color", "#8B6943");
          safeSetPaint(id, "line-opacity", 0.58);
        } else {
          safeSetPaint(id, "line-color", "#A17C4E");
          safeSetPaint(id, "line-opacity", 0.8);
        }
        continue;
      }

      if (rawLayer.type === "symbol") {
        // Water body & river labels -> Deep antique celeste-slate ink
        if (
          sourceLayer === "water_name" ||
          idLower.includes("water") ||
          idLower.includes("river") ||
          idLower.includes("ocean") ||
          idLower.includes("lake")
        ) {
          safeSetPaint(id, "text-color", "#1D3E44");
          safeSetPaint(id, "text-halo-color", "#CFE0DC");
          safeSetPaint(id, "text-halo-width", 2.2);
          safeSetPaint(id, "text-halo-blur", 0.35);
          safeSetPaint(id, "text-opacity", 0.96);
          safeSetLayout(id, "text-font", ["Noto Sans Italic"]);
          safeSetLayout(id, "text-letter-spacing", 0.08);
          continue;
        }

        // Comunas, barrios, cities, towns, regions -> High-legibility engraved dark sepia ink
        if (
          sourceLayer === "place" ||
          idLower.includes("place") ||
          idLower.includes("city") ||
          idLower.includes("town") ||
          idLower.includes("village") ||
          idLower.includes("suburb") ||
          idLower.includes("neighbourhood") ||
          idLower.includes("quarter") ||
          idLower.includes("state") ||
          idLower.includes("country")
        ) {
          safeSetPaint(id, "text-color", "#1A0F07");
          safeSetPaint(id, "text-halo-color", "#F2DFB4");
          safeSetPaint(id, "text-halo-width", 2.8);
          safeSetPaint(id, "text-halo-blur", 0.35);
          safeSetPaint(id, "text-opacity", 1);
          safeSetLayout(id, "text-font", ["Noto Sans Bold"]);
          safeSetLayout(id, "text-transform", "uppercase");
          safeSetLayout(id, "text-letter-spacing", 0.09);
          if (
            idLower.includes("suburb") ||
            idLower.includes("town") ||
            idLower.includes("neighbourhood") ||
            idLower.includes("quarter")
          ) {
            safeSetLayout(id, "text-size", [
              "interpolate",
              ["linear"],
              ["zoom"],
              9,
              11.5,
              12,
              14,
              15,
              16,
            ]);
          } else if (idLower.includes("city") || idLower.includes("capital")) {
            safeSetLayout(id, "text-size", [
              "interpolate",
              ["linear"],
              ["zoom"],
              5,
              12,
              9,
              16,
              13,
              20,
            ]);
          }
          continue;
        }

        // Street & avenue names -> Crisp dark ink with warm ochre halo & boosted readable size
        if (
          sourceLayer === "transportation_name" ||
          idLower.includes("highway") ||
          idLower.includes("road") ||
          idLower.includes("street")
        ) {
          safeSetPaint(id, "text-color", "#1D1108");
          safeSetPaint(id, "text-halo-color", "#F4E2BA");
          safeSetPaint(id, "text-halo-width", 2.5);
          safeSetPaint(id, "text-halo-blur", 0.28);
          safeSetPaint(id, "text-opacity", 1);
          safeSetLayout(id, "text-font", ["Noto Sans Bold"]);
          safeSetLayout(id, "text-letter-spacing", 0.04);
          safeSetLayout(id, "text-size", [
            "interpolate",
            ["linear"],
            ["zoom"],
            12,
            10.5,
            14,
            12.5,
            16,
            14,
            18,
            15.5,
          ]);
          continue;
        }

        // Other labels (POIs, peaks, stations)
        safeSetPaint(id, "text-color", "#2C1B0F");
        safeSetPaint(id, "text-halo-color", "#EFE0B8");
        safeSetPaint(id, "text-halo-width", 2);
        safeSetPaint(id, "text-opacity", 0.92);
      }
    }

    // Add subtle topographic hillshade relief (Andes & hills) underneath water, roads, and labels
    if (!map.getSource("esri-hillshade")) {
      try {
        map.addSource("esri-hillshade", {
          type: "raster",
          tiles: [
            "https://server.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}",
          ],
          tileSize: 256,
          maxzoom: 16,
          attribution: "Relieve &copy; Esri · Cartografía 1899",
        });

        const firstWaterOrLineLayer = layers.find(
          (l) =>
            l.id.toLowerCase().includes("water") ||
            l.type === "line" ||
            l.type === "symbol"
        )?.id;

        map.addLayer(
          {
            id: "cronica-parchment-hillshade",
            type: "raster",
            source: "esri-hillshade",
            paint: {
              "raster-opacity": 0.24,
              "raster-contrast": 0.14,
              "raster-saturation": -0.5,
            },
          },
          firstWaterOrLineLayer
        );
      } catch {
        // Ignore if hillshade source already exists or fails
      }
    }

    // 1. Engraved Cartographic Woodland / Forest Fill Patterns on ALL real OpenMapTiles woods & parks
    const firstRoadOrLabelLayer = layers.find(
      (l) =>
        (l.type === "line" &&
          "source-layer" in l &&
          l["source-layer"] === "transportation") ||
        l.type === "symbol"
    )?.id;

    if (map.getSource("openmaptiles")) {
      if (!map.getLayer("cronica-parchment-forest-wood")) {
        try {
          map.addLayer(
            {
              id: "cronica-parchment-forest-wood",
              type: "fill",
              source: "openmaptiles",
              "source-layer": "landcover",
              filter: ["==", ["get", "class"], "wood"],
              paint: {
                "fill-pattern": "rdr2-forest-pattern",
                "fill-opacity": 0.88,
              },
            },
            firstRoadOrLabelLayer
          );
        } catch {
          // Ignore if source-layer unavailable
        }
      }

      if (!map.getLayer("cronica-parchment-forest-park")) {
        try {
          map.addLayer(
            {
              id: "cronica-parchment-forest-park",
              type: "fill",
              source: "openmaptiles",
              "source-layer": "park",
              paint: {
                "fill-pattern": "rdr2-forest-pattern",
                "fill-opacity": 0.7,
              },
            },
            firstRoadOrLabelLayer
          );
        } catch {
          // Ignore if source-layer unavailable
        }
      }

      // 2. Engraved Cartographic Mountain Drawings on ALL real OSM mountain peaks
      if (!map.getLayer("cronica-parchment-osm-peaks")) {
        try {
          map.addLayer({
            id: "cronica-parchment-osm-peaks",
            type: "symbol",
            source: "openmaptiles",
            "source-layer": "mountain_peak",
            minzoom: 9.5,
            layout: {
              "icon-image": "rdr2-mountain-peak",
              "icon-size": [
                "interpolate",
                ["linear"],
                ["zoom"],
                9.5,
                0.42,
                12,
                0.68,
                15,
                0.92,
              ],
              "icon-allow-overlap": false,
              "icon-padding": 6,
            },
            paint: {
              "icon-opacity": 0.86,
            },
          });
        } catch {
          // Ignore if source-layer unavailable
        }
      }

      // 3. Engraved Crosses on ALL real OSM Churches, Parishes, Chapels & Cathedrals
      if (!map.getLayer("cronica-parchment-osm-churches")) {
        try {
          map.addLayer({
            id: "cronica-parchment-osm-churches",
            type: "symbol",
            source: "openmaptiles",
            "source-layer": "poi",
            minzoom: 12.2,
            filter: [
              "any",
              ["==", ["get", "class"], "place_of_worship"],
              [
                "in",
                ["get", "subclass"],
                ["literal", ["church", "cathedral", "chapel", "monastery", "christian"]],
              ],
            ],
            layout: {
              "icon-image": [
                "case",
                ["==", ["get", "subclass"], "cathedral"],
                "rdr2-cathedral-cross",
                "rdr2-church-cross",
              ],
              "icon-size": [
                "interpolate",
                ["linear"],
                ["zoom"],
                12.2,
                0.48,
                14.5,
                0.68,
                17,
                0.88,
              ],
              "icon-allow-overlap": false,
              "icon-padding": 4,
            },
            paint: {
              "icon-opacity": 0.94,
            },
          });
        } catch {
          // Ignore if source-layer unavailable
        }
      }
    }

    // 4. Curated Regional Andean Peaks, Coastal Ranges & Cerros Islas (visible from regional zoom!)
    if (!map.getSource("cronica-parchment-mountains")) {
      map.addSource("cronica-parchment-mountains", {
        type: "geojson",
        data: buildParchmentMountainsGeoJson(),
      });
      map.addLayer({
        id: "cronica-parchment-andes-peaks",
        type: "symbol",
        source: "cronica-parchment-mountains",
        minzoom: 6.2,
        maxzoom: 15.8,
        layout: {
          "icon-image": [
            "match",
            ["get", "kind"],
            "hill",
            "rdr2-hill-mound",
            "rdr2-mountain-peak",
          ],
          "icon-size": [
            "interpolate",
            ["linear"],
            ["zoom"],
            6.5,
            0.48,
            9,
            0.78,
            12,
            1.02,
            15,
            0.9,
          ],
          "icon-allow-overlap": true,
          "icon-ignore-placement": true,
        },
        paint: {
          "icon-opacity": [
            "interpolate",
            ["linear"],
            ["zoom"],
            6.2,
            0.68,
            8.5,
            0.88,
            14.5,
            0.78,
            15.8,
            0.25,
          ],
        },
      });
    }

    // 5. Curated Major Woodlands & Nature Parks clusters for mid-zoom forest richness
    if (!map.getSource("cronica-parchment-forests")) {
      map.addSource("cronica-parchment-forests", {
        type: "geojson",
        data: buildParchmentForestsGeoJson(),
      });
      map.addLayer({
        id: "cronica-parchment-forest-clusters",
        type: "symbol",
        source: "cronica-parchment-forests",
        minzoom: 7.2,
        maxzoom: 13.8,
        layout: {
          "icon-image": "rdr2-forest-cluster",
          "icon-size": [
            "interpolate",
            ["linear"],
            ["zoom"],
            7.2,
            0.52,
            10,
            0.78,
            12.8,
            0.96,
          ],
          "icon-allow-overlap": false,
          "icon-padding": 4,
        },
        paint: {
          "icon-opacity": [
            "interpolate",
            ["linear"],
            ["zoom"],
            7.2,
            0.68,
            10,
            0.85,
            13.2,
            0.45,
            13.8,
            0.1,
          ],
        },
      });
    }

    // 6. Curated Iconic Cathedrals, Basilicas & Historic Parishes with engraved crosses
    if (!map.getSource("cronica-parchment-cathedrals")) {
      map.addSource("cronica-parchment-cathedrals", {
        type: "geojson",
        data: buildParchmentCathedralsGeoJson(),
      });
      map.addLayer({
        id: "cronica-parchment-cathedrals-layer",
        type: "symbol",
        source: "cronica-parchment-cathedrals",
        minzoom: 10.2,
        layout: {
          "icon-image": [
            "match",
            ["get", "kind"],
            "cathedral",
            "rdr2-cathedral-cross",
            "rdr2-church-cross",
          ],
          "icon-size": [
            "interpolate",
            ["linear"],
            ["zoom"],
            10.2,
            0.46,
            12.5,
            0.64,
            15,
            0.84,
            17.5,
            0.96,
          ],
          "icon-allow-overlap": true,
          "icon-ignore-placement": false,
        },
        paint: {
          "icon-opacity": 0.95,
        },
      });
    }
  }

  if (theme === "dark") {
    // Rich Nocturno Dorado RPG Palette (midnight sapphire, glowing emerald parks, warm amber avenues)
    safeSetPaint("background", "background-color", "#080f1e");
    safeSetPaint("landuse_residential", "fill-color", "#0d182d");
    safeSetPaint("landcover_wood", "fill-color", "#0a332b");
    safeSetPaint("park", "fill-color", "#0c4236");
    safeSetPaint("park_outline", "line-color", "#10b981");
    safeSetPaint("park_outline", "line-opacity", 0.5);
    safeSetPaint("water", "fill-color", "#072038");
    safeSetPaint("waterway", "line-color", "#0ea5e9");
    safeSetPaint("highway_path", "line-color", "#1e3a5f");
    safeSetPaint("highway_minor", "line-color", "#1e3352");
    safeSetPaint("highway_major_casing", "line-color", "#78350f");
    safeSetPaint("highway_major_inner", "line-color", "#d97706");
    safeSetPaint("highway_major_subtle", "line-color", "#b45309");
    safeSetPaint("highway_motorway_casing", "line-color", "#92400e");
    safeSetPaint("highway_motorway_inner", "line-color", "#f59e0b");
    safeSetPaint("highway_motorway_subtle", "line-color", "#d97706");
    safeSetPaint("highway_name_other", "text-color", "#fef3c7");
    safeSetPaint("highway_name_other", "text-halo-color", "#070d19");
    safeSetPaint("place_suburb", "text-color", "#fde68a");
    safeSetPaint("place_town", "text-color", "#fde68a");
    safeSetPaint("place_city", "text-color", "#fef08a");

    // Hide flat 2D building fill so our 3D extrusion takes center stage cleanly
    if (map.getLayer("building")) {
      safeSetPaint("building", "fill-opacity", 0.15);
    }
  }

  // Insert real 3D extruded buildings below the first symbol/label layer
  if (map.getSource("openmaptiles") && !map.getLayer("cronica-3d-buildings")) {
    const firstSymbolLayer = layers.find((l) => l.type === "symbol")?.id;

    map.addLayer(
      {
        id: "cronica-3d-buildings",
        source: "openmaptiles",
        "source-layer": "building",
        type: "fill-extrusion",
        minzoom: 13.5,
        paint: {
          "fill-extrusion-color":
            theme === "dark"
              ? [
                  "interpolate",
                  ["linear"],
                  ["coalesce", ["get", "render_height"], 10],
                  0,
                  "#14233d",
                  12,
                  "#1d3356",
                  28,
                  "#2b4875",
                  60,
                  "#3f5d8f",
                ]
              : [
                  "interpolate",
                  ["linear"],
                  ["coalesce", ["get", "render_height"], 10],
                  0,
                  "#cfa96c",
                  15,
                  "#b88f54",
                  35,
                  "#966e3a",
                ],
          "fill-extrusion-height": [
            "interpolate",
            ["linear"],
            ["zoom"],
            13.5,
            0,
            14.8,
            ["coalesce", ["get", "render_height"], 9.5],
          ],
          "fill-extrusion-base": [
            "interpolate",
            ["linear"],
            ["zoom"],
            13.5,
            0,
            14.8,
            ["coalesce", ["get", "render_min_height"], 0],
          ],
          "fill-extrusion-opacity": theme === "dark" ? 0.88 : 0.8,
          "fill-extrusion-vertical-gradient": true,
        },
      },
      firstSymbolLayer
    );
  }
}

/**
 * Ensures the 3D ground-projected 40m radar ring and triple-layer neon historic streets
 * are attached to the active MapLibre style.
 */
function ensureGameOverlayLayers(
  map: maplibregl.Map,
  userCoords: Coordinates,
  treasures: Treasure[],
  unlockedIds: string[],
  isVirtualMode: boolean,
  isClearVision: boolean,
  mapTheme: MapTheme
) {
  const isParchment = mapTheme === "parchment";
  const unlockedSet = new Set(unlockedIds);
  const circleData = buildGeodesicCircleFeature(
    userCoords,
    UNLOCK_RADIUS_METERS
  );
  const streetsData = buildHistoricStreetsGeoJson(
    treasures,
    userCoords,
    unlockedSet,
    isClearVision
  );
  const banditStainsData = buildBanditStainsGeoJson(treasures, unlockedSet);
  const dinoStainsData = buildDinoStainsGeoJson(treasures, unlockedSet);
  const unfoundStainsData = buildUnfoundTreasureStainsGeoJson(
    treasures,
    unlockedSet
  );
  const ufoStainsData = buildUfoStainsGeoJson(treasures, unlockedSet);

  // 000. Diffused Cosmic Cyan Mist for Lugar de Avistamiento Ufológico
  const ufoSource = map.getSource(
    "cronica-ufo-stains"
  ) as maplibregl.GeoJSONSource | undefined;

  if (!ufoSource) {
    map.addSource("cronica-ufo-stains", {
      type: "geojson",
      data: ufoStainsData,
    });

    map.addLayer({
      id: "cronica-ufo-stain-outer",
      type: "circle",
      source: "cronica-ufo-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          2,
          12,
          7,
          28,
          10,
          50,
          13,
          90,
          16,
          170,
          18,
          320,
        ],
        "circle-color": "#22d3ee",
        "circle-blur": 1,
        "circle-opacity": 0.24,
      },
    });

    map.addLayer({
      id: "cronica-ufo-stain-core",
      type: "circle",
      source: "cronica-ufo-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          2,
          6,
          7,
          14,
          10,
          26,
          13,
          48,
          16,
          90,
          18,
          175,
        ],
        "circle-color": "#67e8f9",
        "circle-blur": 0.9,
        "circle-opacity": 0.34,
      },
    });
  } else {
    ufoSource.setData(ufoStainsData);
  }

  // 00. Diffused White Stains ("Manchas blancas difusas" ~175m) for Tesoros No Encontrados
  const unfoundSource = map.getSource(
    "cronica-unfound-treasure-stains"
  ) as maplibregl.GeoJSONSource | undefined;

  if (!unfoundSource) {
    map.addSource("cronica-unfound-treasure-stains", {
      type: "geojson",
      data: unfoundStainsData,
    });

    // Wide white diffused mist (~175m zone)
    map.addLayer({
      id: "cronica-unfound-stain-outer",
      type: "circle",
      source: "cronica-unfound-treasure-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          2,
          12,
          7,
          28,
          10,
          50,
          13,
          92,
          16,
          175,
          18,
          340,
        ],
        "circle-color": "#ffffff",
        "circle-blur": 1,
        "circle-opacity": 0.11,
      },
    });

    // Mid luminous white shroud
    map.addLayer({
      id: "cronica-unfound-stain-mid",
      type: "circle",
      source: "cronica-unfound-treasure-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          7,
          16,
          10,
          30,
          13,
          56,
          16,
          108,
          18,
          210,
        ],
        "circle-color": "#ffffff",
        "circle-blur": 1,
        "circle-opacity": 0.14,
      },
    });

    // Soft white center core to contrast with the black "$"
    map.addLayer({
      id: "cronica-unfound-stain-core",
      type: "circle",
      source: "cronica-unfound-treasure-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          7,
          9,
          10,
          16,
          13,
          30,
          16,
          56,
          18,
          110,
        ],
        "circle-color": "#ffffff",
        "circle-blur": 1,
        "circle-opacity": 0.16,
      },
    });
  } else {
    unfoundSource.setData(unfoundStainsData);
  }

  // 0a. Diffused Green Stains ("Manchas verdes difuminadas") for Dinosaurios de Santiago
  const dinoSource = map.getSource(
    "cronica-dino-stains"
  ) as maplibregl.GeoJSONSource | undefined;

  if (!dinoSource) {
    map.addSource("cronica-dino-stains", {
      type: "geojson",
      data: dinoStainsData,
    });

    map.addLayer({
      id: "cronica-dino-stain-outer",
      type: "circle",
      source: "cronica-dino-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          2,
          11,
          7,
          26,
          10,
          48,
          13,
          86,
          16,
          162,
          18,
          320,
        ],
        "circle-color": "#16a34a",
        "circle-blur": 1,
        "circle-opacity": [
          "case",
          ["==", ["get", "unlocked"], 1],
          0.34,
          0.48,
        ],
      },
    });

    map.addLayer({
      id: "cronica-dino-stain-mid",
      type: "circle",
      source: "cronica-dino-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          7,
          15,
          10,
          28,
          13,
          52,
          16,
          100,
          18,
          196,
        ],
        "circle-color": "#15803d",
        "circle-blur": 0.85,
        "circle-opacity": [
          "case",
          ["==", ["get", "unlocked"], 1],
          0.38,
          0.56,
        ],
      },
    });

    map.addLayer({
      id: "cronica-dino-stain-core",
      type: "circle",
      source: "cronica-dino-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          7,
          8,
          10,
          15,
          13,
          27,
          16,
          50,
          18,
          98,
        ],
        "circle-color": "#4ade80",
        "circle-blur": 0.72,
        "circle-opacity": [
          "case",
          ["==", ["get", "unlocked"], 1],
          0.3,
          0.44,
        ],
      },
    });
  } else {
    dinoSource.setData(dinoStainsData);
  }

  // 0. Diffused Red Stains ("Manchas rojas difuminadas") for Bandidos Históricos
  const banditSource = map.getSource(
    "cronica-bandit-stains"
  ) as maplibregl.GeoJSONSource | undefined;

  if (!banditSource) {
    map.addSource("cronica-bandit-stains", {
      type: "geojson",
      data: banditStainsData,
    });

    // Wide diffused blood-red outer mist
    map.addLayer({
      id: "cronica-bandit-stain-outer",
      type: "circle",
      source: "cronica-bandit-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          2,
          10,
          7,
          24,
          10,
          44,
          13,
          82,
          16,
          155,
          18,
          310,
        ],
        "circle-color": "#dc2626",
        "circle-blur": 1,
        "circle-opacity": [
          "case",
          ["==", ["get", "unlocked"], 1],
          0.26,
          0.46,
        ],
      },
    });

    // Mid crimson atmospheric stain
    map.addLayer({
      id: "cronica-bandit-stain-mid",
      type: "circle",
      source: "cronica-bandit-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          7,
          14,
          10,
          26,
          13,
          50,
          16,
          96,
          18,
          190,
        ],
        "circle-color": "#991b1b",
        "circle-blur": 0.85,
        "circle-opacity": [
          "case",
          ["==", ["get", "unlocked"], 1],
          0.32,
          0.58,
        ],
      },
    });

    // Deep scarlet inner glow core
    map.addLayer({
      id: "cronica-bandit-stain-core",
      type: "circle",
      source: "cronica-bandit-stains",
      paint: {
        "circle-radius": [
          "interpolate",
          ["exponential", 2],
          ["zoom"],
          7,
          7,
          10,
          14,
          13,
          26,
          16,
          48,
          18,
          95,
        ],
        "circle-color": "#ef4444",
        "circle-blur": 0.72,
        "circle-opacity": [
          "case",
          ["==", ["get", "unlocked"], 1],
          0.24,
          0.44,
        ],
      },
    });
  } else {
    banditSource.setData(banditStainsData);
  }

  // 1. 40-meter Ground Radar Source & Layers
  const radiusSource = map.getSource(
    "cronica-player-radius"
  ) as maplibregl.GeoJSONSource | undefined;

  const radarFillColor = isParchment
    ? "#8B1E1E"
    : isVirtualMode
      ? "#f59e0b"
      : "#10b981";
  const radarFillOpacity = isParchment ? 0.08 : 0.16;
  const radarGlowColor = isParchment
    ? "#2C1E16"
    : isVirtualMode
      ? "#fbbf24"
      : "#34d399";
  const radarGlowOpacity = isParchment ? 0.2 : 0.55;
  const radarRingColor = isParchment
    ? "#8B1E1E"
    : isVirtualMode
      ? "#fde68a"
      : "#6ee7b7";

  if (!radiusSource) {
    map.addSource("cronica-player-radius", {
      type: "geojson",
      data: circleData,
    });

    map.addLayer({
      id: "cronica-player-radius-fill",
      type: "fill",
      source: "cronica-player-radius",
      paint: {
        "fill-color": radarFillColor,
        "fill-opacity": radarFillOpacity,
      },
    });

    map.addLayer({
      id: "cronica-player-radius-glow",
      type: "line",
      source: "cronica-player-radius",
      paint: {
        "line-color": radarGlowColor,
        "line-width": isParchment ? 5 : 8,
        "line-blur": isParchment ? 2 : 6,
        "line-opacity": radarGlowOpacity,
      },
    });

    map.addLayer({
      id: "cronica-player-radius-ring",
      type: "line",
      source: "cronica-player-radius",
      paint: {
        "line-color": radarRingColor,
        "line-width": 2.2,
        "line-dasharray": isParchment ? [4, 3] : [3, 2],
        "line-opacity": 0.92,
      },
    });
  } else {
    radiusSource.setData(circleData);
    map.setPaintProperty("cronica-player-radius-fill", "fill-color", radarFillColor);
    map.setPaintProperty("cronica-player-radius-fill", "fill-opacity", radarFillOpacity);
    map.setPaintProperty("cronica-player-radius-glow", "line-color", radarGlowColor);
    map.setPaintProperty("cronica-player-radius-glow", "line-opacity", radarGlowOpacity);
    map.setPaintProperty("cronica-player-radius-ring", "line-color", radarRingColor);
  }

  // 2. Triple-Layer Historic Streets Source & Layers (RDR2 cartographic ink in parchment, neon glow otherwise)
  const streetsSource = map.getSource(
    "cronica-historic-streets"
  ) as maplibregl.GeoJSONSource | undefined;

  if (!streetsSource) {
    map.addSource("cronica-historic-streets", {
      type: "geojson",
      data: streetsData,
    });

    if (isParchment) {
      // RDR2 Cartographic Ink Streets: outer ink casing + paper gap + dashed rust-red (#8B1E1E) / deep sepia (#1F140E) core
      map.addLayer({
        id: "cronica-streets-bloom",
        type: "line",
        source: "cronica-historic-streets",
        layout: { "line-cap": "butt", "line-join": "round" },
        paint: {
          "line-color": [
            "match",
            ["get", "state"],
            "emerald",
            "#1F140E",
            "#8B1E1E",
          ],
          "line-width": 9,
          "line-blur": ["+", 1, ["coalesce", ["get", "coreBlur"], 0]],
          "line-opacity": ["*", ["coalesce", ["get", "coreOpacity"], 0.9], 0.42],
        },
      });

      map.addLayer({
        id: "cronica-streets-halo",
        type: "line",
        source: "cronica-historic-streets",
        layout: { "line-cap": "butt", "line-join": "round" },
        paint: {
          "line-color": "#F4E8D1",
          "line-width": 5.4,
          "line-blur": ["*", ["coalesce", ["get", "coreBlur"], 0], 0.5],
          "line-opacity": ["*", ["coalesce", ["get", "coreOpacity"], 0.9], 0.78],
        },
      });

      map.addLayer({
        id: "cronica-streets-core",
        type: "line",
        source: "cronica-historic-streets",
        layout: { "line-cap": "butt", "line-join": "round" },
        paint: {
          "line-color": [
            "match",
            ["get", "state"],
            "emerald",
            "#1F140E",
            "#8B1E1E",
          ],
          "line-width": 2.8,
          "line-dasharray": [4, 2.5],
          "line-blur": ["coalesce", ["get", "coreBlur"], 0],
          "line-opacity": ["coalesce", ["get", "coreOpacity"], 0.94],
        },
      });
    } else {
      // Outer wide bloom glow (fades & blurs smoothly with distance)
      map.addLayer({
        id: "cronica-streets-bloom",
        type: "line",
        source: "cronica-historic-streets",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": [
            "match",
            ["get", "state"],
            "emerald",
            "#10b981",
            "#f59e0b",
          ],
          "line-width": 22,
          "line-blur": ["+", 12, ["*", ["coalesce", ["get", "coreBlur"], 0], 1.5]],
          "line-opacity": ["coalesce", ["get", "bloomOpacity"], 0.42],
        },
      });

      // Mid neon halo
      map.addLayer({
        id: "cronica-streets-halo",
        type: "line",
        source: "cronica-historic-streets",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": [
            "match",
            ["get", "state"],
            "emerald",
            "#34d399",
            "#fbbf24",
          ],
          "line-width": 10,
          "line-blur": ["+", 3, ["coalesce", ["get", "coreBlur"], 0]],
          "line-opacity": ["coalesce", ["get", "haloOpacity"], 0.65],
        },
      });

      // Razor-sharp bright inner core
      map.addLayer({
        id: "cronica-streets-core",
        type: "line",
        source: "cronica-historic-streets",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": [
            "match",
            ["get", "state"],
            "emerald",
            "#a7f3d0",
            "#fef08a",
          ],
          "line-width": 3.8,
          "line-blur": ["coalesce", ["get", "coreBlur"], 0],
          "line-opacity": ["coalesce", ["get", "coreOpacity"], 0.9],
        },
      });
    }
  } else {
    streetsSource.setData(streetsData);
  }
}

interface ManagedTreasureMarker {
  marker: maplibregl.Marker;
  root: HTMLElement;
  fxWrapper: HTMLElement;
  bounceEl: HTMLElement;
  treasure: Treasure;
  lastHtml: string;
}

export default function GameMap3D({
  userCoords,
  treasures,
  unlockedIds,
  isVirtualMode,
  isClearVision = false,
  mapTheme,
  is3DView,
  recenterSignal,
  zoomCommand,
  overviewSignal = 0,
  focusTarget,
  selectedTreasureId,
  highlightedTreasureIds = [],
  onMapClickMove,
  onSelectTreasure,
  onUserPan,
  onBanditZoneHoverChange,
}: GameMap3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const playerMarkerRef = useRef<maplibregl.Marker | null>(null);
  const playerMarkerModeRef = useRef<string | null>(null);
  const hoveredBanditIdRef = useRef<string | null>(null);
  const treasureMarkersRef = useRef<Map<string, ManagedTreasureMarker>>(
    new Map()
  );
  const activeThemeRef = useRef<MapTheme>(mapTheme);
  const [currentZoom, setCurrentZoom] = useState<number>(16.4);
  const [mapBearing, setMapBearing] = useState<number>(is3DView ? -16 : 0);
  const lastQuantizedZoomRef = useRef<number>(16.4);

  // Keep latest callbacks/props accessible inside MapLibre event listeners
  const latestPropsRef = useRef({
    userCoords,
    treasures,
    unlockedIds,
    isVirtualMode,
    isClearVision,
    mapTheme,
    is3DView,
    selectedTreasureId,
    onMapClickMove,
    onSelectTreasure,
    onUserPan,
    onBanditZoneHoverChange,
  });

  latestPropsRef.current = {
    userCoords,
    treasures,
    unlockedIds,
    isVirtualMode,
    isClearVision,
    mapTheme,
    is3DView,
    selectedTreasureId,
    onMapClickMove,
    onSelectTreasure,
    onUserPan,
    onBanditZoneHoverChange,
  };

  // Initialize MapLibre GL 3D WebGL Map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Point MapLibre GL Web Worker explicitly to our static public worker script (avoids Next.js webpack MIME errors)
    maplibregl.setWorkerUrl("/maplibre-gl-worker.js");

    const initialStyle = getMapStyleForTheme(mapTheme);

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: initialStyle,
      center: [userCoords.lng, userCoords.lat],
      zoom: 16.4,
      pitch: is3DView ? 54 : 0,
      bearing: is3DView ? -16 : 0,
      minZoom: 2,
      maxZoom: 19,
      maxPitch: 68,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-right"
    );

    const setupStyleLayers = () => {
      const p = latestPropsRef.current;
      enhanceVectorStyleForGame(map, p.mapTheme);
      ensureGameOverlayLayers(
        map,
        p.userCoords,
        p.treasures,
        p.unlockedIds,
        p.isVirtualMode,
        p.isClearVision,
        p.mapTheme
      );
    };

    map.on("style.load", setupStyleLayers);

    map.on("rotate", () => {
      setMapBearing(Math.round(map.getBearing()));
    });

    map.on("dragstart", () => {
      latestPropsRef.current.onUserPan();
    });

    // Keep points crisp and visible when the user zooms out to panoramic/regional views,
    // and gently flatten extreme 3D pitch at low zooms so distant points are never clipped by the horizon
    const handleZoomSync = () => {
      const z = map.getZoom();
      const quantized = Math.round(z * 4) / 4;
      if (quantized !== lastQuantizedZoomRef.current) {
        lastQuantizedZoomRef.current = quantized;
        setCurrentZoom(quantized);
      }
      if (z < 11.5 && map.getPitch() > 8) {
        const maxAllowedPitch = Math.max(0, ((z - 8.5) / 3) * 42);
        if (map.getPitch() > maxAllowedPitch) {
          map.setPitch(maxAllowedPitch);
        }
      }
    };
    map.on("zoom", handleZoomSync);
    map.on("zoomend", handleZoomSync);

    map.on("click", (e) => {
      const p = latestPropsRef.current;

      // Check if user clicked a glowing neon historic street polyline first
      if (map.getLayer("cronica-streets-halo")) {
        const hit = map.queryRenderedFeatures(e.point, {
          layers: ["cronica-streets-halo", "cronica-streets-core"],
        });
        const hitId = hit[0]?.properties?.id as string | undefined;
        if (hitId) {
          const found = p.treasures.find((t) => t.id === hitId);
          if (found) {
            p.onSelectTreasure(found);
            return;
          }
        }
      }

      if (p.isVirtualMode) {
        p.onMapClickMove({
          lat: Number(e.lngLat.lat.toFixed(6)),
          lng: Number(e.lngLat.lng.toFixed(6)),
        });
      }
    });

    // Pointer feedback when hovering neon streets
    map.on("mouseenter", "cronica-streets-halo", () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", "cronica-streets-halo", () => {
      map.getCanvas().style.cursor = latestPropsRef.current.isVirtualMode
        ? "crosshair"
        : "";
    });

    // Cursor proximity detection for Monstruos ("persecucion"), Bandidos Históricos ("peligro"),
    // Patrimonial Histórico Embrujado ("terror"), and Dinosaurios de Santiago ("salvaje")
    const isAtmosphereCategory = (cat: Treasure["categoria"]) =>
      cat === "Monstruos" ||
      cat === "Bandidos Históricos" ||
      cat === "Patrimonial Histórico Embrujado" ||
      cat === "Dinosaurios de Santiago";

    const updateBanditHover = (found: Treasure | null) => {
      const nextId = found?.id ?? null;
      if (hoveredBanditIdRef.current !== nextId) {
        hoveredBanditIdRef.current = nextId;
        latestPropsRef.current.onBanditZoneHoverChange?.(found);
      }
    };

    map.on("mousemove", (e) => {
      const p = latestPropsRef.current;
      const cursorCoords: Coordinates = {
        lat: e.lngLat.lat,
        lng: e.lngLat.lng,
      };
      let closestZonePoint: Treasure | null = null;
      let closestScore = Infinity;

      for (const t of p.treasures) {
        if (!isAtmosphereCategory(t.categoria)) continue;
        const radius =
          t.categoria === "Monstruos"
            ? MONSTER_CHASE_RADIUS_METERS
            : t.categoria === "Dinosaurios de Santiago"
              ? DINO_WILD_RADIUS_METERS
              : t.categoria === "Patrimonial Histórico Embrujado"
                ? HAUNTED_HORROR_RADIUS_METERS
                : BANDIT_STAIN_RADIUS_METERS;
        const geoDist = calculateDistanceMeters(cursorCoords, {
          lat: t.lat,
          lng: t.lng,
        });
        const projected = map.project([t.lng, t.lat]);
        const pxDist = Math.hypot(
          projected.x - e.point.x,
          projected.y - e.point.y
        );

        if (geoDist <= radius || pxDist <= 76) {
          const score = Math.min(geoDist, pxDist * 2);
          if (score < closestScore) {
            closestScore = score;
            closestZonePoint = t;
          }
        }
      }

      updateBanditHover(closestZonePoint);
    });

    const handleCanvasMouseLeave = () => {
      updateBanditHover(null);
    };
    map.getCanvas().addEventListener("mouseleave", handleCanvasMouseLeave);

    mapRef.current = map;

    return () => {
      map.getCanvas().removeEventListener("mouseleave", handleCanvasMouseLeave);
      hoveredBanditIdRef.current = null;
      treasureMarkersRef.current.forEach((entry) => entry.marker.remove());
      treasureMarkersRef.current.clear();
      playerMarkerRef.current?.remove();
      playerMarkerRef.current = null;
      playerMarkerModeRef.current = null;
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch between Nocturno Dorado, Pergamino Antiguo, and Vista Satelital
  useEffect(() => {
    const map = mapRef.current;
    if (!map || activeThemeRef.current === mapTheme) return;
    activeThemeRef.current = mapTheme;

    const nextStyle = getMapStyleForTheme(mapTheme);
    map.setStyle(nextStyle);
  }, [mapTheme]);

  // Smoothly animate between 3D tilted Pokémon GO camera and flat 2D top-down view
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.easeTo({
      pitch: is3DView ? 54 : 0,
      bearing: is3DView ? -16 : 0,
      duration: 650,
    });
  }, [is3DView]);

  // Update WebGL ground overlays (40m radar + neon historic streets with distance fade)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    ensureGameOverlayLayers(
      map,
      userCoords,
      treasures,
      unlockedIds,
      isVirtualMode,
      isClearVision,
      mapTheme
    );
  }, [userCoords, treasures, unlockedIds, isVirtualMode, isClearVision, mapTheme]);

  // Update Explorer Compass Avatar Marker in-place to avoid flicker
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const modeKey = `${isVirtualMode}-${mapTheme}`;
    if (!playerMarkerRef.current || playerMarkerModeRef.current !== modeKey) {
      playerMarkerRef.current?.remove();
      const el = buildPlayerElement(isVirtualMode, mapTheme);
      const marker = new maplibregl.Marker({
        element: el,
        anchor: "center",
      })
        .setLngLat([userCoords.lng, userCoords.lat])
        .addTo(map);
      marker.getElement().style.zIndex = "30";
      playerMarkerRef.current = marker;
      playerMarkerModeRef.current = modeKey;
    } else {
      playerMarkerRef.current.setLngLat([userCoords.lng, userCoords.lat]);
    }
  }, [userCoords.lat, userCoords.lng, isVirtualMode, mapTheme]);

  // Update Animated Floating Treasure Markers in-place so distance blur/fade transitions smoothly
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const unlockedSet = new Set(unlockedIds);
    const highlightSet = new Set(highlightedTreasureIds);
    const activeIds = new Set(treasures.map((t) => t.id));

    // Remove markers no longer in the treasures array
    for (const [id, entry] of treasureMarkersRef.current.entries()) {
      if (!activeIds.has(id)) {
        entry.marker.remove();
        treasureMarkersRef.current.delete(id);
      }
    }

    for (const treasure of treasures) {
      const distance = calculateDistanceMeters(userCoords, {
        lat: treasure.lat,
        lng: treasure.lng,
      });
      const isUnlocked = unlockedSet.has(treasure.id);
      const isSelected = selectedTreasureId === treasure.id;
      const isMissionHighlighted = highlightSet.has(treasure.id);
      const estilo = calcularEstiloPorDistancia(
        distance,
        isUnlocked,
        isClearVision
      );

      let entry = treasureMarkersRef.current.get(treasure.id);
      if (!entry) {
        const root = document.createElement("div");
        root.className = "cursor-pointer select-none";
        root.setAttribute("data-treasure-marker", treasure.id);

        const fxWrapper = document.createElement("div");
        fxWrapper.className = "distance-fx-wrapper";
        fxWrapper.style.transition = "all 0.35s ease-out";
        fxWrapper.style.transformOrigin = "center center";
        fxWrapper.style.willChange = "opacity, filter, transform";

        const bounceEl = document.createElement("div");
        bounceEl.style.position = "relative";
        bounceEl.style.display = "flex";
        bounceEl.style.alignItems = "center";
        bounceEl.style.justifyContent = "center";

        fxWrapper.appendChild(bounceEl);
        root.appendChild(fxWrapper);

        const marker = new maplibregl.Marker({
          element: root,
          anchor: "center",
        })
          .setLngLat([treasure.lng, treasure.lat])
          .addTo(map);

        entry = {
          marker,
          root,
          fxWrapper,
          bounceEl,
          treasure,
          lastHtml: "",
        };

        const managed = entry;
        root.addEventListener("click", (ev) => {
          ev.stopPropagation();
          latestPropsRef.current.onSelectTreasure(managed.treasure);
        });
        root.addEventListener("mouseenter", () => {
          if (
            managed.treasure.categoria === "Monstruos" ||
            managed.treasure.categoria === "Bandidos Históricos" ||
            managed.treasure.categoria === "Patrimonial Histórico Embrujado" ||
            managed.treasure.categoria === "Dinosaurios de Santiago"
          ) {
            if (hoveredBanditIdRef.current !== managed.treasure.id) {
              hoveredBanditIdRef.current = managed.treasure.id;
              latestPropsRef.current.onBanditZoneHoverChange?.(managed.treasure);
            }
          }
        });
        root.addEventListener("mouseleave", () => {
          if (hoveredBanditIdRef.current === managed.treasure.id) {
            hoveredBanditIdRef.current = null;
            latestPropsRef.current.onBanditZoneHoverChange?.(null);
          }
        });

        treasureMarkersRef.current.set(treasure.id, entry);
      } else {
        entry.treasure = treasure;
        entry.marker.setLngLat([treasure.lng, treasure.lat]);
      }

      if (isMissionHighlighted) {
        entry.root.setAttribute("data-mission-highlight", "true");
      } else {
        entry.root.removeAttribute("data-mission-highlight");
      }

      // Apply dynamic distance-based opacity & blur, lifting opacity when zoomed out
      // while smoothly shrinking markers as the map zooms further out so clusters stay clean
      const zoomOutFactor = Math.max(
        0,
        Math.min(1, (14.2 - currentZoom) / 3.2)
      );
      const zoomScale = Math.max(
        0.28,
        Math.min(1, 0.32 + ((currentZoom - 4) / (15 - 4)) * (1 - 0.32))
      );
      const effectiveOpacity = Number(
        Math.min(
          1,
          estilo.opacity + (1 - estilo.opacity) * zoomOutFactor * 0.96
        ).toFixed(3)
      );
      const effectiveBlurPx = Number(
        (estilo.blurPx * (1 - zoomOutFactor * 0.92)).toFixed(2)
      );
      const rawScale = estilo.scale * zoomScale;
      const effectiveScale = Number(
        (isSelected ? Math.max(rawScale, 0.72) : rawScale).toFixed(3)
      );
      const effectiveFilter = estilo.brilloActivo
        ? mapTheme === "parchment"
          ? `blur(${effectiveBlurPx}px) drop-shadow(0 0 10px rgba(139, 30, 30, 0.55))`
          : `blur(${effectiveBlurPx}px) drop-shadow(0 0 14px rgba(52, 211, 153, 0.92))`
        : `blur(${effectiveBlurPx}px)`;
      const effectiveTransform = `scale(${effectiveScale})`;

      entry.fxWrapper.style.opacity = String(effectiveOpacity);
      entry.fxWrapper.style.filter = effectiveFilter;
      entry.fxWrapper.style.transform = effectiveTransform;
      entry.fxWrapper.setAttribute("data-distance-tier", estilo.tier);
      entry.fxWrapper.setAttribute("data-distance-m", String(Math.round(distance)));
      entry.fxWrapper.setAttribute("data-opacity", String(effectiveOpacity));
      entry.fxWrapper.setAttribute("data-blur-px", String(effectiveBlurPx));
      entry.fxWrapper.setAttribute("data-scale", String(effectiveScale));

      const nextHtml = buildTreasureInnerHtml(
        treasure,
        distance,
        isUnlocked,
        isSelected,
        isMissionHighlighted,
        mapTheme
      );
      if (entry.lastHtml !== nextHtml) {
        entry.bounceEl.innerHTML = nextHtml;
        entry.lastHtml = nextHtml;
      }

      entry.root.style.zIndex = isMissionHighlighted
        ? "28"
        : distance <= UNLOCK_RADIUS_METERS && !isUnlocked
          ? "25"
          : treasure.esHitoReal
            ? "20"
            : "15";
    }
  }, [
    treasures,
    unlockedIds,
    userCoords,
    selectedTreasureId,
    highlightedTreasureIds,
    isClearVision,
    currentZoom,
    mapTheme,
  ]);

  // Handle manual + / - zoom button commands smoothly (down to minZoom 2)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !zoomCommand) return;

    const targetZoom = Math.max(2, Math.min(19, map.getZoom() + zoomCommand.delta));
    map.easeTo({
      zoom: targetZoom,
      pitch: targetZoom < 11.5 ? 0 : map.getPitch(),
      duration: 320,
      essential: true,
    });
  }, [zoomCommand]);

  // Handle "Ver Santiago completo" panoramic city overview
  useEffect(() => {
    const map = mapRef.current;
    if (!map || overviewSignal <= 0) return;

    map.flyTo({
      center: [-70.6506, -33.4569],
      zoom: 10.2,
      pitch: 0,
      bearing: 0,
      duration: 950,
      essential: true,
    });
  }, [overviewSignal]);

  // Handle "Centrar en mí" smooth flyTo
  useEffect(() => {
    const map = mapRef.current;
    if (!map || recenterSignal <= 0) return;

    map.flyTo({
      center: [userCoords.lng, userCoords.lat],
      zoom: Math.max(map.getZoom(), 16.4),
      pitch: is3DView ? 54 : 0,
      bearing: is3DView ? -16 : 0,
      duration: 800,
      essential: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recenterSignal]);

  // Handle "Buscar en Mapa" flyTo from Mi Grimorio
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusTarget) return;

    map.flyTo({
      center: [focusTarget.coords.lng, focusTarget.coords.lat],
      zoom: 16.6,
      pitch: is3DView ? 54 : 0,
      bearing: is3DView ? -16 : 0,
      duration: 950,
      essential: true,
    });
  }, [focusTarget, is3DView]);

  const themeClass =
    mapTheme === "parchment"
      ? "map3d-parchment"
      : mapTheme === "satellite"
        ? "map3d-satellite"
        : "map3d-dark";

  return (
    <div
      data-map-theme={mapTheme}
      data-map-3d={is3DView ? "true" : "false"}
      className={`relative h-full w-full overflow-hidden ${themeClass} ${
        isVirtualMode ? "virtual-mode-3d" : ""
      }`}
    >
      <div ref={containerRef} className="h-full w-full" />

      {/* Red Dead Redemption 2 (1899) Cartographic Paper Texture, Vignette, Double Frame & Compass Rose */}
      {mapTheme === "parchment" && (
        <Rdr2ParchmentOverlay mapBearing={mapBearing} />
      )}

      {/* Atmospheric Twilight Sky / Horizon Depth Gradient when in 3D Perspective (hidden on wide zoom-out or parchment mode) */}
      {is3DView && currentZoom >= 12.2 && mapTheme !== "parchment" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 z-[5] h-40 transition-opacity duration-500 ${
            mapTheme === "dark"
              ? "bg-gradient-to-b from-[#060b16] via-[#0a1529]/75 to-transparent"
              : "bg-gradient-to-b from-[#070d18]/75 via-[#070d18]/25 to-transparent"
          }`}
        />
      )}
    </div>
  );
}
