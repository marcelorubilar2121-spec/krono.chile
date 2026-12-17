"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import L from "leaflet";
import {
  Circle,
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import type { Coordinates, MapTheme, Treasure } from "@/types/game";
import {
  BANDIT_STAIN_RADIUS_METERS,
  calcularDistanciaMinimaACalle,
  calcularEstiloPorDistancia,
  calculateDistanceMeters,
  DINO_WILD_RADIUS_METERS,
  HAUNTED_HORROR_RADIUS_METERS,
  MONSTER_CHASE_RADIUS_METERS,
  UNFOUND_TREASURE_STAIN_RADIUS_METERS,
  UNLOCK_RADIUS_METERS,
} from "@/lib/geo";
import { getCategoryVisual } from "@/lib/categoryVisuals";
import { Rdr2ParchmentOverlay } from "@/components/Rdr2ParchmentOverlay";
import { buildBlurredFaunaMarkerHtml } from "@/utils/faunaSilhouettes";

export interface LeafletMapProps {
  userCoords: Coordinates;
  treasures: Treasure[];
  unlockedIds: string[];
  isVirtualMode: boolean;
  isClearVision?: boolean;
  mapTheme: MapTheme;
  recenterSignal: number;
  focusTarget: { coords: Coordinates; seq: number } | null;
  selectedTreasureId: string | null;
  onMapClickMove: (coords: Coordinates) => void;
  onSelectTreasure: (treasure: Treasure) => void;
  onUserPan: () => void;
  onBanditZoneHoverChange?: (bandit: Treasure | null) => void;
}

const TILE_CONFIGS: Record<
  MapTheme,
  { url: string; overlayUrl?: string; attribution: string; maxNativeZoom: number }
> = {
  dark: {
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · Nocturno Dorado',
    maxNativeZoom: 19,
  },
  parchment: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    attribution:
      'Tiles &copy; <a href="https://www.esri.com">Esri</a> · World Topographic Map · Cartografía 1899',
    maxNativeZoom: 18,
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    overlayUrl:
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    attribution:
      'Tiles &copy; <a href="https://www.esri.com">Esri</a> · World Imagery',
    maxNativeZoom: 18,
  },
};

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
        glow: "rgba(245, 158, 11, 0.65)",
      };
    case "Raro":
      return {
        ring: "#38bdf8",
        badgeBg: "linear-gradient(135deg, #38bdf8, #1d4ed8)",
        glow: "rgba(56, 189, 248, 0.5)",
      };
    default:
      return {
        ring: "#eab308",
        badgeBg: "linear-gradient(135deg, #a8a29e, #57534e)",
        glow: "rgba(234, 179, 8, 0.4)",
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
    case "Competencias Históricas":
      return `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/>`;
    case "Bandidos Históricos":
      return `<circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2"/><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/>`;
    case "Monstruos":
      return `<circle cx="9" cy="11" r="1.1"/><circle cx="15" cy="11" r="1.1"/><path d="M8 19v3h8v-3"/><path d="M12 14.5v2"/><path d="M16.5 19A2.5 2.5 0 0 0 18 14.4a7.5 7.5 0 1 0-12 0A2.5 2.5 0 0 0 7.5 19"/>`;
    case "Brujildos de Antaño":
      return `<path d="M10 2v7.5L4.7 19a2 2 0 0 0 1.7 3h11.2a2 2 0 0 0 1.7-3L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>`;
    case "Dinosaurios de Santiago":
      return `<path d="M12 20V8M12 8 7 4M12 8l5-4M12 13l-6-2M12 13l6-2M9 20h6"/>`;
    case "Batallas Históricas":
      return `<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 17.5 21 6V3h-3L6.5 14.5"/><path d="M11 19l-6-6"/><path d="M8 16l-4 4"/><path d="M5 21l-2-2"/>`;
    case "Saberes, Ciencia y Arte":
      return `<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>`;
    case "Patrimonial Histórico Embrujado":
      return `<path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M9 21v-5a3 3 0 0 1 6 0v5M10 11h.01M14 11h.01"/>`;
    case "Túnel Patrimonial":
      return `<path d="M4 21V12a8 8 0 0 1 16 0v9M8 21v-6a4 4 0 0 1 8 0v6M12 10.5v2M2 21h20"/>`;
    default:
      // Calle Histórica (road / lantern path)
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
    case "Competencias Históricas":
      return "#fda4af";
    case "Bandidos Históricos":
      return "#fca5a5";
    default:
      return "#fbbf24";
  }
}

