"use client";

import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Church,
  CircleDollarSign,
  Clock,
  Feather,
  Flame,
  FlaskConical,
  Footprints,
  Ghost,
  Landmark,
  Map as MapIcon,
  Orbit,
  PawPrint,
  Route,
  Scale,
  ScrollText,
  Search,
  Shield,
  Skull,
  Sparkles,
  Swords,
  TreePine,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import type { Treasure } from "@/types/game";
import { PointPhotoGallery } from "./PointPhotoGallery";

interface TreasureModalProps {
  treasure: Treasure;
  isAlreadyUnlocked: boolean;
  isLupaEarned?: boolean;
  unlockedDate?: string;
  onUnlockSuccess: (treasure: Treasure) => { leveledUp: boolean; newLevel: number };
  onAddPhotos: (treasureId: string, dataUrls: string[]) => void;
  onRemovePhoto: (treasureId: string, photoIndex: number) => void;
  onInspectLupa?: (treasure: Treasure) => void;
  onInspectChestMap?: (treasure: Treasure) => void;
  onInspectHonorMedal?: (treasure: Treasure) => void;
  onOpenGrimoire: () => void;
  onClose: () => void;
}

const RETRY_COOLDOWN_SECONDS = 10;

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

function getRarityTheme(rareza: Treasure["rareza"]) {
  switch (rareza) {
    case "Legendario":
      return {
        border: "border-amber-400/60",
        badge: "bg-amber-500/20 text-amber-300 border-amber-400/50",
        glow: "from-amber-500/25 via-amber-900/10 to-transparent",
      };
    case "Raro":
      return {
        border: "border-sky-400/55",
        badge: "bg-sky-500/20 text-sky-300 border-sky-400/50",
        glow: "from-sky-500/25 via-sky-900/10 to-transparent",
      };
    default:
      return {
        border: "border-stone-400/45",
        badge: "bg-stone-500/20 text-stone-300 border-stone-400/45",
        glow: "from-stone-500/20 via-slate-900/10 to-transparent",
      };
  }
}

