"use client";

import {
  CheckCircle2,
  Church,
  CircleDollarSign,
  Feather,
  Flame,
  FlaskConical,
  Footprints,
  Ghost,
  Landmark,
  Lock,
  Navigation,
  Orbit,
  PawPrint,
  Route,
  Search,
  Shield,
  Skull,
  Sparkles,
  Swords,
  TreePine,
  Trophy,
  X,
} from "lucide-react";
import type { Coordinates, Treasure } from "@/types/game";
import { formatDistance, UNLOCK_RADIUS_METERS } from "@/lib/geo";
import { getCategoryVisual } from "@/lib/categoryVisuals";
import { PointPhotoGallery } from "./PointPhotoGallery";

interface TreasureDrawerProps {
  treasure: Treasure;
  distanceMeters: number;
  isUnlocked: boolean;
  isVirtualMode: boolean;
  onDiscover: (treasure: Treasure) => void;
  onTeleportNear: (coords: Coordinates) => void;
  onAddPhotos: (treasureId: string, dataUrls: string[]) => void;
  onRemovePhoto: (treasureId: string, photoIndex: number) => void;
  onClose: () => void;
}

function getCategoryIcon(categoria: Treasure["categoria"]) {
  switch (categoria) {
    case "Iglesia":
      return Church;
    case "Monumento":
      return Landmark;
    case "Árbol Legendario":
      return TreePine;
    case "Mitos y Leyendas":
    case "Mito Rural / Memoria Histórica":
    case "Patrimonial Histórico Embrujado":
      return Ghost;
    case "Túnel Patrimonial":
      return Flame;
    case "Competencias Históricas":
      return Trophy;
    case "Bandidos Históricos":
      return Skull;
    case "Monstruos":
      return Skull;
    case "Brujildos de Antaño":
      return FlaskConical;
    case "Tesoros No Encontrados":
      return CircleDollarSign;
    case "Batallas Históricas":
      return Swords;
    case "Lugar de Avistamiento Ufológico":
      return Orbit;
    case "Saberes, Ciencia y Arte":
      return Feather;
    case "Fauna Silvestre de Santiago":
      return PawPrint;
    case "Golpes y Quiebres":
      return Landmark;
    case "Dinosaurios de Santiago":
      return Footprints;
    default:
      return Route;
  }
}

function getRarityClasses(rareza: Treasure["rareza"]): string {
  switch (rareza) {
    case "Legendario":
      return "border-amber-400/50 bg-amber-500/20 text-amber-300";
    case "Raro":
      return "border-sky-400/50 bg-sky-500/20 text-sky-300";
    default:
      return "border-stone-400/40 bg-stone-500/20 text-stone-300";
  }
}