function createPlayerIcon(isVirtualMode: boolean, mapTheme: MapTheme): L.DivIcon {
  if (mapTheme === "parchment") {
    const accent = isVirtualMode ? "#8B1E1E" : "#7C1D1D";
    return L.divIcon({
      className: "custom-leaflet-icon",
      iconSize: [120, 120],
      iconAnchor: [60, 60],
      html: `
        <div data-testid="explorer-avatar" data-rdr2-avatar="true" style="position:relative;width:120px;height:120px;display:flex;align-items:center;justify-content:center;pointer-events:none;">
          <div class="animate-sonar-wave-1" style="position:absolute;width:46px;height:46px;border-radius:9999px;border:1.8px dashed rgba(139,30,30,0.68);background:radial-gradient(circle, rgba(139,30,30,0.12), transparent 72%);"></div>
          <div class="animate-sonar-wave-2" style="position:absolute;width:46px;height:46px;border-radius:9999px;border:1.5px dashed rgba(44,30,22,0.58);"></div>
          <div style="position:absolute;width:76px;height:76px;border-radius:9999px;border:1.5px dashed rgba(44,30,22,0.55);box-shadow:0 0 0 1px rgba(244,232,209,0.45);"></div>
          <div style="position:relative;width:42px;height:42px;border-radius:9999px;background:radial-gradient(circle at 35% 30%, #FAF2E1, #EBD9B9 82%);border:2.5px solid #2C1E16;box-shadow:0 0 0 2px rgba(244,232,209,0.75), 0 4px 12px rgba(31,20,14,0.52);display:flex;align-items:center;justify-content:center;">
            <div style="position:absolute;inset:3px;border-radius:9999px;border:1px dashed ${accent};opacity:0.85;"></div>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <polygon points="12,2.2 16.4,13.5 12,10.8 7.6,13.5" fill="${accent}" stroke="#2C1E16" stroke-width="1.2" stroke-linejoin="round" />
              <polygon points="12,21.5 14.8,14.2 12,15.6 9.2,14.2" fill="#1F140E" stroke="#2C1E16" stroke-width="0.9" stroke-linejoin="round" />
              <circle cx="12" cy="12" r="2.2" fill="#F4E8D1" stroke="#2C1E16" stroke-width="1.2" />
            </svg>
          </div>
        </div>
      `,
    });
  }

  const primary = isVirtualMode ? "#fbbf24" : "#34d399";
  const secondary = isVirtualMode ? "#f59e0b" : "#fbbf24";
  const waveGold = "rgba(251, 191, 36, 0.58)";
  const waveEmerald = "rgba(16, 185, 129, 0.58)";

  return L.divIcon({
    className: "custom-leaflet-icon",
    iconSize: [116, 116],
    iconAnchor: [58, 58],
    html: `
      <div data-testid="explorer-avatar" style="position:relative;width:116px;height:116px;display:flex;align-items:center;justify-content:center;pointer-events:none;">
        <!-- 3 staggered expanding golden/emerald sonar waves -->
        <div class="animate-sonar-wave-1" style="position:absolute;width:44px;height:44px;border-radius:9999px;border:2px solid ${waveGold};background:radial-gradient(circle, rgba(251,191,36,0.22), transparent 70%);"></div>
        <div class="animate-sonar-wave-2" style="position:absolute;width:44px;height:44px;border-radius:9999px;border:2px solid ${waveEmerald};background:radial-gradient(circle, rgba(16,185,129,0.22), transparent 70%);"></div>
        <div class="animate-sonar-wave-3" style="position:absolute;width:44px;height:44px;border-radius:9999px;border:1.5px solid ${waveGold};"></div>

        <!-- Subtle rotating sonar radar sweep -->
        <div class="animate-radar-sweep" style="position:absolute;width:72px;height:72px;border-radius:9999px;background:conic-gradient(from 0deg, rgba(16,185,129,0.34) 0deg, rgba(251,191,36,0.12) 55deg, transparent 90deg);opacity:0.85;"></div>

        <!-- Explorer Compass Emblem -->
        <div style="position:relative;width:40px;height:40px;border-radius:9999px;background:radial-gradient(circle at 32% 28%, #1e293b, #090d16 78%);border:2.5px solid ${primary};box-shadow:0 0 22px ${waveEmerald}, 0 0 12px ${waveGold}, 0 6px 14px rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;">
          <div style="position:absolute;inset:3px;border-radius:9999px;border:1px dashed ${secondary};opacity:0.65;"></div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${primary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2 12 2" fill="rgba(251,191,36,0.25)" stroke="${secondary}"/>
            <polygon points="12 4 14 12 12 10 10 12 12 4" fill="${primary}" stroke="none"/>
            <circle cx="12" cy="12" r="2.2" fill="#fef3c7" stroke="#090d16" stroke-width="1"/>
          </svg>
        </div>
      </div>
    `,
  });
}