export function TreasureModal({
  treasure,
  isAlreadyUnlocked,
  isLupaEarned = false,
  unlockedDate,
  onUnlockSuccess,
  onAddPhotos,
  onRemovePhoto,
  onInspectLupa,
  onInspectChestMap,
  onInspectHonorMedal,
  onOpenGrimoire,
  onClose,
}: TreasureModalProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [cooldownSeconds, setCooldownSeconds] = useState<number>(0);
  const [justUnlocked, setJustUnlocked] = useState<boolean>(false);
  const [levelUpResult, setLevelUpResult] = useState<{
    leveledUp: boolean;
    newLevel: number;
  } | null>(null);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => {
        if (prev <= 1) {
          setSelectedOption(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const CategoryIcon = getCategoryIcon(treasure.categoria);
  const rarityTheme = getRarityTheme(treasure.rareza);

  function handleAnswer(optionIndex: number) {
    if (cooldownSeconds > 0 || justUnlocked || isAlreadyUnlocked) return;

    setSelectedOption(optionIndex);

    if (optionIndex === treasure.respuestaCorrecta) {
      const result = onUnlockSuccess(treasure);
      setLevelUpResult(result);
      setJustUnlocked(true);
    } else {
      setCooldownSeconds(RETRY_COOLDOWN_SECONDS);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="treasure-modal-title"
      data-testid="treasure-modal"
      className="fixed inset-0 z-[2000] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div
        className={`relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border ${rarityTheme.border} bg-[#0c1220] shadow-[0_24px_70px_rgba(0,0,0,0.9)] sm:rounded-3xl`}
      >
        {/* Top Ambient Header Gradient */}
        <div
          className={`relative bg-gradient-to-b ${rarityTheme.glow} px-5 pb-4 pt-5`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${rarityTheme.badge}`}
            >
              <Sparkles className="h-3 w-3" />
              {treasure.rareza}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                treasure.categoria === "Saberes, Ciencia y Arte"
                  ? "border border-amber-400 bg-gradient-to-r from-[#1D4ED8] via-[#1e40af] to-[#0D9488] font-bold text-amber-50 shadow-[0_0_16px_rgba(13,148,136,0.58)]"
                  : treasure.categoria === "Lugar de Avistamiento Ufológico"
                    ? "border border-cyan-300/90 bg-gradient-to-r from-[#083344] via-[#0e7490] to-[#164e63] font-bold text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.62)]"
                    : treasure.categoria === "Batallas Históricas"
                      ? "border border-amber-400 bg-gradient-to-r from-[#1E3A8A] via-[#7f1d1d] to-[#DC2626] font-bold text-amber-50 shadow-[0_0_14px_rgba(220,38,38,0.58)]"
                      : treasure.categoria === "Tesoros No Encontrados"
                        ? "border border-amber-400 bg-white font-extrabold text-black shadow-[0_0_14px_rgba(255,255,255,0.6)]"
                        : treasure.categoria === "Brujildos de Antaño"
                          ? "border border-[#C8A24A] bg-gradient-to-r from-[#042f24] via-[#064E3B] to-[#065f46] text-amber-100 shadow-[0_0_14px_rgba(16,185,129,0.52)]"
                          : treasure.categoria === "Monstruos"
                            ? "border border-[#DC143C] bg-gradient-to-r from-[#090406] via-[#5c0000] to-[#8B0000] text-red-100 shadow-[0_0_14px_rgba(220,20,60,0.65)]"
                            : treasure.categoria === "Dinosaurios de Santiago"
                              ? "border border-emerald-400/80 bg-[#052e16] text-emerald-200 shadow-[0_0_12px_rgba(34,197,94,0.45)]"
                              : treasure.categoria === "Bandidos Históricos"
                                ? "border border-red-500/80 bg-[#450a0a] text-red-200 shadow-[0_0_12px_rgba(239,68,68,0.45)]"
                                : treasure.categoria === "Competencias Históricas"
                                  ? "border border-rose-400/75 bg-[#4c0519] text-rose-200 shadow-[0_0_12px_rgba(244,63,94,0.4)]"
                                  : treasure.categoria === "Túnel Patrimonial"
                                    ? "border border-orange-400/75 bg-[#3b1306] text-orange-200 shadow-[0_0_12px_rgba(249,115,22,0.4)]"
                                    : treasure.categoria === "Patrimonial Histórico Embrujado"
                                      ? "border border-amber-400/75 bg-[#2b124c] text-amber-200 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                                      : "bg-slate-800/90 text-slate-300"
              }`}
            >
              <CategoryIcon
                className={`h-3 w-3 ${
                  treasure.categoria === "Saberes, Ciencia y Arte"
                    ? "text-teal-200"
                    : treasure.categoria === "Lugar de Avistamiento Ufológico"
                      ? "text-cyan-200"
                      : treasure.categoria === "Batallas Históricas"
                        ? "text-amber-300"
                        : treasure.categoria === "Tesoros No Encontrados"
                          ? "text-black"
                          : treasure.categoria === "Brujildos de Antaño"
                            ? "text-emerald-300"
                            : treasure.categoria === "Monstruos"
                              ? "text-[#ff4d6d]"
                              : "text-amber-300"
                }`}
              />
              {treasure.categoria}
            </span>
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
              +{treasure.xpRecompensa} XP
            </span>
          </div>

          <h2
            id="treasure-modal-title"
            className="mt-2.5 font-display text-xl font-bold leading-snug text-amber-50 sm:text-2xl"
          >
            {treasure.nombre}
          </h2>
          <p className="mt-1 text-xs font-medium tracking-wide text-amber-200/70">
            {treasure.epoca}
          </p>
        </div>

        <div className="space-y-4 px-5 pb-6 pt-1">
          {/* Multi-Photo Gallery (up to 5 photos for any classification) */}
          <PointPhotoGallery
            treasure={treasure}
            compact={false}
            testIdPrefix="modal"
            onAddPhotos={onAddPhotos}
            onRemovePhoto={onRemovePhoto}
          />

          {/* Research Lupa Award Banner for Bandidos Históricos */}
          {treasure.lupaInvestigacion && (
            <div
              data-testid="bandit-lupa-award"
              className="flex items-center gap-3 rounded-2xl border border-red-500/65 bg-gradient-to-r from-[#450a0a]/95 via-[#280b12]/92 to-[#14121d] p-3 shadow-[0_0_26px_rgba(239,68,68,0.28)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={treasure.lupaInvestigacion.imagenUrl}
                alt={treasure.lupaInvestigacion.nombre}
                className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]"
              />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  <Search className="h-3 w-3 text-red-400" />
                  {isLupaEarned
                    ? "¡Lupa de Investigación Entregada!"
                    : "Premio a la Investigación Histórica"}
                </p>
                <p className="font-display text-xs font-bold leading-snug text-amber-50 sm:text-sm">
                  {treasure.lupaInvestigacion.nombre}
                </p>
                <p className="mt-0.5 text-[11px] text-red-200/85">
                  +{treasure.lupaInvestigacion.xpBonus} XP Bonus · Guardada en tu
                  Vitrina del Grimorio
                </p>
              </div>
              {onInspectLupa && (
                <button
                  type="button"
                  onClick={() => onInspectLupa(treasure)}
                  className="shrink-0 rounded-xl border border-amber-400/55 bg-amber-500/20 px-2.5 py-1.5 text-[10px] font-bold text-amber-200 hover:bg-amber-500/30 cursor-pointer"
                >
                  Ver Lupa
                </button>
              )}
            </div>
          )}

          {/* Bravery Medal Preview Banner for Túnel Patrimonial */}
          {treasure.medallaValentia && !justUnlocked && (
            <div
              data-testid="tunnel-bravery-preview"
              className="flex items-center gap-3 rounded-2xl border border-orange-400/55 bg-gradient-to-r from-[#381407]/90 via-[#24120c]/90 to-[#14121d] p-3 shadow-[0_0_24px_rgba(249,115,22,0.18)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={treasure.medallaValentia.imagenUrl}
                alt={treasure.medallaValentia.nombre}
                className="h-12 w-12 shrink-0 object-contain drop-shadow-[0_0_10px_rgba(251,146,60,0.55)]"
              />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-orange-300">
                  <Shield className="h-3 w-3 text-amber-300" />
                  {isAlreadyUnlocked
                    ? "Medalla de Valentía Obtenida"
                    : "Recompensa por Descubrimiento"}
                </p>
                <p className="font-display text-xs font-bold leading-snug text-amber-50 sm:text-sm">
                  {treasure.medallaValentia.nombre}
                </p>
                <p className="mt-0.5 text-[11px] text-orange-200/80">
                  +{treasure.medallaValentia.xpBonus} XP Bonus al conquistar
                  este túnel patrimonial
                </p>
              </div>
            </div>
          )}

          {/* Celebratory Capture View */}
          {justUnlocked ? (
            <div
              data-testid="capture-success-panel"
              className="space-y-4 py-2 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 text-slate-950 shadow-[0_0_40px_rgba(245,158,11,0.5)]">
                <Award className="h-9 w-9" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                  ¡Crónica Capturada!
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-amber-100">
                  Carta añadida a tu Grimorio
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Has ganado{" "}
                  <span className="font-bold text-amber-300">
                    +{treasure.xpRecompensa} XP
                  </span>{" "}
                  de explorador histórico.
                </p>
              </div>

              {levelUpResult?.leveledUp && (
                <div className="rounded-2xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-3 text-sm font-bold text-emerald-200">
                  ¡Subiste al Nivel {levelUpResult.newLevel}! Tu prestigio como
                  cronista crece.
                </div>
              )}

              <div className="rounded-2xl border border-amber-300/20 bg-[#151b2b] p-4 text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300/80">
                  Extracto Coleccionable
                </p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-amber-50/90">
                  {treasure.historia}
                </p>
              </div>

              {treasure.categoria === "Batallas Históricas" &&
                onInspectHonorMedal && (
                  <button
                    type="button"
                    onClick={() => onInspectHonorMedal(treasure)}
                    data-testid="open-honor-medal-btn"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-gradient-to-r from-[#1E3A8A] via-[#b91c1c] to-amber-500 px-4 py-3 text-sm font-extrabold text-amber-50 shadow-[0_0_26px_rgba(220,38,38,0.55)] cursor-pointer"
                  >
                    <Swords className="h-4 w-4 text-amber-300" />
                    ¡Ver Animación de Batalla y Medalla al Honor!
                  </button>
                )}

              {treasure.categoria === "Tesoros No Encontrados" &&
                onInspectChestMap && (
                  <button
                    type="button"
                    onClick={() => onInspectChestMap(treasure)}
                    data-testid="open-chest-reward-btn"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.55)] cursor-pointer"
                  >
                    <MapIcon className="h-4 w-4" />
                    ¡Abrir Cofre y Recibir Mapa Antiguo!
                  </button>
                )}

              <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onOpenGrimoire}
                  data-testid="go-to-grimoire-btn"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  Ver en Mi Grimorio
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  Seguir Explorando
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* 1. Historia Oficial / Relato Histórico */}
              <section
                data-testid="official-history-box"
                className="rounded-2xl border border-amber-200/20 bg-gradient-to-br from-[#1b1815] via-[#171923] to-[#111624] p-4 shadow-inner"
              >
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300/95">
                  <ScrollText className="h-3.5 w-3.5" />
                  {treasure.categoria === "Saberes, Ciencia y Arte"
                    ? "📜 Biografía y Aportes"
                    : treasure.categoria === "Golpes y Quiebres"
                      ? "🏛️ Crónica Histórica"
                      : treasure.categoria === "Batallas Históricas"
                        ? "⚔️ Crónica de la Batalla"
                        : treasure.leyendasUrbanas
                          ? "📜 Historia Oficial"
                          : "Relato Histórico"}
                </div>
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#f1e7d0]">
                  {treasure.historia}
                </p>
              </section>

              {/* 2a. Datos Anecdóticos (Golpes y Quiebres: Royal Blue + Crimson Red | Batallas Históricas: Prussian Blue + Gold) */}
              {treasure.datosAnecdoticos && (
                <section
                  data-testid="anecdotal-facts-box"
                  className={
                    treasure.categoria === "Golpes y Quiebres"
                      ? "rounded-2xl border-2 border-[#DC2626]/80 bg-gradient-to-br from-[#1D4ED8]/45 via-[#172554]/90 to-[#2b0c12]/90 p-4 shadow-[0_0_24px_rgba(220,38,38,0.28)]"
                      : "rounded-2xl border border-amber-400/65 bg-gradient-to-br from-[#1E3A8A]/75 via-[#172554]/85 to-[#2c0d14]/85 p-4 shadow-[0_0_24px_rgba(30,58,138,0.3)]"
                  }
                >
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                    {treasure.categoria === "Golpes y Quiebres" ? (
                      <Landmark className="h-3.5 w-3.5 text-red-400" />
                    ) : (
                      <Swords className="h-3.5 w-3.5 text-amber-300" />
                    )}
                    {treasure.categoria === "Golpes y Quiebres"
                      ? "📌 Datos Anecdóticos"
                      : "🎖️ Datos Anecdóticos"}
                  </div>
                  <p className="whitespace-pre-line text-xs leading-relaxed text-blue-50/95 sm:text-sm">
                    {treasure.datosAnecdoticos}
                  </p>
                </section>
              )}

              {/* 2. Leyendas Urbanas (Dark Purple + Gold Border) */}
              {treasure.leyendasUrbanas && (
                <section
                  data-testid="urban-legends-box"
                  className="rounded-2xl border border-amber-400/55 bg-gradient-to-br from-[#2a1147] via-[#1b1031] to-[#110d20] p-4 shadow-[0_0_26px_rgba(147,51,234,0.22)]"
                >
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <Ghost className="h-3.5 w-3.5 text-purple-300" />
                    👻 Leyendas Urbanas
                  </div>
                  <p className="whitespace-pre-line text-xs leading-relaxed text-purple-100/95 sm:text-sm">
                    {treasure.leyendasUrbanas}
                  </p>
                </section>
              )}

              {/* 3a. Documento Histórico Callout */}
              {treasure.documentoHistorico && (
                <section
                  data-testid="historical-document-box"
                  className="rounded-2xl border border-[#C8A24A]/80 bg-gradient-to-br from-[#064E3B]/85 via-[#072a23]/92 to-[#0f172a] p-4 shadow-[0_8px_24px_rgba(6,78,59,0.28)]"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                    <ScrollText className="h-3.5 w-3.5 text-[#f3d68a]" />
                    📜 Documento Histórico
                  </div>
                  <p className="font-display text-sm font-bold text-amber-50 sm:text-base">
                    {treasure.documentoHistorico.titulo}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-emerald-300/90">
                    {treasure.documentoHistorico.archivo}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-50/90">
                    {treasure.documentoHistorico.descripcion}
                  </p>
                </section>
              )}

              {/* 3b-multi. Libros Recomendados (multiple books for Golpes y Quiebres) */}
              {treasure.librosRecomendados &&
                treasure.librosRecomendados.length > 0 && (
                  <section
                    data-testid="recommended-books-list-box"
                    className="rounded-2xl border border-[#DC2626]/60 bg-gradient-to-r from-[#172554]/90 via-[#1b1b2f]/95 to-[#2a1118]/90 p-4 shadow-[0_8px_24px_rgba(29,78,216,0.18)]"
                  >
                    <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                      <BookOpen className="h-3.5 w-3.5 text-red-400" />
                      📚 Libros Recomendados
                    </div>
                    <div className="space-y-3">
                      {treasure.librosRecomendados.map((libro) => (
                        <div
                          key={`${libro.titulo}-${libro.autor}`}
                          className="rounded-xl border border-blue-400/25 bg-slate-950/55 p-3"
                        >
                          <p className="font-display text-sm font-bold text-amber-100">
                            {libro.titulo}{" "}
                            <span className="font-sans text-xs font-medium text-blue-200/90">
                              — {libro.autor}
                            </span>
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-200/85">
                            {libro.descripcion}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* 3b. Libro Recomendado Callout */}
              {treasure.libroRecomendado && (
                <section
                  data-testid="recommended-book-box"
                  className="rounded-2xl border border-amber-400/60 bg-gradient-to-r from-[#241438] via-[#211824] to-[#1b1510] p-4 shadow-[0_8px_24px_rgba(245,158,11,0.12)]"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                    <BookOpen className="h-3.5 w-3.5 text-amber-400" />
                    📚 Libro Recomendado
                  </div>
                  <p className="font-display text-sm font-bold text-amber-100 sm:text-base">
                    {treasure.libroRecomendado.titulo}{" "}
                    <span className="font-sans text-xs font-medium text-purple-200/90">
                      — {treasure.libroRecomendado.autor}
                    </span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-amber-50/85">
                    {treasure.libroRecomendado.descripcion}
                  </p>
                </section>
              )}

              {/* 3c. Museo Recomendado Callout */}
              {treasure.museoRecomendado && (
                <section
                  data-testid="recommended-museum-box"
                  className="rounded-2xl border border-emerald-400/60 bg-gradient-to-r from-[#052e16]/90 via-[#0d241c]/90 to-[#0f172a] p-4 shadow-[0_8px_24px_rgba(34,197,94,0.16)]"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                    <Landmark className="h-3.5 w-3.5 text-emerald-400" />
                    {treasure.categoria === "Saberes, Ciencia y Arte"
                      ? "🏛️ Museo, Recinto y Parque Recomendado"
                      : "🏛️ Museo Recomendado para Visitar"}
                  </div>
                  <p className="font-display text-sm font-bold text-emerald-50 sm:text-base">
                    {treasure.museoRecomendado.nombre}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-emerald-300/85">
                    {treasure.museoRecomendado.ubicacion}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-50/85">
                    {treasure.museoRecomendado.descripcion}
                  </p>
                </section>
              )}

              {/* 3c. Fuentes y Memoria Histórica */}
              {treasure.fuentesYMemoria &&
                treasure.fuentesYMemoria.length > 0 && (
                  <section
                    data-testid="sources-memory-box"
                    className="rounded-2xl border border-rose-400/45 bg-gradient-to-br from-[#2b0b18]/85 via-[#181222]/90 to-[#0f1322] p-4"
                  >
                    <div className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-rose-300">
                      <BookOpen className="h-3.5 w-3.5 text-rose-400" />
                      🗂️ Fuentes y Memoria Histórica
                    </div>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-rose-50/90">
                      {treasure.fuentesYMemoria.map((fuente) => (
                        <li key={fuente} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                          <span>{fuente}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

              {/* 3d. Mandatory Patrimonial Legal Note for Tesoros No Encontrados */}
              {(treasure.categoria === "Tesoros No Encontrados" ||
                treasure.notaLegal) && (
                <section
                  data-testid="legal-note-box"
                  className="rounded-2xl border border-amber-300/70 bg-gradient-to-r from-[#2c1c07]/95 via-[#1c1610]/95 to-[#111522] p-4 shadow-[0_8px_24px_rgba(245,158,11,0.18)]"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                    <Scale className="h-4 w-4 text-amber-300" />
                    Nota Legal Patrimonial
                  </div>
                  <p className="text-xs leading-relaxed text-amber-50/95 sm:text-sm">
                    <strong className="font-bold text-amber-200">
                      Nota Legal:
                    </strong>{" "}
                    {treasure.notaLegal ??
                      "En Chile, cualquier objeto arqueológico o histórico hallado en excavaciones pertenece por ley al Estado y está protegido por el Consejo de Monumentos Nacionales."}
                  </p>
                </section>
              )}

              {/* Explorer Clues / Key Facts */}
              {treasure.datosExplorador && treasure.datosExplorador.length > 0 && (
                <section
                  data-testid="explorer-clues-box"
                  className="rounded-2xl border border-purple-400/40 bg-gradient-to-br from-purple-950/50 via-[#151526] to-[#0f1322] p-4"
                >
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Datos del Explorador · Pistas
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-purple-100/95 sm:text-sm">
                    {treasure.datosExplorador.map((dato) => (
                      <li key={dato.etiqueta} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        <span>
                          <strong className="font-bold text-amber-200">
                            {dato.etiqueta}:
                          </strong>{" "}
                          {dato.valor}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Urban Myth / Ghostly Apparitions Callout */}
              {treasure.mitoUrbano && (
                <section
                  data-testid="urban-myth-box"
                  className="rounded-2xl border border-purple-400/45 bg-gradient-to-br from-purple-950/60 via-[#171128] to-[#0f1322] p-4 shadow-[0_0_24px_rgba(168,85,247,0.16)]"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-300">
                    <Ghost className="h-3.5 w-3.5" />
                    Mito Urbano · Apariciones Fantasmagóricas
                  </div>
                  <p className="text-xs leading-relaxed text-purple-100/95 sm:text-sm">
                    {treasure.mitoUrbano}
                  </p>
                </section>
              )}

              {/* Curious Fact Callout */}
              {treasure.datoCurioso && (
                <section
                  data-testid="curious-fact-box"
                  className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Dato Curioso sobre sus Rituales
                  </div>
                  <p className="text-xs leading-relaxed text-amber-100/95 sm:text-sm">
                    {treasure.datoCurioso}
                  </p>
                </section>
              )}

              {/* Either Archive Mode (Already Unlocked) OR Interactive Trivia */}
              {isAlreadyUnlocked ? (
                <section className="space-y-3 rounded-2xl border border-emerald-400/30 bg-emerald-950/25 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Tesoro Coleccionado
                  </div>
                  <p className="text-xs text-slate-300">
                    <span className="font-semibold text-amber-200">
                      Dato clave:
                    </span>{" "}
                    {treasure.opciones[treasure.respuestaCorrecta]}
                  </p>
                  {unlockedDate && (
                    <p className="text-[11px] text-slate-400">
                      Descubierto el{" "}
                      {new Date(unlockedDate).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "long",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  )}
                  {treasure.categoria === "Batallas Históricas" &&
                    onInspectHonorMedal && (
                      <button
                        type="button"
                        onClick={() => onInspectHonorMedal(treasure)}
                        data-testid="view-unlocked-honor-medal-btn"
                        className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/75 bg-gradient-to-r from-[#1E3A8A]/80 to-[#DC2626]/70 px-3.5 py-2 text-xs font-extrabold text-amber-100 hover:brightness-110 cursor-pointer"
                      >
                        <Swords className="h-4 w-4 text-amber-300" />
                        Ver Medalla al Honor y Animación Táctica
                      </button>
                    )}
                  {treasure.categoria === "Tesoros No Encontrados" &&
                    onInspectChestMap && (
                      <button
                        type="button"
                        onClick={() => onInspectChestMap(treasure)}
                        data-testid="view-unlocked-chest-map-btn"
                        className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/70 bg-amber-500/20 px-3.5 py-2 text-xs font-extrabold text-amber-200 hover:bg-amber-500/30 cursor-pointer"
                      >
                        <MapIcon className="h-4 w-4 text-amber-300" />
                        Ver Mapa Antiguo del Posible Entierro
                      </button>
                    )}
                </section>
              ) : (
                <section className="space-y-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      {treasure.leyendasUrbanas
                        ? "🎯 Trivia · Desafío de Desbloqueo"
                        : "Desafío de Desbloqueo"}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold leading-snug text-white sm:text-base">
                      {treasure.preguntaTrivia}
                    </h3>
                  </div>

                  {/* Cooldown Banner if wrong answer */}
                  {cooldownSeconds > 0 && (
                    <div
                      data-testid="trivia-cooldown-banner"
                      className="flex items-center gap-2.5 rounded-xl border border-rose-500/45 bg-rose-950/50 px-3.5 py-2.5 text-xs font-medium text-rose-200"
                    >
                      <Clock className="h-4 w-4 shrink-0 text-rose-400 animate-pulse" />
                      <span>
                        Respuesta incorrecta. Revisa el relato histórico y
                        vuelve a intentarlo en{" "}
                        <strong className="font-bold text-white tabular-nums">
                          {cooldownSeconds}s
                        </strong>
                        .
                      </span>
                    </div>
                  )}

                  {/* 3 Trivia Options */}
                  <div className="space-y-2">
                    {treasure.opciones.map((opcion, index) => {
                      const isWrongSelected =
                        cooldownSeconds > 0 && selectedOption === index;
                      const letter = String.fromCharCode(65 + index);

                      return (
                        <button
                          key={opcion}
                          type="button"
                          disabled={cooldownSeconds > 0}
                          onClick={() => handleAnswer(index)}
                          data-testid={`trivia-option-${index}`}
                          className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all ${
                            isWrongSelected
                              ? "border-rose-500 bg-rose-950/60 text-rose-100"
                              : cooldownSeconds > 0
                                ? "cursor-not-allowed border-slate-800 bg-slate-900/50 text-slate-500"
                                : "cursor-pointer border-slate-700/80 bg-slate-900/90 text-slate-100 hover:border-amber-400/70 hover:bg-slate-800/90 active:scale-[0.99]"
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                              isWrongSelected
                                ? "bg-rose-500 text-white"
                                : "bg-slate-800 text-amber-300"
                            }`}
                          >
                            {isWrongSelected ? (
                              <XCircle className="h-4 w-4" />
                            ) : (
                              letter
                            )}
                          </span>
                          <span className="leading-snug">{opcion}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        {/* Sticky Bottom Close Bar */}
        {!justUnlocked && (
          <div className="sticky bottom-0 z-20 border-t border-white/10 bg-[#0c1220]/95 px-5 py-3 backdrop-blur-md">
            <button
              type="button"
              onClick={onClose}
              data-testid="close-treasure-modal-btn"
              aria-label="Cerrar recuadro"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/90 bg-slate-800/90 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-700 hover:text-white active:scale-[0.99] cursor-pointer"
            >
              <X className="h-4 w-4" />
              Cerrar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
