"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  MapPin,
  Sparkles,
  TreePine,
  X,
} from "lucide-react";
import type { Treasure } from "@/types/game";
import { PointPhotoGallery } from "./PointPhotoGallery";

interface LegendaryTreeCardModalProps {
  treasure: Treasure;
  isAlreadyUnlocked: boolean;
  unlockedDate?: string;
  onClaimCard: (treasure: Treasure) => { leveledUp: boolean; newLevel: number };
  onAddPhotos: (treasureId: string, dataUrls: string[]) => void;
  onRemovePhoto: (treasureId: string, photoIndex: number) => void;
  onOpenGrimoire: () => void;
  onClose: () => void;
}

export function LegendaryTreeCardModal({
  treasure,
  isAlreadyUnlocked,
  unlockedDate,
  onClaimCard,
  onAddPhotos,
  onRemovePhoto,
  onOpenGrimoire,
  onClose,
}: LegendaryTreeCardModalProps) {
  const [justClaimed, setJustClaimed] = useState<boolean>(false);
  const [levelUpResult, setLevelUpResult] = useState<{
    leveledUp: boolean;
    newLevel: number;
  } | null>(null);

  function handleClaim() {
    if (isAlreadyUnlocked || justClaimed) return;
    const result = onClaimCard(treasure);
    setLevelUpResult(result);
    setJustClaimed(true);
  }

  const isCollected = isAlreadyUnlocked || justClaimed;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legendary-tree-card-title"
      data-testid="legendary-tree-card-modal"
      className="fixed inset-0 z-[2100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
    >
      {/* Ornate Collectible Foil Card Container */}
      <div className="relative max-h-[93dvh] w-full max-w-md overflow-y-auto rounded-[28px] border-2 border-emerald-400/75 bg-gradient-to-b from-[#0f2922] via-[#0e1b1d] to-[#0a1019] p-1 shadow-[0_0_60px_rgba(16,185,129,0.35),0_25px_70px_rgba(0,0,0,0.9)] legendary-shimmer">
        <div className="relative rounded-[23px] border border-amber-300/35 bg-[#0b1518]/90 px-4 pb-5 pt-4 sm:px-5">
          {/* Collectible Series Top Header */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/60 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-300">
              <TreePine className="h-3 w-3" />
              {treasure.coleccion ?? "Árboles Legendarios"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3 w-3" />
              {treasure.rareza}
            </span>
          </div>

          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300/85">
            Carta Coleccionable · {treasure.edicionCarta ?? "Edición Especial"}
          </p>

          <h2
            id="legendary-tree-card-title"
            className="mt-0.5 font-display text-xl font-extrabold leading-snug text-amber-50 sm:text-2xl"
          >
            {treasure.nombre}
          </h2>

          {/* Framed Tree Multi-Photo Gallery (up to 5 photos) */}
          <div className="mt-3">
            <PointPhotoGallery
              treasure={treasure}
              compact={false}
              testIdPrefix="modal"
              onAddPhotos={onAddPhotos}
              onRemovePhoto={onRemovePhoto}
              topRightBadge={
                <span className="pointer-events-none rounded-full border border-amber-300/60 bg-slate-950/85 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-200 backdrop-blur-sm">
                  +{treasure.xpRecompensa} XP
                </span>
              }
            />
            <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-amber-400/20 bg-slate-950/90 px-3 py-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-200">
                <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                {treasure.ubicacionCorta ?? "San Bernardo, Chile"}
              </span>
              <span className="truncate text-[9px] text-slate-400">
                {treasure.creditoFoto ??
                  "Foto real · Wikimedia Commons (CC BY-SA 4.0)"}
              </span>
            </div>
          </div>

          {/* Botanical Metadata Strip */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-950/35 px-3 py-2">
              <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300/75">
                Especie Emblemática
              </p>
              <p className="mt-0.5 text-xs font-semibold text-emerald-50">
                {treasure.especie ?? "Árbol Patrimonial"}
              </p>
            </div>
            <div className="rounded-xl border border-amber-400/20 bg-amber-950/25 px-3 py-2">
              <p className="text-[9px] font-bold uppercase tracking-wider text-amber-300/75">
                Porte y Antigüedad
              </p>
              <p className="mt-0.5 text-xs font-semibold text-amber-50">
                {treasure.alturaEstimada && treasure.edadEstimada
                  ? `${treasure.alturaEstimada} · ${treasure.edadEstimada}`
                  : treasure.edadEstimada ?? "1925 · Óscar Prager"}
              </p>
            </div>
          </div>

          {/* Local Legend Scroll (if present) */}
          {treasure.leyendaLocal && (
            <section
              data-testid="tree-local-legend-box"
              className="mt-3 rounded-2xl border border-amber-300/35 bg-gradient-to-br from-[#1f1a12] via-[#151b1a] to-[#0e1619] p-3.5 shadow-inner"
            >
              <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Leyenda Local del Árbol
              </div>
              <p className="text-xs leading-relaxed text-[#f5ead4] sm:text-sm">
                {treasure.leyendaLocal}
              </p>
            </section>
          )}

          {/* Brief Botanical / Historical Context */}
          <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
            {treasure.historia}
          </p>

          {/* 300-Year Living Historical Timeline (if present) */}
          {treasure.hitosHistoricos && treasure.hitosHistoricos.length > 0 && (
            <section
              data-testid="tree-historical-timeline"
              className="mt-3 rounded-2xl border border-amber-300/30 bg-gradient-to-br from-[#1b1710] via-[#121a1c] to-[#0d1418] p-3.5 shadow-inner"
            >
              <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Testigo de 300 Años de Historia de Chile
              </div>
              <ol className="relative space-y-2.5 border-l border-amber-400/35 pl-3.5">
                {treasure.hitosHistoricos.map((hito) => (
                  <li key={hito.anio} className="relative">
                    <span className="absolute -left-[19px] top-1 h-2.5 w-2.5 rounded-full border border-amber-200 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                    <p className="text-[11px] font-extrabold tracking-wide text-amber-300">
                      {hito.anio} ·{" "}
                      <span className="text-emerald-200">{hito.titulo}</span>
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#efe4cc]/90">
                      {hito.detalle}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Level Up Notice */}
          {levelUpResult?.leveledUp && (
            <div className="mt-3 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-3.5 py-2.5 text-center text-xs font-bold text-emerald-200">
              ¡Subiste al Nivel {levelUpResult.newLevel}! Tu Grimorio crece.
            </div>
          )}

          {/* Action Footer */}
          <div className="mt-4 space-y-2.5">
            {!isCollected ? (
              <>
                <button
                  type="button"
                  onClick={handleClaim}
                  data-testid="claim-tree-card-btn"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-[0_8px_28px_rgba(16,185,129,0.45)] transition-transform active:scale-[0.98] cursor-pointer"
                >
                  <Award className="h-4 w-4" />
                  Guardar en Mi Grimorio (+{treasure.xpRecompensa} XP)
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  data-testid="close-tree-modal-btn"
                  aria-label="Cerrar carta coleccionable"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/85 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  Cerrar
                </button>
              </>
            ) : (
              <>
                <div
                  data-testid="tree-card-collected-badge"
                  className="flex items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Carta de Árboles Legendarios Coleccionada
                  {unlockedDate
                    ? ` · ${new Date(unlockedDate).toLocaleDateString("es-ES", { day: "2-digit", month: "short" })}`
                    : ""}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onOpenGrimoire}
                    data-testid="tree-go-to-grimoire-btn"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 px-3 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4" />
                    Ver Grimorio
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    data-testid="close-tree-modal-btn"
                    aria-label="Cerrar carta coleccionable"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/85 px-3 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                    Cerrar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
