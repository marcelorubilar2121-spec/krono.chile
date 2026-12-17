"use client";

import {
  Award,
  BookOpen,
  CheckCircle2,
  Crown,
  Sparkles,
  X,
} from "lucide-react";
import type { MisionTematica, Treasure } from "@/types/game";
import { MedallaCalderoSvg } from "./MedallaCalderoSvg";

interface MissionCompleteModalProps {
  mision: MisionTematica;
  treasures: Treasure[];
  isNewlyEarned: boolean;
  leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  earnedDate?: string;
  onOpenGrimoire: () => void;
  onClose: () => void;
}

export function MissionCompleteModal({
  mision,
  treasures,
  isNewlyEarned,
  leveledUpInfo,
  earnedDate,
  onOpenGrimoire,
  onClose,
}: MissionCompleteModalProps) {
  const requiredPoints = mision.puntosRequeridosIds
    .map((id) => treasures.find((t) => t.id === id))
    .filter((t): t is Treasure => Boolean(t));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mission-complete-title"
      data-testid="mission-complete-modal"
      className="fixed inset-0 z-[2200] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-5"
    >
      <div className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-[28px] border-2 border-amber-400/80 bg-gradient-to-b from-[#2b124c] via-[#151329] to-[#0a0f1d] p-1 shadow-[0_0_65px_rgba(251,191,36,0.35),0_25px_70px_rgba(0,0,0,0.92)] legendary-shimmer">
        <div className="relative rounded-[23px] border border-purple-400/30 bg-[#0d1020]/92 px-5 pb-6 pt-5 text-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal de medalla"
            className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-900/85 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/60 bg-amber-500/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-200">
            <Crown className="h-3.5 w-3.5 text-amber-300" />
            {isNewlyEarned ? "¡Misión Completada!" : "Medalla Desbloqueada"}
          </div>

          <h2
            id="mission-complete-title"
            className="mt-3 font-display text-xl font-extrabold leading-snug text-amber-50 sm:text-2xl"
          >
            {mision.medalla.nombre}
          </h2>
          <p className="mt-1 text-xs font-medium text-purple-200/85">
            {mision.titulo}
          </p>

          {/* Gleaming Vector Medal Showcase */}
          <div className="relative mx-auto my-4 flex h-40 w-40 items-center justify-center">
            <div
              className={`absolute inset-2 rounded-full blur-2xl animate-pulse ${
                mision.medalla.icono === "alchemical-cauldron"
                  ? "bg-emerald-400/35"
                  : "bg-amber-400/25"
              }`}
            />
            {mision.medalla.icono === "alchemical-cauldron" ? (
              <MedallaCalderoSvg className="relative h-36 w-36 drop-shadow-[0_10px_28px_rgba(16,185,129,0.62)]" />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={mision.medalla.imagenUrl}
                alt={mision.medalla.nombre}
                className="relative h-36 w-36 object-contain drop-shadow-[0_10px_28px_rgba(251,191,36,0.55)]"
              />
            )}
          </div>

          {/* Bonus XP Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold text-emerald-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            {isNewlyEarned
              ? `+${mision.xpBonus} XP Bonus sumados a tu perfil`
              : `Bonificación obtenida: +${mision.xpBonus} XP`}
          </div>

          {leveledUpInfo?.leveledUp && (
            <div className="mt-3 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-3.5 py-2 text-xs font-bold text-emerald-200">
              ¡Subiste al Nivel {leveledUpInfo.newLevel}! Nuevo rango de
              explorador alcanzado.
            </div>
          )}

          <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {mision.medalla.descripcion}
          </p>

          {/* Completed Landmarks List */}
          <div className="mt-4 space-y-1.5 rounded-2xl border border-purple-400/25 bg-purple-950/25 p-3 text-left">
            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300/85">
              Hitos de la Ruta Completados
            </p>
            {requiredPoints.map((punto) => (
              <div
                key={punto.id}
                className="flex items-center gap-2 text-xs font-semibold text-emerald-100"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="truncate">{punto.nombre}</span>
              </div>
            ))}
          </div>

          {earnedDate && (
            <p className="mt-2.5 text-[10px] text-slate-400">
              Otorgada el{" "}
              {new Date(earnedDate).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={onOpenGrimoire}
              data-testid="mission-modal-grimoire-btn"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ver Vitrina de Medallas
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/85 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
            >
              <Award className="h-4 w-4 text-amber-300" />
              Seguir Explorando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