export function TreasureDrawer({
  treasure,
  distanceMeters,
  isUnlocked,
  isVirtualMode,
  onDiscover,
  onTeleportNear,
  onAddPhotos,
  onRemovePhoto,
  onClose,
}: TreasureDrawerProps) {
  const inRange = distanceMeters <= UNLOCK_RADIUS_METERS;
  const canRevealContent = inRange || isUnlocked;
  const CategoryIcon = getCategoryIcon(treasure.categoria);
  const visual = getCategoryVisual(treasure.categoria);
  const descriptionText = treasure.descripcionCorta ?? treasure.historia;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[1000] flex justify-center px-3 sm:px-4">
      <div
        data-testid="treasure-drawer"
        className={`pointer-events-auto relative w-full max-w-md rounded-2xl border p-4 shadow-[0_18px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all ${
          inRange && !isUnlocked
            ? "border-emerald-400/60 bg-[#0b171b]/95 shadow-emerald-950/60"
            : isUnlocked
              ? "border-amber-400/50 bg-[#121622]/95"
              : "border-slate-700/80 bg-[#0c111e]/95"
        }`}
      >
        {/* Reveal Multi-Photo Gallery (up to 5 photos) automatically when approaching (<= 40m) or already unlocked */}
        {canRevealContent && (
          <div className="mb-3">
            <PointPhotoGallery
              treasure={treasure}
              compact={true}
              testIdPrefix="drawer"
              onAddPhotos={onAddPhotos}
              onRemovePhoto={onRemovePhoto}
            />
          </div>
        )}

        <div className="flex items-start gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
              isUnlocked
                ? "border-amber-400/50 bg-amber-500/20 text-amber-300"
                : inRange
                  ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-300"
                  : "border-slate-700 bg-slate-800/90 text-slate-400"
            }`}
          >
            {isUnlocked ? (
              <CheckCircle2 className="h-6 w-6" />
            ) : inRange ? (
              <CategoryIcon className="h-6 w-6" />
            ) : (
              <Lock className="h-5 w-5" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getRarityClasses(
                  treasure.rareza
                )}`}
              >
                {treasure.rareza}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  treasure.categoria === "Golpes y Quiebres"
                    ? "border-2 border-[#DC2626] bg-[#1D4ED8] font-bold text-white shadow-[0_0_14px_rgba(220,38,38,0.65)]"
                    : treasure.categoria === "Saberes, Ciencia y Arte"
                    ? "border border-amber-400 bg-gradient-to-r from-[#1D4ED8] via-[#1e40af] to-[#0D9488] font-bold text-amber-50 shadow-[0_0_14px_rgba(13,148,136,0.55)]"
                    : treasure.categoria === "Fauna Silvestre de Santiago"
                      ? "border border-amber-300/90 bg-gradient-to-r from-[#451a03] via-[#92400e] to-[#78350f] font-bold text-amber-100 shadow-[0_0_14px_rgba(217,119,6,0.55)]"
                      : treasure.categoria === "Lugar de Avistamiento Ufológico"
                      ? "border border-cyan-300/90 bg-gradient-to-r from-[#083344] via-[#0e7490] to-[#164e63] font-bold text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.6)]"
                      : treasure.categoria === "Batallas Históricas"
                        ? "border border-amber-400 bg-gradient-to-r from-[#1E3A8A] via-[#7f1d1d] to-[#DC2626] font-bold text-amber-50 shadow-[0_0_12px_rgba(220,38,38,0.52)]"
                        : treasure.categoria === "Tesoros No Encontrados"
                          ? "border border-amber-400 bg-white font-extrabold text-black shadow-[0_0_12px_rgba(255,255,255,0.55)]"
                          : treasure.categoria === "Brujildos de Antaño"
                            ? "border border-[#C8A24A] bg-gradient-to-r from-[#042f24] via-[#064E3B] to-[#065f46] text-amber-100 shadow-[0_0_12px_rgba(16,185,129,0.48)]"
                            : treasure.categoria === "Monstruos"
                              ? "border border-[#DC143C] bg-gradient-to-r from-[#090406] via-[#5c0000] to-[#8B0000] text-red-100 shadow-[0_0_12px_rgba(220,20,60,0.65)]"
                              : treasure.categoria === "Dinosaurios de Santiago"
                                ? "border border-emerald-400/80 bg-[#052e16] text-emerald-200"
                                : treasure.categoria === "Bandidos Históricos"
                                  ? "border border-red-500/80 bg-[#450a0a] text-red-200"
                                  : treasure.categoria === "Competencias Históricas"
                                    ? "border border-rose-400/75 bg-[#4c0519] text-rose-200"
                                    : treasure.categoria === "Túnel Patrimonial"
                                      ? "border border-orange-400/75 bg-[#3b1306] text-orange-200"
                                      : treasure.categoria === "Patrimonial Histórico Embrujado"
                                        ? "border border-amber-400/70 bg-[#2b124c] text-amber-200"
                                        : "bg-slate-800/90 text-slate-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: visual.dotColor,
                    boxShadow: `0 0 6px ${visual.dotGlow}`,
                  }}
                />
                {treasure.categoria}
              </span>
              <span className="text-[11px] font-bold text-amber-300/90">
                +{treasure.xpRecompensa} XP
              </span>
            </div>

            {treasure.medallaValentia && (
              <div className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-orange-400/55 bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold text-orange-200">
                <Shield className="h-3 w-3 text-amber-300" />
                Otorga Medalla de Valentía (+{treasure.medallaValentia.xpBonus} XP)
              </div>
            )}

            {treasure.lupaInvestigacion && (
              <div className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-red-400/65 bg-red-500/15 px-2 py-0.5 text-[10px] font-bold text-red-200">
                <Search className="h-3 w-3 text-amber-300" />
                Entrega Lupa de Investigación (+{treasure.lupaInvestigacion.xpBonus} XP)
              </div>
            )}

            {treasure.medallaHonor && (
              <div className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-amber-400/75 bg-gradient-to-r from-[#1E3A8A]/80 to-[#DC2626]/70 px-2 py-0.5 text-[10px] font-bold text-amber-100">
                <Swords className="h-3 w-3 text-amber-300" />
                {treasure.medallaHonor}
              </div>
            )}

            <h3 className="mt-1 font-display text-base font-bold leading-snug text-white">
              {isUnlocked || inRange || treasure.esHitoReal
                ? treasure.nombre
                : `Tesoro Oculto · ${treasure.categoria}`}
            </h3>

            <p className="mt-0.5 text-xs text-slate-400">
              {isUnlocked
                ? `Ya forma parte de tu Grimorio · A ${formatDistance(distanceMeters)}`
                : inRange
                  ? `¡Estás dentro del radio de ${UNLOCK_RADIUS_METERS}m! (A ${formatDistance(distanceMeters)})`
                  : `A ${formatDistance(distanceMeters)} · Acércate a menos de ${UNLOCK_RADIUS_METERS}m para desbloquear`}
            </p>
          </div>
        </div>

        {/* Reveal Description automatically upon approaching (<= 40m) or when unlocked */}
        {canRevealContent ? (
          <div className="mt-3 space-y-2">
            <p
              data-testid="drawer-short-description"
              className="line-clamp-4 rounded-xl border border-slate-700/70 bg-slate-900/75 px-3 py-2 text-xs leading-relaxed text-slate-200/95"
            >
              {descriptionText}
            </p>
            {(treasure.museoRecomendado || treasure.libroRecomendado) && (
              <div className="rounded-xl border border-emerald-400/35 bg-emerald-950/35 px-3 py-1.5 text-[11px] leading-snug text-emerald-100/90">
                {treasure.museoRecomendado && (
                  <p className="truncate">
                    <strong className="text-emerald-300">🏛️ Museo:</strong>{" "}
                    {treasure.museoRecomendado.nombre}
                  </p>
                )}
                {treasure.libroRecomendado && (
                  <p className="truncate">
                    <strong className="text-amber-300">📚 Libro:</strong>{" "}
                    {treasure.libroRecomendado.titulo}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <p
            data-testid="drawer-locked-hint"
            className="mt-3 rounded-xl border border-slate-800 bg-slate-950/75 px-3 py-2 text-xs leading-relaxed text-slate-400"
          >
            Acércate a menos de {UNLOCK_RADIUS_METERS}m (física o virtualmente)
            para revelar su fotografía y descripción histórica.
          </p>
        )}

        {/* Action Button Area */}
        <div className="mt-3.5 flex flex-col gap-2">
          {isUnlocked ? (
            <button
              type="button"
              onClick={() => onDiscover(treasure)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/20 px-4 py-2.5 text-sm font-bold text-amber-200 transition-colors hover:bg-amber-500/30 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Leer Relato en el Grimorio
            </button>
          ) : inRange ? (
            <button
              type="button"
              onClick={() => onDiscover(treasure)}
              data-testid="discover-treasure-btn"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-[0_6px_24px_rgba(16,185,129,0.5)] transition-transform active:scale-[0.98] cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              {treasure.autoAbrirAlLlegar
                ? "¡Abrir Carta de Árboles Legendarios!"
                : treasure.categoria === "Batallas Históricas"
                  ? "¡Abrir Crónica y Ganar Medalla al Honor!"
                  : treasure.categoria === "Tesoros No Encontrados"
                    ? "¡Abrir Cofre del Tesoro!"
                    : treasure.lupaInvestigacion
                      ? "¡Abrir Expediente y Recibir Lupa!"
                      : "¡Descubrir Tesoro!"}
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2.5 text-xs text-slate-400">
                <span className="flex items-center gap-2 font-medium">
                  <Lock className="h-3.5 w-3.5 text-slate-500" />
                  Bloqueado por distancia
                </span>
                <span className="font-bold text-slate-200 tabular-nums">
                  A {formatDistance(distanceMeters)}
                </span>
              </div>

              {isVirtualMode && (
                <button
                  type="button"
                  onClick={() =>
                    onTeleportNear({ lat: treasure.lat, lng: treasure.lng })
                  }
                  data-testid="debug-teleport-btn"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-500/25 cursor-pointer"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Caminar hasta aquí (Modo Virtual)
                </button>
              )}
            </div>
          )}

          {/* Bottom Close Button */}
          <button
            type="button"
            onClick={onClose}
            data-testid="close-treasure-drawer-btn"
            aria-label="Cerrar tarjeta"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:bg-slate-800 hover:text-white active:scale-[0.99] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
