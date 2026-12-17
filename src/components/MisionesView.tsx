"use client";

import { useMemo } from "react";
import {
  Award,
  CheckCircle2,
  Compass,
  Crown,
  Lock,
  MapPin,
  ScrollText,
  Sparkles,
} from "lucide-react";
import type {
  Coordinates,
  MisionTematica,
  MissionDifficulty,
  Treasure,
} from "@/types/game";
import { calculateDistanceMeters, formatDistance } from "@/lib/geo";
import { MedallaCalderoSvg } from "./MedallaCalderoSvg";

interface MisionesViewProps {
  misiones: MisionTematica[];
  treasures: Treasure[];
  unlockedIds: string[];
  earnedMedals: Record<string, string>;
  userCoords: Coordinates;
  activeMissionId: string | null;
  onViewMissionOnMap: (mision: MisionTematica, targetTreasure: Treasure) => void;
  onInspectMedal: (mision: MisionTematica) => void;
}

function getDifficultyBadge(dificultad: MissionDifficulty): string {
  switch (dificultad) {
    case "Cazador de Leyendas":
      return "border-amber-400/60 bg-[#2b124c] text-amber-200";
    case "Maestro Historiador":
      return "border-rose-400/60 bg-rose-950/70 text-rose-200";
    default:
      return "border-sky-400/55 bg-sky-950/70 text-sky-200";
  }
}

