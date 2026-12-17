"use client";

import {
  Award,
  BookOpen,
  Flame,
  MapPin,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import type { BraveryMedal, Treasure } from "@/types/game";

interface BraveryMedalModalProps {
  medal: BraveryMedal;
  treasure: Treasure;
  isEarned: boolean;
  isNewlyEarned: boolean;
  leveledUpInfo?: { leveledUp: boolean; newLevel: number } | null;
  earnedDate?: string;
  onOpenGrimoire: () => void;
  onFocusOnMap?: (treasure: Treasure) => void;
  onClose: () => void;
}

export function BraveryMedalModal({
  medal,
  treasure,
  isEarned,
  isNewlyEarned,
  leveledUpInfo,
  earnedDate,
  onOpenGrimoire,
  onFocusOnMap,
  onClose,
}: BraveryMedalModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bravery-medal-title"
      data-testid="bravery-medal-modal"
      className="fixed inset-0 z-[2250] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-5"
    >
      <div className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-[28px] border-2 border-orange-400/80 bg-gradient-to-b from-[#431407] via-[#1c0f0a] to-[#0a0f1d] p-1 shadow-[0_0_65px_rgba(249,115,22,0.38),0_25px_70px_rgba(0,0,0,0.92)] legendary-shimmer">
        <div className="relative rounded-[23px] border border-orange-400/30 bg-[#120c0a]/94 px-5 pb-6 pt-5 text-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal de Medalla de Valentía"
            className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-900/85 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/65 bg-orange-500/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-orange-200">
            <Shield className="h-3.5 w-3.5 text-amber-300" />
            {isNewlyEarned
              ? "¡Medalla de Valentía Obtenida!"
              : isEarned
                ? "Medalla de Valentía Desbloqueada"
                : "Medalla de Valentía Bloqueada"}
          </div>

          <h2
            id="bravery-medal-title"
            className="mt-3 font-display text-xl font-extrabold leading-snug text-amber-50 sm:text-2xl"
          >
            {medal.nombre}
          </h2>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-orange-200/85">
            <Flame className="h-3.5 w-3.5 text-orange-400" />
            {medal.subtitulo}
          </p>

          {/* Forged Subterranean Bronze & Torchlight Medal Artwork */}
          <div className="relative mx-auto my-4 flex h-40 w-40 items-center justify-center">
            {isEarned && (
              <div className="absolute inset-2 rounded-full bg-orange-500/30 blur-2xl animate-pulse" />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={medal.imagenUrl}
              alt={medal.nombre}
              className={`relative h-36 w-36 object-contain ${
                isEarned
                  ? "drop-shadow-[0_10px_28px_rgba(249,115,22,0.6)]"
                  : "opacity-35 grayscale"
              }`}
            />
          </div>

          {/* Bonus XP Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/55 bg-amber-500/15 px-3.5 py-1 text-xs font-extrabold text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-orange-300" />
            {isNewlyEarned
              ? `+${medal.xpBonus} XP Bonus al Valor sumados a tu perfil`
              : isEarned
                ? `Bonificación obtenida: +${medal.xpBonus} XP`
                : `Recompensa al descubrirlo: +${medal.xpBonus} XP Bonus`}
          </div>

          {leveledUpInfo?.leveledUp && (
            <div className="mt-3 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-3.5 py-2 text-xs font-bold text-emerald-200">
              ¡Subiste al Nivel {leveledUpInfo.newLevel}! Tu valentía bajo
              tierra eleva tu rango de cronista.
            </div>
          )}

          <p className="mt-3 text-xs leading-relaxed text-orange-50/85 sm:text-sm">
            {medal.descripcion}
          </p>

          {/* Tunnel Landmark Reference */}
          <div className="mt-4 rounded-2xl border border-orange-400/25 bg-[#241008]/75 p-3 text-left">
            <p className="text-[10px] font-bold uppercase tracking-wider text-orange-300/85">
              Túnel Patrimonial Conquistado
            </p>
            <div className="mt-1 flex items-center gap-2 text-xs font-bold text-amber-100">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
              <span className="truncate">{treasure.nombre}</span>
            </div>
            <p className="mt-0.5 text-[11px] text-orange-200/70">
              {treasure.epoca}
            </p>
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
            {isEarned ? (
              <button
                type="button"
                onClick={onOpenGrimoire}
                data-testid="bravery-modal-grimoire-btn"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Ver Vitrina de Medallas
              </button>
            ) : onFocusOnMap ? (
              <button
                type="button"
                onClick={() => onFocusOnMap(treasure)}
                data-testid="bravery-modal-locate-btn"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg cursor-pointer"
              >
                <MapPin className="h-4 w-4" />
                Ubicar Túnel en el Mapa
              </button>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/85 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
            >
              <Award className="h-4 w-4 text-orange-300" />
              Seguir Explorando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