function createTreasureIcon(
  treasure: Treasure,
  distanceMeters: number,
  isUnlocked: boolean,
  isSelected: boolean,
  isClearVision: boolean,
  currentZoom = 16,
  mapTheme: MapTheme = "dark"
): L.DivIcon {
  const inRange = distanceMeters <= UNLOCK_RADIUS_METERS;
  const estilo = calcularEstiloPorDistancia(
    distanceMeters,
    isUnlocked,
    isClearVision
  );
  const zoomOutFactor = Math.max(0, Math.min(1, (14.2 - currentZoom) / 3.2));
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
  const visual = getCategoryVisual(treasure.categoria);
  const dynamicWrapStyle = `opacity:${effectiveOpacity};filter:blur(${effectiveBlurPx}px);transform:scale(${effectiveScale});transform-origin:center center;transition:all 0.35s ease-out;`;

  if (treasure.categoria === "Golpes y Quiebres") {
    const pinSize = isSelected ? 40 : inRange ? 38 : isUnlocked ? 36 : 34;
    const iconSize = isSelected ? 19 : inRange ? 18 : 16;
    return L.divIcon({
      className: "custom-leaflet-icon",
      iconSize: [50, 50],
      iconAnchor: [25, 25],
      html: `
        <div class="distance-fx-wrapper" style="${dynamicWrapStyle}">
          <div data-category-dot="Golpes y Quiebres" data-dot-color="#1D4ED8" data-golpes-marker="${treasure.id}" style="position:relative;width:50px;height:50px;display:flex;align-items:center;justify-content:center;pointer-events:auto;">
            <span data-testid="golpes-pin-${treasure.id}" style="position:relative;width:${pinSize}px;height:${pinSize}px;border-radius:9999px;background:#1D4ED8;border:3px solid #DC2626;box-shadow:0 0 14px rgba(220,38,38,0.58), 0 3px 9px rgba(0,0,0,0.72);display:flex;align-items:center;justify-content:center;">
              <svg width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 21h16M6 21V10M10 21V10M14 21V10M18 21V10M3 10l9-6 9 6H3Z"/>
              </svg>
            </span>
          </div>
        </div>
      `,
    });
  }

  if (
    treasure.categoria === "Fauna Silvestre de Santiago" &&
    treasure.faunaSilueta
  ) {
    const auraPx = isSelected ? 108 : inRange ? 100 : 90;
    return L.divIcon({
      className: "custom-leaflet-icon",
      iconSize: [auraPx, auraPx],
      iconAnchor: [auraPx / 2, auraPx / 2],
      html: `
        <div class="distance-fx-wrapper" style="${dynamicWrapStyle}">
          ${buildBlurredFaunaMarkerHtml(
            treasure.id,
            treasure.faunaSilueta,
            isUnlocked,
            isSelected,
            inRange,
            mapTheme
          )}
        </div>
      `,
    });
  }

  if (treasure.categoria === "Lugar de Avistamiento Ufológico") {
    const auraPx = isSelected ? 116 : inRange ? 108 : 98;
    const saucerW = isSelected ? 84 : inRange ? 78 : 72;
    const saucerH = Math.round(saucerW * 0.72);
    return L.divIcon({
      className: "custom-leaflet-icon",
      iconSize: [auraPx, auraPx],
      iconAnchor: [auraPx / 2, auraPx / 2],
      html: `
        <div class="distance-fx-wrapper" style="${dynamicWrapStyle}">
          <div data-category-dot="${treasure.categoria}" data-dot-color="#22d3ee" style="position:relative;width:${auraPx}px;height:${auraPx}px;display:flex;align-items:center;justify-content:center;pointer-events:auto;">
            <div style="position:absolute;inset:0;border-radius:9999px;background:radial-gradient(circle, rgba(34,211,238,0.34) 0%, rgba(16,185,129,0.12) 48%, rgba(34,211,238,0) 76%);filter:blur(7px);pointer-events:none;"></div>
            <svg width="${saucerW}" height="${saucerH}" viewBox="0 0 96 68" fill="none" style="position:relative;z-index:2;opacity:0.95;filter:blur(0.75px) drop-shadow(0 0 10px rgba(34,211,238,0.95));">
              <polygon points="35,36 61,36 74,66 22,66" fill="rgba(103,232,249,0.32)" />
              <path d="M31 28 C33 12, 63 12, 65 28 Z" fill="rgba(224,242,254,0.92)" stroke="#ffffff" stroke-width="2" />
              <ellipse cx="48" cy="31" rx="40" ry="12" fill="#082f49" stroke="#a5f3fc" stroke-width="2.4" />
              <ellipse cx="48" cy="29.5" rx="31" ry="6.8" fill="#22d3ee" opacity="0.88" />
              <circle cx="20" cy="31" r="3" fill="#ffffff" />
              <circle cx="34" cy="35.2" r="3.2" fill="#5eead4" />
              <circle cx="48" cy="36.6" r="3.4" fill="#ffffff" />
              <circle cx="62" cy="35.2" r="3.2" fill="#5eead4" />
              <circle cx="76" cy="31" r="3" fill="#ffffff" />
            </svg>
          </div>
        </div>
      `,
    });
  }

  if (treasure.categoria === "Tesoros No Encontrados") {
    const stainPx = isSelected ? 128 : inRange ? 118 : 108;
    const dollarFontSize = isSelected ? 34 : inRange ? 31 : 28;
    return L.divIcon({
      className: "custom-leaflet-icon",
      iconSize: [stainPx, stainPx],
      iconAnchor: [stainPx / 2, stainPx / 2],
      html: `
        <div class="distance-fx-wrapper" style="${dynamicWrapStyle}">
          <div data-category-dot="${treasure.categoria}" data-dot-color="#ffffff" style="position:relative;width:${stainPx}px;height:${stainPx}px;display:flex;align-items:center;justify-content:center;pointer-events:auto;">
            <div style="position:absolute;inset:0;border-radius:9999px;background:radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 45%, rgba(255,255,255,0) 75%);filter:blur(10px);pointer-events:none;"></div>
            <span style="position:relative;z-index:2;color:#000000;opacity:0.52;filter:blur(1.2px);font-family:Georgia, 'Times New Roman', serif;font-size:${dollarFontSize}px;font-weight:900;line-height:1;text-shadow:0 0 12px rgba(255,255,255,0.45), 0 0 22px rgba(255,255,255,0.3);">$</span>
          </div>
        </div>
      `,
    });
  }

  if (mapTheme === "parchment") {
    const isCrimsonInkCategory =
      treasure.categoria === "Bandidos Históricos" ||
      treasure.categoria === "Monstruos" ||
      treasure.categoria === "Batallas Históricas" ||
      treasure.categoria === "Patrimonial Histórico Embrujado";
    const stampSize = isSelected ? 36 : inRange ? 34 : isUnlocked ? 30 : 28;
    const glyphSize = isSelected ? 17 : inRange ? 16 : 14;
    const inkColor =
      isSelected || isCrimsonInkCategory || !isUnlocked ? "#8B1E1E" : "#2C1E16";
    const borderColor = isSelected || isCrimsonInkCategory ? "#8B1E1E" : "#2C1E16";
    const glyphPath = getCategoryGlyph(treasure.categoria);

    return L.divIcon({
      className: "custom-leaflet-icon",
      iconSize: [46, 46],
      iconAnchor: [23, 23],
      html: `
        <div class="distance-fx-wrapper" style="${dynamicWrapStyle}">
          <div data-category-dot="${treasure.categoria}" data-dot-color="${borderColor}" data-rdr2-stamp="true" style="position:relative;width:46px;height:46px;display:flex;align-items:center;justify-content:center;pointer-events:auto;">
            <span style="position:relative;width:${stampSize}px;height:${stampSize}px;border-radius:9999px;background:radial-gradient(circle at 35% 30%, #FAF3E3, #F4E8D1 68%, #E6D3B3 100%);border:2.4px solid ${borderColor};box-shadow:0 0 0 1.2px rgba(244,232,209,0.7), 0 2px 7px rgba(31,20,14,0.45);display:flex;align-items:center;justify-content:center;">
              <span style="position:absolute;inset:2.5px;border-radius:9999px;border:0.8px dashed rgba(44,30,22,0.55);pointer-events:none;"></span>
              <svg width="${glyphSize}" height="${glyphSize}" viewBox="0 0 24 24" fill="none" stroke="${inkColor}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="position:relative;z-index:1;">
                ${glyphPath}
              </svg>
            </span>
          </div>
        </div>
      `,
    });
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
      : "";

  return L.divIcon({
    className: "custom-leaflet-icon",
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    html: `
      <div class="distance-fx-wrapper" style="${dynamicWrapStyle}">
        <div data-category-dot="${treasure.categoria}" data-dot-color="${visual.dotColor}" style="position:relative;width:44px;height:44px;display:flex;align-items:center;justify-content:center;pointer-events:auto;">
          ${pulseRingHtml}
          <span style="position:relative;width:${dotSize}px;height:${dotSize}px;border-radius:9999px;background:radial-gradient(circle at 30% 28%, #ffffff, ${visual.dotBorder} 28%, ${visual.dotColor} 76%, rgba(9,13,22,0.55) 100%);border:${ringBorder};box-shadow:${shadow};display:block;"></span>
        </div>
      </div>
    `,
  });
}

function MapInteractionController({
  userCoords,
  treasures,
  isVirtualMode,
  recenterSignal,
  focusTarget,
  onMapClickMove,
  onUserPan,
  onBanditZoneHoverChange,
  onZoomChange,
}: {
  userCoords: Coordinates;
  treasures: Treasure[];
  isVirtualMode: boolean;
  recenterSignal: number;
  focusTarget: { coords: Coordinates; seq: number } | null;
  onMapClickMove: (coords: Coordinates) => void;
  onUserPan: () => void;
  onBanditZoneHoverChange?: (bandit: Treasure | null) => void;
  onZoomChange?: (zoom: number) => void;
}) {
  const map = useMap();

  useMapEvents({
    click(event) {
      if (isVirtualMode) {
        onMapClickMove({
          lat: Number(event.latlng.lat.toFixed(6)),
          lng: Number(event.latlng.lng.toFixed(6)),
        });
      }
    },
    mousemove(event) {
      if (!onBanditZoneHoverChange) return;
      const cursorCoords = { lat: event.latlng.lat, lng: event.latlng.lng };
      const near =
        treasures.find((t) => {
          if (t.categoria === "Monstruos") {
            return (
              calculateDistanceMeters(cursorCoords, { lat: t.lat, lng: t.lng }) <=
              MONSTER_CHASE_RADIUS_METERS
            );
          }
          if (t.categoria === "Bandidos Históricos") {
            return (
              calculateDistanceMeters(cursorCoords, { lat: t.lat, lng: t.lng }) <=
              BANDIT_STAIN_RADIUS_METERS
            );
          }
          if (t.categoria === "Patrimonial Histórico Embrujado") {
            return (
              calculateDistanceMeters(cursorCoords, { lat: t.lat, lng: t.lng }) <=
              HAUNTED_HORROR_RADIUS_METERS
            );
          }
          if (t.categoria === "Dinosaurios de Santiago") {
            return (
              calculateDistanceMeters(cursorCoords, { lat: t.lat, lng: t.lng }) <=
              DINO_WILD_RADIUS_METERS
            );
          }
          return false;
        }) ?? null;
      onBanditZoneHoverChange(near);
    },
    mouseout() {
      onBanditZoneHoverChange?.(null);
    },
    dragstart() {
      onUserPan();
    },
    zoomend() {
      onZoomChange?.(map.getZoom());
    },
  });

  useEffect(() => {
    if (recenterSignal > 0) {
      map.flyTo([userCoords.lat, userCoords.lng], Math.max(map.getZoom(), 16), {
        duration: 0.75,
        easeLinearity: 0.25,
      });
    }
    // Only re-fly when user explicitly requests recenter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recenterSignal]);

  useEffect(() => {
    if (focusTarget) {
      map.flyTo([focusTarget.coords.lat, focusTarget.coords.lng], 16, {
        duration: 0.85,
      });
    }
  }, [focusTarget, map]);

  return null;
}

export default function LeafletMap({
  userCoords,
  treasures,
  unlockedIds,
  isVirtualMode,
  isClearVision = false,
  mapTheme,
  recenterSignal,
  focusTarget,
  selectedTreasureId,
  onMapClickMove,
  onSelectTreasure,
  onUserPan,
  onBanditZoneHoverChange,
}: LeafletMapProps) {
  const [currentZoom, setCurrentZoom] = useState<number>(16);
  const playerIcon = useMemo(
    () => createPlayerIcon(isVirtualMode, mapTheme),
    [isVirtualMode, mapTheme]
  );

  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);
  const tileConfig = TILE_CONFIGS[mapTheme];

  const themeClass =
    mapTheme === "parchment"
      ? "map-parchment"
      : mapTheme === "satellite"
        ? "map-satellite"
        : "map-dark";

  return (
    <div
      data-map-theme={mapTheme}
      className={`relative h-full w-full ${themeClass} ${
        isVirtualMode ? "virtual-mode-active" : ""
      }`}
    >
      <MapContainer
        center={[userCoords.lat, userCoords.lng]}
        zoom={16}
        minZoom={2}
        maxZoom={19}
        zoomSnap={0.5}
        zoomControl={false}
        bounceAtZoomLimits={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          key={`base-${mapTheme}`}
          url={tileConfig.url}
          attribution={tileConfig.attribution}
          maxNativeZoom={tileConfig.maxNativeZoom}
          maxZoom={19}
        />

        {tileConfig.overlayUrl && (
          <TileLayer
            key={`overlay-${mapTheme}`}
            url={tileConfig.overlayUrl}
            maxNativeZoom={18}
            maxZoom={19}
            opacity={0.78}
          />
        )}

        <MapInteractionController
          userCoords={userCoords}
          treasures={treasures}
          isVirtualMode={isVirtualMode}
          recenterSignal={recenterSignal}
          focusTarget={focusTarget}
          onMapClickMove={onMapClickMove}
          onUserPan={onUserPan}
          onBanditZoneHoverChange={onBanditZoneHoverChange}
          onZoomChange={setCurrentZoom}
        />

        {/* Diffused cosmic cyan mist for Lugar de Avistamiento Ufológico */}
        {treasures
          .filter((t) => t.categoria === "Lugar de Avistamiento Ufológico")
          .map((ufo) => (
            <Fragment key={`ufo-stain-${ufo.id}`}>
              <Circle
                center={[ufo.lat, ufo.lng]}
                radius={220}
                pathOptions={{
                  stroke: false,
                  fillColor: "#22d3ee",
                  fillOpacity: 0.16,
                }}
              />
              <Circle
                center={[ufo.lat, ufo.lng]}
                radius={120}
                pathOptions={{
                  stroke: false,
                  fillColor: "#67e8f9",
                  fillOpacity: 0.24,
                }}
              />
            </Fragment>
          ))}

        {/* Diffused white stains (~175m) for Tesoros No Encontrados */}
        {treasures
          .filter((t) => t.categoria === "Tesoros No Encontrados")
          .map((burial) => (
            <Fragment key={`unfound-stain-${burial.id}`}>
              <Circle
                center={[burial.lat, burial.lng]}
                radius={UNFOUND_TREASURE_STAIN_RADIUS_METERS}
                pathOptions={{
                  stroke: false,
                  fillColor: "#ffffff",
                  fillOpacity: 0.07,
                }}
              />
              <Circle
                center={[burial.lat, burial.lng]}
                radius={Math.round(UNFOUND_TREASURE_STAIN_RADIUS_METERS * 0.55)}
                pathOptions={{
                  stroke: false,
                  fillColor: "#ffffff",
                  fillOpacity: 0.11,
                }}
              />
            </Fragment>
          ))}

        {/* Diffused green stains for Dinosaurios de Santiago */}
        {treasures
          .filter((t) => t.categoria === "Dinosaurios de Santiago")
          .map((dino) => (
            <Fragment key={`dino-stain-${dino.id}`}>
              <Circle
                center={[dino.lat, dino.lng]}
                radius={BANDIT_STAIN_RADIUS_METERS}
                pathOptions={{
                  stroke: false,
                  fillColor: "#16a34a",
                  fillOpacity: 0.24,
                }}
              />
              <Circle
                center={[dino.lat, dino.lng]}
                radius={Math.round(BANDIT_STAIN_RADIUS_METERS * 0.55)}
                pathOptions={{
                  stroke: false,
                  fillColor: "#15803d",
                  fillOpacity: 0.36,
                }}
              />
            </Fragment>
          ))}

        {/* Diffused red stains for Bandidos Históricos */}
        {treasures
          .filter((t) => t.categoria === "Bandidos Históricos")
          .map((bandit) => (
            <Fragment key={`bandit-stain-${bandit.id}`}>
              <Circle
                center={[bandit.lat, bandit.lng]}
                radius={BANDIT_STAIN_RADIUS_METERS}
                pathOptions={{
                  stroke: false,
                  fillColor: "#dc2626",
                  fillOpacity: 0.22,
                }}
              />
              <Circle
                center={[bandit.lat, bandit.lng]}
                radius={Math.round(BANDIT_STAIN_RADIUS_METERS * 0.55)}
                pathOptions={{
                  stroke: false,
                  fillColor: "#991b1b",
                  fillOpacity: 0.34,
                }}
              />
            </Fragment>
          ))}

        {/* 40-meter discovery radar circle around user (RDR2 ink dashed ring in parchment mode) */}
        <Circle
          center={[userCoords.lat, userCoords.lng]}
          radius={UNLOCK_RADIUS_METERS}
          pathOptions={{
            color:
              mapTheme === "parchment"
                ? "#8B1E1E"
                : isVirtualMode
                  ? "#fbbf24"
                  : "#34d399",
            weight: 2,
            dashArray: mapTheme === "parchment" ? "8 5" : "7 6",
            fillColor:
              mapTheme === "parchment"
                ? "#8B1E1E"
                : isVirtualMode
                  ? "#f59e0b"
                  : "#10b981",
            fillOpacity: mapTheme === "parchment" ? 0.08 : 0.13,
          }}
        />

        {/* Historical streets polylines (RDR2 cartographic rust-red/sepia ink in parchment, neon glow otherwise) */}
        {treasures.map((treasure) => {
          if (!treasure.rutaCalle || treasure.rutaCalle.length < 2) return null;
          const isUnlocked = unlockedSet.has(treasure.id);
          const minStreetDist = calcularDistanciaMinimaACalle(
            userCoords,
            treasure.rutaCalle,
            { lat: treasure.lat, lng: treasure.lng }
          );
          const streetStyle = calcularEstiloPorDistancia(
            minStreetDist,
            isUnlocked,
            isClearVision
          );
          const isEmerald = isUnlocked || minStreetDist <= UNLOCK_RADIUS_METERS;
          const isParchment = mapTheme === "parchment";

          return (
            <Fragment key={`street-${treasure.id}`}>
              {/* Outer casing / glow polyline */}
              <Polyline
                positions={treasure.rutaCalle}
                pathOptions={{
                  color: isParchment
                    ? isEmerald
                      ? "#1F140E"
                      : "#8B1E1E"
                    : isEmerald
                      ? "#10b981"
                      : "#f59e0b",
                  weight: isParchment ? 8 : 16,
                  opacity: isParchment
                    ? Math.min(0.45, streetStyle.streetOpacity * 0.5)
                    : streetStyle.streetFillOpacity,
                  fillOpacity: streetStyle.streetFillOpacity,
                  lineCap: isParchment ? "butt" : "round",
                  lineJoin: "round",
                  className: isEmerald
                    ? "street-glow-unlocked"
                    : "street-glow-locked",
                }}
                eventHandlers={{
                  click: (event) => {
                    L.DomEvent.stopPropagation(event);
                    onSelectTreasure(treasure);
                  },
                }}
              />
              {/* Upper core polyline (dashed ink in parchment, bright neon core otherwise) */}
              <Polyline
                positions={treasure.rutaCalle}
                pathOptions={{
                  color: isParchment
                    ? isEmerald
                      ? "#1F140E"
                      : "#8B1E1E"
                    : isEmerald
                      ? "#34d399"
                      : "#fde047",
                  weight: isParchment ? 3 : 4.5,
                  dashArray: isParchment ? "7 5" : undefined,
                  opacity: streetStyle.streetOpacity,
                  fillOpacity: streetStyle.streetFillOpacity,
                  lineCap: isParchment ? "butt" : "round",
                  lineJoin: "round",
                }}
                eventHandlers={{
                  click: (event) => {
                    L.DomEvent.stopPropagation(event);
                    onSelectTreasure(treasure);
                  },
                }}
              />
            </Fragment>
          );
        })}

        {/* Explorer compass avatar with expanding sonar waves */}
        <Marker
          position={[userCoords.lat, userCoords.lng]}
          icon={playerIcon}
          zIndexOffset={1000}
          interactive={false}
        />

        {/* Animated floating category-differentiated treasure markers */}
        {treasures.map((treasure) => {
          const distance = calculateDistanceMeters(userCoords, {
            lat: treasure.lat,
            lng: treasure.lng,
          });
          const isUnlocked = unlockedSet.has(treasure.id);
          const isSelected = selectedTreasureId === treasure.id;
          const icon = createTreasureIcon(
            treasure,
            distance,
            isUnlocked,
            isSelected,
            isClearVision,
            currentZoom,
            mapTheme
          );

          return (
            <Marker
              key={treasure.id}
              position={[treasure.lat, treasure.lng]}
              icon={icon}
              zIndexOffset={
                distance <= UNLOCK_RADIUS_METERS && !isUnlocked ? 900 : 500
              }
              eventHandlers={{
                click: (event) => {
                  L.DomEvent.stopPropagation(event);
                  onSelectTreasure(treasure);
                },
              }}
            />
          );
        })}
      </MapContainer>
      {mapTheme === "parchment" && <Rdr2ParchmentOverlay />}
    </div>
  );
}
