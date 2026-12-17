"use client";

import { useState } from "react";
import {
  Compass,
  Eye,
  EyeOff,
  Flame,
  Footprints,
  Gamepad2,
  Ghost,
  Layers,
  Moon,
  Music,
  RefreshCw,
  Satellite,
  ScrollText,
  Skull,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { ActiveTab, GpsStatus, MapTheme } from "@/types/game";
import type { LevelInfo } from "@/lib/progression";
import type { ModoMusica } from "@/utils/musicaMisterio";

interface TopHudProps {
  activeTab: ActiveTab;
  levelInfo: LevelInfo;
  totalXp: number;
  unlockedCount: number;
  totalCount: number;
  gpsStatus: GpsStatus;
  isVirtualMode: boolean;
  isClearVision: boolean;
  isMusicPlaying: boolean;
  musicMode: ModoMusica;
  dangerBanditName: string | null;
  mapTheme: MapTheme;
  onToggleVirtualMode: () => void;
  onToggleClearVision: () => void;
  onToggleMusic: () => void;
  onSelectMapTheme: (theme: MapTheme) => void;
  onRegenerateTreasures: () => void;
}

const MAP_STYLE_OPTIONS: {
  id: MapTheme;
  label: string;
  subtitle: string;
  Icon: typeof Moon;
}[] = [
  {
    id: "dark",
    label: "Nocturno Dorado",
    subtitle: "Calles históricas en neón dorado",
    Icon: Moon,
  },
  {
    id: "parchment",
    label: "Pergamino Antiguo",
    subtitle: "Papel histórico con filtro sepia",
    Icon: ScrollText,
  },
  {
    id: "satellite",
    label: "Vista Satelital",
    subtitle: "Esri World Imagery real",
    Icon: Satellite,
  },
];

export function TopHud({
  activeTab,
  levelInfo,
  totalXp,
  unlockedCount,
  totalCount,
  gpsStatus,
  isVirtualMode,
  isClearVision,
  isMusicPlaying,
  musicMode,
  dangerBanditName,
  mapTheme,
  onToggleVirtualMode,
  onToggleClearVision,
  onToggleMusic,
  onSelectMapTheme,
  onRegenerateTreasures,
}: TopHudProps) {
  const [layersOpen, setLayersOpen] = useState<boolean>(false);

  const gpsLabel = isVirtualMode
    ? "Modo Virtual: Toca el mapa para moverte"
    : gpsStatus === "active"
      ? "GPS en tiempo real"
      : gpsStatus === "locating"
        ? "Buscando señal GPS…"
        : "Ubicación inicial · Activa Modo Virtual";

  const activeStyle =
    MAP_STYLE_OPTIONS.find((opt) => opt.id === mapTheme) ??
    MAP_STYLE_OPTIONS[0];

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[1000] flex flex-col gap-2.5 p-3 sm:p-4">
      {/* Main Floating Top HUD Bar */}
      <div className="pointer-events-auto mx-auto flex w-full max-w-xl items-center gap-3 rounded-2xl border border-amber-400/25 bg-[#0b101d]/88 px-3.5 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md">
        {/* Level Crest */}
        <div className="relative flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-amber-500/25 via-amber-700/20 to-slate-900 shadow-inner">
          <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300/80 leading-none">
            NV
          </span>
          <span className="font-display text-lg font-extrabold text-amber-300 leading-tight">
            {levelInfo.nivel}
          </span>
        </div>

        {/* Explorer Name + XP Bar */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-display text-xs font-bold tracking-wide text-amber-100 sm:text-sm">
              {levelInfo.titulo}
            </span>
            <span className="shrink-0 text-[11px] font-semibold text-amber-300/90 tabular-nums">
              {totalXp} XP
            </span>
          </div>

          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800/90 ring-1 ring-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 transition-all duration-500 ease-out"
              style={{ width: `${Math.max(4, levelInfo.progresoPorcentaje)}%` }}
            />
          </div>

          <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
            <span className="flex items-center gap-1 truncate">
              <Sparkles className="h-2.5 w-2.5 text-amber-400 shrink-0" />
              {levelInfo.xpEnNivelActual}/{levelInfo.xpParaSiguienteNivel} XP
              sig. nivel
            </span>
          </div>
        </div>

        {/* Treasures Counter */}
        <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-950/40 px-3 py-1.5">
          <div className="flex items-center gap-1 text-emerald-300">
            <Trophy className="h-3.5 w-3.5" />
            <span
              className="font-display text-sm font-bold tabular-nums"
              data-testid="treasure-counter"
            >
              {unlockedCount}/{totalCount}
            </span>
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-emerald-200/70">
            Tesoros
          </span>
        </div>

        {/* Procedural Mystery / Danger / Terror Ambient Music Toggle */}
        <button
          type="button"
          onClick={onToggleMusic}
          data-testid="music-toggle-btn"
          data-music-mode={musicMode}
          aria-pressed={isMusicPlaying}
          aria-label={
            isMusicPlaying
              ? musicMode === "alegre"
                ? "Apagar música muy alegre de Saberes, Ciencia y Arte"
                : musicMode === "deportivo"
                  ? "Apagar música deportiva alegre"
                  : musicMode === "persecucion"
                    ? "Apagar música de persecución"
                    : musicMode === "salvaje"
                      ? "Apagar música salvaje con tambores"
                      : musicMode === "terror"
                        ? "Apagar sonido ambiental de terror"
                        : musicMode === "peligro"
                          ? "Apagar música de peligro y misterio"
                          : "Apagar música ambiental de misterio"
              : "Encender música ambiental de misterio"
          }
          title={
            isMusicPlaying
              ? musicMode === "alegre"
                ? "Saberes, Ciencia y Arte · Música muy alegre activa · Pulsa para silenciar"
                : musicMode === "deportivo"
                  ? "Competencia Histórica · Música deportiva alegre activa · Pulsa para silenciar"
                  : musicMode === "persecucion"
                    ? "Zona de Monstruos · Música de persecución activa · Pulsa para silenciar"
                    : musicMode === "salvaje"
                      ? "Zona Jurásica · Tambores salvajes activos · Pulsa para silenciar"
                      : musicMode === "terror"
                        ? "Zona Embrujada · Sonido de terror activo · Pulsa para silenciar"
                        : musicMode === "peligro"
                          ? "Zona de Peligro · Música de peligro y misterio activa · Pulsa para silenciar"
                          : "Atmósfera sonora activa · Pulsa para silenciar"
              : "Encender atmósfera sonora de suspenso y misterio"
          }
          className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all active:scale-95 cursor-pointer ${
            musicMode === "alegre"
              ? "border-amber-300 bg-gradient-to-br from-[#1D4ED8] via-[#0D9488] to-[#f59e0b] text-amber-50 shadow-[0_0_28px_rgba(251,191,36,0.85)]"
              : musicMode === "deportivo"
                ? "border-amber-300 bg-gradient-to-br from-[#4c0519] via-[#be123c] to-[#f59e0b] text-amber-50 shadow-[0_0_26px_rgba(245,158,11,0.8)]"
                : musicMode === "persecucion"
                  ? "border-[#DC143C] bg-gradient-to-br from-[#090406] via-[#5c0000] to-[#8B0000] text-red-100 shadow-[0_0_26px_rgba(220,20,60,0.85)]"
                  : musicMode === "salvaje"
                    ? "border-emerald-400/90 bg-emerald-950/90 text-emerald-100 shadow-[0_0_24px_rgba(34,197,94,0.75)]"
                    : musicMode === "terror"
                      ? "border-fuchsia-500/90 bg-purple-950/90 text-fuchsia-100 shadow-[0_0_24px_rgba(192,38,211,0.75)]"
                      : musicMode === "peligro"
                        ? "border-red-500/90 bg-red-600/30 text-red-100 shadow-[0_0_22px_rgba(239,68,68,0.65)]"
                        : isMusicPlaying
                          ? "border-purple-400/75 bg-purple-500/25 text-purple-200 shadow-[0_0_18px_rgba(168,85,247,0.45)]"
                          : "border-slate-700/80 bg-slate-900/80 text-slate-400 hover:border-amber-400/50 hover:text-amber-200"
          }`}
        >
          <Music
            className={`h-4 w-4 ${
              musicMode === "alegre"
                ? "animate-bounce text-amber-200"
                : musicMode === "deportivo"
                  ? "animate-bounce text-amber-200"
                  : musicMode === "persecucion"
                    ? "animate-pulse text-[#ff4d6d]"
                    : musicMode === "salvaje"
                      ? "animate-pulse text-emerald-200"
                      : musicMode === "terror"
                        ? "animate-pulse text-fuchsia-200"
                        : musicMode === "peligro"
                          ? "animate-pulse text-red-200"
                          : isMusicPlaying
                            ? "animate-pulse text-purple-200"
                            : ""
            }`}
          />
          {(isMusicPlaying || musicMode !== "misterio") && (
            <span
              aria-hidden="true"
              className={`absolute right-1.5 top-1.5 h-2 w-2 rounded-full ${
                musicMode === "alegre"
                  ? "animate-ping bg-teal-300 shadow-[0_0_12px_rgba(94,234,212,0.98)]"
                  : musicMode === "deportivo"
                    ? "animate-ping bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.98)]"
                    : musicMode === "persecucion"
                      ? "animate-ping bg-[#DC143C] shadow-[0_0_12px_rgba(220,20,60,0.98)]"
                      : musicMode === "salvaje"
                        ? "animate-ping bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.95)]"
                        : musicMode === "terror"
                          ? "animate-ping bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.95)]"
                          : musicMode === "peligro"
                            ? "animate-ping bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.95)]"
                            : "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]"
              }`}
            />
          )}
        </button>
      </div>

      {/* Secondary Row: Status Pill + Top-Right Layer Selector & Controls (Map tab only) */}
      {activeTab === "mapa" && (
        <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-2">
          {/* GPS / Mode Status Pill */}
          <div
            className={`pointer-events-auto flex min-w-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-lg backdrop-blur-md transition-colors ${
              isVirtualMode
                ? "border-amber-400/60 bg-amber-500/20 text-amber-200"
                : "border-slate-700/70 bg-slate-950/85 text-slate-300"
            }`}
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                isVirtualMode
                  ? "bg-amber-400 animate-pulse"
                  : gpsStatus === "active"
                    ? "bg-emerald-400 animate-pulse"
                    : "bg-sky-400"
              }`}
            />
            <span className="truncate">
              {gpsLabel}
            </span>
          </div>

          {/* Top-Right Controls: Virtual Mode, Fog/Clear Vision, Regenerate, and 3-Layer Map Style Switcher */}
          <div className="pointer-events-auto relative flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleVirtualMode}
              data-testid="virtual-mode-toggle"
              title="Activar/Desactivar Modo Explorador Virtual (haz clic en el mapa para moverte)"
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-semibold shadow-lg backdrop-blur-md transition-all cursor-pointer ${
                isVirtualMode
                  ? "border-amber-400 bg-amber-500 text-slate-950 shadow-amber-500/30"
                  : "border-slate-700/80 bg-slate-950/85 text-slate-200 hover:border-amber-400/50 hover:text-amber-200"
              }`}
            >
              <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline">
                {isVirtualMode ? "Virtual ON" : "Virtual"}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleClearVision}
              data-testid="radar-vision-toggle"
              aria-pressed={isClearVision}
              title={
                isClearVision
                  ? "Vista Ver Todo activa (nítido) · Pulsa para volver al Modo Niebla por distancia"
                  : "Modo Niebla/Radar activo · Pulsa para Ver Todo nítido"
              }
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-semibold shadow-lg backdrop-blur-md transition-all cursor-pointer ${
                isClearVision
                  ? "border-sky-400 bg-sky-500/25 text-sky-200 shadow-sky-500/25"
                  : "border-slate-700/80 bg-slate-950/85 text-slate-200 hover:border-sky-400/50 hover:text-sky-200"
              }`}
            >
              {isClearVision ? (
                <Eye className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 shrink-0 text-slate-300" />
              )}
              <span className="hidden sm:inline">
                {isClearVision ? "Ver Todo" : "Niebla"}
              </span>
            </button>

            <button
              type="button"
              onClick={onRegenerateTreasures}
              title="Generar 5 nuevos tesoros alrededor de tu posición"
              aria-label="Regenerar tesoros cercanos"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-950/85 text-slate-200 shadow-lg backdrop-blur-md transition-colors hover:border-emerald-400/60 hover:text-emerald-300 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>

            {/* Discreet 3-Layer Map Style Selector Button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLayersOpen((open) => !open)}
                data-testid="map-style-selector"
                aria-expanded={layersOpen}
                title="Cambiar estilo visual del mapa (Nocturno, Pergamino, Satelital)"
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold shadow-lg backdrop-blur-md transition-all cursor-pointer ${
                  layersOpen
                    ? "border-amber-400 bg-amber-500/20 text-amber-200"
                    : "border-amber-400/35 bg-slate-950/90 text-amber-100 hover:border-amber-400/70"
                }`}
              >
                <Layers className="h-3.5 w-3.5 text-amber-400" />
                <span>{activeStyle.label.split(" ")[0]}</span>
              </button>

              {layersOpen && (
                <div
                  data-testid="map-style-menu"
                  className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-amber-400/35 bg-[#0b101d]/96 p-1.5 shadow-[0_16px_44px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                >
                  <p className="px-2.5 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-amber-300/75">
                    Estilo de Mapa
                  </p>
                  {MAP_STYLE_OPTIONS.map(({ id, label, subtitle, Icon }) => {
                    const selected = mapTheme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        data-testid={`map-style-${id}`}
                        onClick={() => {
                          onSelectMapTheme(id);
                          setLayersOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ${
                          selected
                            ? "border border-amber-400/45 bg-amber-500/18 text-amber-100"
                            : "border border-transparent text-slate-300 hover:bg-slate-800/80 hover:text-white"
                        }`}
                      >
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            selected
                              ? "bg-amber-400 text-slate-950"
                              : "bg-slate-800 text-amber-300"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold leading-tight">
                            {label}
                          </p>
                          <p className="truncate text-[10px] text-slate-400">
                            {subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Atmospheric Zone Indicator: Saberes ("alegre"), Competencias ("deportivo"), Monstruos ("persecucion"), Bandidos ("peligro"), Embrujado ("terror"), Dinosaurios ("salvaje") */}
      {musicMode === "alegre" && dangerBanditName && (
        <div className="mx-auto flex items-center gap-1.5 rounded-full border border-amber-300/95 bg-gradient-to-r from-[#1D4ED8]/95 via-[#0D9488]/95 to-[#d97706]/95 px-3.5 py-1 text-[11px] font-bold text-amber-50 shadow-[0_0_28px_rgba(13,148,136,0.7)] backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 shrink-0 animate-spin text-amber-200" />
          <span
            data-testid="joyful-music-pill"
            className="max-w-[260px] truncate sm:max-w-md"
          >
            Música alegre · {dangerBanditName}
          </span>
        </div>
      )}

      {musicMode === "deportivo" && dangerBanditName && (
        <div className="mx-auto flex items-center gap-1.5 rounded-full border border-amber-300/90 bg-gradient-to-r from-[#4c0519]/95 via-[#9f1239]/95 to-[#b45309]/95 px-3.5 py-1 text-[11px] font-bold text-amber-50 shadow-[0_0_26px_rgba(245,158,11,0.62)] backdrop-blur-md">
          <Trophy className="h-3.5 w-3.5 shrink-0 animate-bounce text-amber-300" />
          <span
            data-testid="sport-music-pill"
            className="max-w-[260px] truncate sm:max-w-md"
          >
            Espíritu deportivo · {dangerBanditName}
          </span>
        </div>
      )}

      {musicMode === "persecucion" && dangerBanditName && (
        <div className="mx-auto flex items-center gap-1.5 rounded-full border border-[#DC143C] bg-gradient-to-r from-[#090406]/95 via-[#5c0000]/95 to-[#8B0000]/95 px-3.5 py-1 text-[11px] font-bold text-red-50 shadow-[0_0_28px_rgba(220,20,60,0.68)] backdrop-blur-md">
          <Flame className="h-3.5 w-3.5 shrink-0 animate-pulse text-[#ff4d6d]" />
          <span
            data-testid="monster-chase-pill"
            className="max-w-[260px] truncate sm:max-w-md"
          >
            Persecución · {dangerBanditName}
          </span>
        </div>
      )}

      {activeTab === "mapa" && musicMode === "peligro" && dangerBanditName && (
        <div className="mx-auto flex items-center gap-1.5 rounded-full border border-red-500/75 bg-[#3b080c]/92 px-3.5 py-1 text-[11px] font-bold text-red-100 shadow-[0_0_24px_rgba(239,68,68,0.45)] backdrop-blur-md">
          <Skull className="h-3.5 w-3.5 shrink-0 animate-pulse text-red-400" />
          <span
            data-testid="bandit-danger-pill"
            className="max-w-[260px] truncate sm:max-w-md"
          >
            Peligro y misterio · {dangerBanditName}
          </span>
        </div>
      )}

      {activeTab === "mapa" && musicMode === "terror" && dangerBanditName && (
        <div className="mx-auto flex items-center gap-1.5 rounded-full border border-fuchsia-500/80 bg-[#260736]/94 px-3.5 py-1 text-[11px] font-bold text-fuchsia-100 shadow-[0_0_26px_rgba(192,38,211,0.55)] backdrop-blur-md">
          <Ghost className="h-3.5 w-3.5 shrink-0 animate-pulse text-fuchsia-300" />
          <span
            data-testid="haunted-terror-pill"
            className="max-w-[260px] truncate sm:max-w-md"
          >
            Terror paranormal · {dangerBanditName}
          </span>
        </div>
      )}

      {activeTab === "mapa" && musicMode === "salvaje" && dangerBanditName && (
        <div className="mx-auto flex items-center gap-1.5 rounded-full border border-emerald-400/85 bg-[#052e16]/94 px-3.5 py-1 text-[11px] font-bold text-emerald-100 shadow-[0_0_26px_rgba(34,197,94,0.55)] backdrop-blur-md">
          <Footprints className="h-3.5 w-3.5 shrink-0 animate-pulse text-lime-300" />
          <span
            data-testid="dino-wild-pill"
            className="max-w-[260px] truncate sm:max-w-md"
          >
            Tambores salvajes · {dangerBanditName}
          </span>
        </div>
      )}

      {/* Compact compass watermark badge when locating */}
      {activeTab === "mapa" && gpsStatus === "locating" && (
        <div className="mx-auto flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] text-sky-300 backdrop-blur">
          <Compass className="h-3.5 w-3.5 animate-spin" />
          Calibrando brújula GPS…
        </div>
      )}
    </div>
  );
}