export function MisionesView({
  misiones,
  treasures,
  unlockedIds,
  earnedMedals,
  userCoords,
  activeMissionId,
  onViewMissionOnMap,
  onInspectMedal,
}: MisionesViewProps) {
  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);
  const treasureById = useMemo(() => {
    const map = new Map<string, Treasure>();
    for (const t of treasures) map.set(t.id, t);
    return map;
  }, [treasures]);

  const completedMissionsCount = useMemo(
    () =>
      misiones.filter((m) =>
        m.puntosRequeridosIds.every((id) => unlockedSet.has(id))
      ).length,
    [misiones, unlockedSet]
  );

  return (
    <div
      data-testid="misiones-view"
      className="h-full w-full overflow-y-auto bg-[radial-gradient(ellipse_at_top,_#1e1636_0%,_#090d16_68%)] px-4 pb-28 pt-24 sm:px-6"
    >
      <div className="mx-auto max-w-4xl space-y-5">
        {/* Missions Header */}
        <header className="rounded-3xl border border-amber-400/25 bg-[#0e1424]/92 p-5 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/50 bg-gradient-to-br from-purple-900/60 to-amber-600/20 text-amber-300">
                <ScrollText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400/85">
                  Rutas Temáticas
                </p>
                <h1 className="font-display text-2xl font-bold text-amber-50">
                  Misiones de Exploración
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="rounded-2xl border border-amber-400/30 bg-amber-950/30 px-3.5 py-2 text-right">
                <p className="text-[10px] uppercase tracking-wider text-amber-300/75">
                  Rutas Completadas
                </p>
                <p
                  data-testid="missions-completed-summary"
                  className="font-display text-sm font-bold text-amber-200"
                >
                  {completedMissionsCount}/{misiones.length}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-300/90 sm:text-sm">
            Completa trilogías de hitos y calles históricas para ganar
            bonificaciones de experiencia y coleccionar medallas exclusivas en
            la vitrina de tu Grimorio.
          </p>
        </header>

        {/* Mission Cards List */}
        <section className="space-y-4">
          {misiones.map((mision) => {
            const puntos = mision.puntosRequeridosIds
              .map((id) => treasureById.get(id))
              .filter((t): t is Treasure => Boolean(t));

            const completedCount = mision.puntosRequeridosIds.filter((id) =>
              unlockedSet.has(id)
            ).length;
            const totalRequired = mision.puntosRequeridosIds.length;
            const isCompleted =
              totalRequired > 0 && completedCount === totalRequired;
            const progressPct =
              totalRequired > 0
                ? Math.round((completedCount / totalRequired) * 100)
                : 0;

            const nextPending =
              puntos.find((p) => !unlockedSet.has(p.id)) ?? puntos[0];
            const isHighlighted = activeMissionId === mision.id;
            const earnedDate = earnedMedals[mision.medalla.id];

            return (
              <article
                key={mision.id}
                data-testid={`mission-card-${mision.id}`}
                className={`relative overflow-hidden rounded-3xl border p-5 shadow-2xl transition-all ${
                  isCompleted
                    ? "border-amber-400/70 bg-gradient-to-br from-[#231438] via-[#141729] to-[#0c1220] shadow-[0_12px_36px_rgba(168,85,247,0.2)] legendary-shimmer"
                    : isHighlighted
                      ? "border-emerald-400/60 bg-[#0f1826]/95"
                      : "border-slate-700/80 bg-[#0d1423]/92"
                }`}
              >
                {/* Top Row: Badges + Medal Thumbnail */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getDifficultyBadge(
                          mision.dificultad
                        )}`}
                      >
                        <Crown className="h-3 w-3" />
                        {mision.dificultad}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300">
                        <Sparkles className="h-3 w-3" />+{mision.xpBonus} XP
                        Bonus
                      </span>

                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/55 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Misión Completada
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-lg font-bold leading-snug text-amber-50 sm:text-xl">
                      {mision.titulo}
                    </h2>

                    <p className="text-xs leading-relaxed text-slate-300/90 sm:text-sm">
                      {mision.descripcion}
                    </p>
                  </div>

                  {/* Medal Emblem Preview */}
                  <button
                    type="button"
                    onClick={() => onInspectMedal(mision)}
                    title={
                      isCompleted
                        ? `Ver medalla: ${mision.medalla.nombre}`
                        : `Recompensa: ${mision.medalla.nombre}`
                    }
                    className={`flex shrink-0 items-center gap-3 rounded-2xl border p-2.5 text-left transition-transform hover:scale-[1.02] cursor-pointer sm:w-52 sm:flex-col sm:text-center ${
                      isCompleted
                        ? "border-amber-400/60 bg-purple-950/50"
                        : "border-slate-800 bg-slate-950/75"
                    }`}
                  >
                    {mision.medalla.icono === "alchemical-cauldron" ? (
                      <MedallaCalderoSvg
                        className={`h-14 w-14 sm:h-16 sm:w-16 ${
                          isCompleted
                            ? "drop-shadow-[0_0_14px_rgba(16,185,129,0.65)]"
                            : "opacity-40 grayscale"
                        }`}
                      />
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={mision.medalla.imagenUrl}
                        alt={mision.medalla.nombre}
                        className={`h-14 w-14 object-contain sm:h-16 sm:w-16 ${
                          isCompleted
                            ? "drop-shadow-[0_0_14px_rgba(251,191,36,0.55)]"
                            : "opacity-35 grayscale"
                        }`}
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-amber-300/80">
                        {isCompleted ? "Medalla Obtenida" : "Recompensa"}
                      </p>
                      <p className="line-clamp-2 font-display text-xs font-bold leading-tight text-amber-100">
                        {mision.medalla.nombre}
                      </p>
                      {earnedDate && (
                        <p className="mt-0.5 text-[10px] text-emerald-300/90">
                          Ganada el{" "}
                          {new Date(earnedDate).toLocaleDateString("es-ES", {
                            day: "2-digit",
                            month: "short",
                          })}
                        </p>
                      )}
                    </div>
                  </button>
                </div>

                {/* Real-time Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-300">Progreso de la ruta</span>
                    <span
                      data-testid={`mission-progress-${mision.id}`}
                      className={`tabular-nums font-bold ${
                        isCompleted ? "text-emerald-300" : "text-amber-300"
                      }`}
                    >
                      {completedCount}/{totalRequired} completados (
                      {progressPct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90 ring-1 ring-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isCompleted
                          ? "bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300"
                          : "bg-gradient-to-r from-purple-500 via-amber-400 to-yellow-300"
                      }`}
                      style={{ width: `${Math.max(4, progressPct)}%` }}
                    />
                  </div>
                </div>

                {/* Required Milestones Checklist */}
                <div
                  className={`mt-4 grid grid-cols-1 gap-2 ${
                    puntos.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                  }`}
                >
                  {puntos.map((punto) => {
                    const done = unlockedSet.has(punto.id);
                    const dist = calculateDistanceMeters(userCoords, {
                      lat: punto.lat,
                      lng: punto.lng,
                    });

                    return (
                      <button
                        key={punto.id}
                        type="button"
                        onClick={() => onViewMissionOnMap(mision, punto)}
                        className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          done
                            ? "border-emerald-400/40 bg-emerald-950/35 text-emerald-100 hover:bg-emerald-950/55"
                            : "border-slate-800 bg-slate-900/80 text-slate-300 hover:border-amber-400/50 hover:text-white"
                        }`}
                      >
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                            done
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-slate-800 text-slate-400"
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Lock className="h-3.5 w-3.5" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold leading-tight">
                            {punto.nombre}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                            <MapPin className="h-2.5 w-2.5 shrink-0" />
                            {done ? "Descubierto" : `A ${formatDistance(dist)}`}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Footer Actions */}
                <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5 border-t border-white/10 pt-3.5">
                  {isCompleted && (
                    <button
                      type="button"
                      onClick={() => onInspectMedal(mision)}
                      data-testid={`mission-medal-btn-${mision.id}`}
                      className="flex items-center gap-1.5 rounded-xl border border-amber-400/55 bg-purple-950/60 px-3.5 py-2 text-xs font-bold text-amber-200 hover:bg-purple-900/70 cursor-pointer"
                    >
                      <Award className="h-4 w-4 text-amber-300" />
                      Ver Medalla
                    </button>
                  )}

                  {nextPending && (
                    <button
                      type="button"
                      onClick={() => onViewMissionOnMap(mision, nextPending)}
                      data-testid={`mission-view-map-${mision.id}`}
                      className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-[0_4px_18px_rgba(245,158,11,0.38)] transition-transform active:scale-[0.98] cursor-pointer"
                    >
                      <Compass className="h-4 w-4" />
                      {isCompleted
                        ? "Ver ruta en el mapa"
                        : "Ver en el mapa"}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
