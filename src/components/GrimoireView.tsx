"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Camera,
  Church,
  CircleDollarSign,
  Feather,
  Flame,
  FlaskConical,
  Footprints,
  Ghost,
  Landmark,
  Lock,
  Map as MapIcon,
  MapPin,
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
} from "lucide-react";
import type {
  Coordinates,
  MisionTematica,
  Treasure,
  TreasureCategory,
  TreasureRarity,
} from "@/types/game";
import { calculateDistanceMeters, formatDistance } from "@/lib/geo";
import type { LevelInfo } from "@/lib/progression";
import { MedallaCalderoSvg } from "./MedallaCalderoSvg";

interface GrimoireViewProps {
  treasures: Treasure[];
  misiones: MisionTematica[];
  unlockedIds: string[];
  unlockedAt: Record<string, string>;
  earnedMedals: Record<string, string>;
  userCoords: Coordinates;
  levelInfo: LevelInfo;
  totalXp: number;
  onInspectTreasure: (treasure: Treasure) => void;
  onFocusOnMap: (treasure: Treasure) => void;
  onInspectMedal: (mision: MisionTematica) => void;
  onInspectBraveryMedal: (treasure: Treasure) => void;
  onInspectResearchLupa: (treasure: Treasure) => void;
  onInspectChestMap: (treasure: Treasure) => void;
  onInspectHonorMedal: (treasure: Treasure) => void;
}

type RarityFilter = "Todas" | TreasureRarity;
type CategoryFilter = "Todas" | TreasureCategory;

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

function getUnlockedCardStyle(rareza: TreasureRarity) {
  switch (rareza) {
    case "Legendario":
      return {
        frame:
          "border-amber-400/70 bg-gradient-to-b from-[#2b1f0e] via-[#17141f] to-[#0d1220] shadow-[0_10px_30px_rgba(245,158,11,0.22)] legendary-shimmer",
        badge: "border-amber-400/60 bg-amber-500/20 text-amber-200",
        iconBox: "border-amber-300/60 bg-amber-500/25 text-amber-300",
      };
    case "Raro":
      return {
        frame:
          "border-sky-400/60 bg-gradient-to-b from-[#0e2236] via-[#11192a] to-[#0d1220] shadow-[0_10px_28px_rgba(56,189,248,0.18)]",
        badge: "border-sky-400/55 bg-sky-500/20 text-sky-200",
        iconBox: "border-sky-300/50 bg-sky-500/20 text-sky-300",
      };
    default:
      return {
        frame:
          "border-stone-400/45 bg-gradient-to-b from-[#201d1a] via-[#151822] to-[#0d1220] shadow-[0_8px_24px_rgba(0,0,0,0.45)]",
        badge: "border-stone-400/45 bg-stone-500/20 text-stone-200",
        iconBox: "border-stone-400/45 bg-stone-500/20 text-stone-300",
      };
  }
}

export function GrimoireView({
  treasures,
  misiones,
  unlockedIds,
  unlockedAt,
  earnedMedals,
  userCoords,
  levelInfo,
  totalXp,
  onInspectTreasure,
  onFocusOnMap,
  onInspectMedal,
  onInspectBraveryMedal,
  onInspectResearchLupa,
  onInspectChestMap,
  onInspectHonorMedal,
}: GrimoireViewProps) {
  const [filter, setFilter] = useState<RarityFilter>("Todas");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("Todas");
  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);

  const availableCategories = useMemo(() => {
    const counts = new Map<TreasureCategory, number>();
    for (const t of treasures) {
      counts.set(t.categoria, (counts.get(t.categoria) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [treasures]);

  const tunnelTreasuresWithMedals = useMemo(
    () => treasures.filter((t) => Boolean(t.medallaValentia)),
    [treasures]
  );

  const banditTreasuresWithLupa = useMemo(
    () => treasures.filter((t) => Boolean(t.lupaInvestigacion)),
    [treasures]
  );

  const unfoundTreasures = useMemo(
    () => treasures.filter((t) => t.categoria === "Tesoros No Encontrados"),
    [treasures]
  );

  const historicBattles = useMemo(
    () => treasures.filter((t) => t.categoria === "Batallas Históricas"),
    [treasures]
  );

  const totalMedalsCount =
    misiones.length +
    tunnelTreasuresWithMedals.length +
    banditTreasuresWithLupa.length +
    historicBattles.length;
  const earnedMedalsCount =
    misiones.filter((m) => Boolean(earnedMedals[m.medalla.id])).length +
    tunnelTreasuresWithMedals.filter((t) =>
      Boolean(earnedMedals[t.medallaValentia!.id])
    ).length +
    banditTreasuresWithLupa.filter((t) =>
      Boolean(earnedMedals[t.lupaInvestigacion!.id])
    ).length +
    historicBattles.filter((t) => unlockedSet.has(t.id)).length;

  const filteredTreasures = useMemo(() => {
    return treasures.filter((t) => {
      const matchesRarity = filter === "Todas" || t.rareza === filter;
      const matchesCategory =
        categoryFilter === "Todas" || t.categoria === categoryFilter;
      return matchesRarity && matchesCategory;
    });
  }, [treasures, filter, categoryFilter]);

  const unlockedCount = treasures.filter((t) => unlockedSet.has(t.id)).length;
  const completionPct =
    treasures.length > 0
      ? Math.round((unlockedCount / treasures.length) * 100)
      : 0;

  return (
    <div
      data-testid="grimoire-view"
      className="h-full w-full overflow-y-auto bg-[radial-gradient(ellipse_at_top,_#1a2238_0%,_#090d16_65%)] px-4 pb-28 pt-24 sm:px-6"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Grimoire Header Banner */}
        <header className="rounded-3xl border border-amber-400/25 bg-[#0e1526]/90 p-5 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/50 bg-amber-500/15 text-amber-300">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400/85">
                  Colección Urbana
                </p>
                <h1 className="font-display text-2xl font-bold text-amber-50">
                  Mi Grimorio Histórico
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-right">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Rango actual
                </p>
                <p className="font-display text-xs font-bold text-amber-200">
                  Nv.{levelInfo.nivel} · {totalXp} XP
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-950/40 px-3.5 py-2 text-right">
                <p className="text-[10px] uppercase tracking-wider text-emerald-300/70">
                  Completado
                </p>
                <p className="font-display text-sm font-bold text-emerald-300">
                  {unlockedCount}/{treasures.length} ({completionPct}%)
                </p>
              </div>
            </div>
          </div>

          {/* Collection Progress Bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>

          {/* Rarity Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {(["Todas", "Común", "Raro", "Legendario"] as RarityFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    filter === tab
                      ? "bg-amber-400 text-slate-950 shadow-sm"
                      : "border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-amber-400/40 hover:text-amber-100"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {/* Classification / Category Filter Pills */}
          <div
            data-testid="grimoire-category-filters"
            className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2.5"
          >
            <button
              type="button"
              onClick={() => setCategoryFilter("Todas")}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                categoryFilter === "Todas"
                  ? "bg-sky-400/90 text-slate-950 shadow-sm"
                  : "border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-sky-100"
              }`}
            >
              Todas las clasificaciones
            </button>
            {availableCategories.map(([cat, count]) => {
              const Icon = getCategoryIcon(cat);
              const isSelected = categoryFilter === cat;
              const isComp = cat === "Competencias Históricas";
              const isBandit = cat === "Bandidos Históricos";
              const isMonster = cat === "Monstruos";
              const isWitch = cat === "Brujildos de Antaño";
              const isUnfound = cat === "Tesoros No Encontrados";
              const isBattle = cat === "Batallas Históricas";
              const isUfo = cat === "Lugar de Avistamiento Ufológico";
              const isSaberes = cat === "Saberes, Ciencia y Arte";
              const isDino = cat === "Dinosaurios de Santiago";
              return (
                <button
                  key={cat}
                  type="button"
                  data-testid={`grimoire-cat-${cat}`}
                  onClick={() => setCategoryFilter(cat)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? isSaberes
                        ? "border border-amber-400 bg-gradient-to-r from-[#1D4ED8] via-[#1e40af] to-[#0D9488] font-bold text-amber-50 shadow-[0_0_18px_rgba(13,148,136,0.68)]"
                        : isUfo
                          ? "border border-cyan-300 bg-gradient-to-r from-[#083344] via-[#0e7490] to-[#06b6d4] font-bold text-cyan-50 shadow-[0_0_18px_rgba(34,211,238,0.72)]"
                          : isBattle
                            ? "border border-amber-400 bg-gradient-to-r from-[#1E3A8A] via-[#7f1d1d] to-[#DC2626] font-bold text-amber-50 shadow-[0_0_16px_rgba(220,38,38,0.65)]"
                            : isUnfound
                              ? "border border-amber-400 bg-white font-extrabold text-black shadow-[0_0_16px_rgba(255,255,255,0.65)]"
                              : isWitch
                                ? "border border-[#C8A24A] bg-gradient-to-r from-[#042f24] via-[#064E3B] to-[#065f46] text-amber-100 shadow-[0_0_16px_rgba(16,185,129,0.62)]"
                                : isMonster
                                  ? "border border-[#DC143C] bg-gradient-to-r from-[#090406] via-[#6b0000] to-[#8B0000] text-red-50 shadow-[0_0_16px_rgba(220,20,60,0.75)]"
                                  : isDino
                                    ? "bg-emerald-500 text-slate-950 shadow-[0_0_14px_rgba(34,197,94,0.55)]"
                                    : isBandit
                                      ? "bg-red-600 text-white shadow-[0_0_14px_rgba(239,68,68,0.55)]"
                                      : isComp
                                        ? "bg-rose-500 text-white shadow-[0_0_14px_rgba(244,63,94,0.45)]"
                                        : "bg-sky-400/90 text-slate-950 shadow-sm"
                      : isSaberes
                        ? "border border-amber-400/80 bg-[#1D4ED8]/80 text-amber-50 hover:bg-[#0D9488]/80 hover:border-amber-300"
                        : isUfo
                          ? "border border-cyan-400/80 bg-[#083344]/85 text-cyan-100 hover:bg-[#0e7490]/80 hover:border-cyan-200"
                          : isBattle
                            ? "border border-amber-400/80 bg-[#1E3A8A]/85 text-amber-100 hover:bg-[#DC2626]/75 hover:border-amber-300"
                            : isUnfound
                              ? "border border-white/80 bg-white/90 font-bold text-black hover:bg-white hover:border-amber-300"
                              : isWitch
                                ? "border border-[#C8A24A]/85 bg-[#064E3B]/85 text-amber-100 hover:bg-[#065f46] hover:border-[#f3d68a]"
                                : isMonster
                                  ? "border border-[#DC143C]/85 bg-[#090406]/95 text-red-200 hover:bg-[#8B0000]/45 hover:border-[#DC143C]"
                                  : isDino
                                    ? "border border-emerald-400/65 bg-emerald-950/60 text-emerald-200 hover:border-emerald-300"
                                    : isBandit
                                      ? "border border-red-500/65 bg-red-950/60 text-red-200 hover:border-red-400"
                                      : isComp
                                        ? "border border-rose-400/55 bg-rose-950/50 text-rose-200 hover:border-rose-300"
                                        : "border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-amber-400/40 hover:text-amber-100"
                  }`}
                >
                  <Icon
                    className={`h-3 w-3 shrink-0 ${
                      isSaberes
                        ? "text-teal-200"
                        : isUfo
                          ? "text-cyan-200"
                          : isBattle
                            ? "text-amber-300"
                            : isUnfound
                              ? "text-black"
                              : isWitch
                                ? "text-emerald-300"
                                : isMonster
                                  ? "text-[#ff4d6d]"
                                  : ""
                    }`}
                  />
                  <span>{cat}</span>
                  <span className="opacity-75 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Vitrina de Medallas Obtenidas */}
        {totalMedalsCount > 0 && (
          <section
            data-testid="medals-showcase"
            className="rounded-3xl border border-amber-400/35 bg-gradient-to-br from-[#1f1235]/90 via-[#111626]/95 to-[#0b101d]/95 p-4 shadow-2xl sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-300" />
                <h2 className="font-display text-sm font-bold tracking-wide text-amber-100 sm:text-base">
                  Vitrina de Medallas Obtenidas
                </h2>
              </div>
              <span
                data-testid="medals-earned-count"
                className="rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 tabular-nums"
              >
                {earnedMedalsCount}/{totalMedalsCount}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {misiones.map((mision) => {
                const isEarned = Boolean(earnedMedals[mision.medalla.id]);
                const donePoints = mision.puntosRequeridosIds.filter((id) =>
                  unlockedSet.has(id)
                ).length;

                return (
                  <button
                    key={mision.id}
                    type="button"
                    data-testid={`grimoire-medal-${mision.id}`}
                    onClick={() => onInspectMedal(mision)}
                    className={`flex items-center gap-3.5 rounded-2xl border p-3 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${
                      isEarned
                        ? "border-amber-400/65 bg-gradient-to-r from-[#2c154a]/80 via-[#1b162d]/90 to-[#111626] shadow-[0_8px_24px_rgba(251,191,36,0.16)]"
                        : "border-slate-800 bg-slate-950/75 opacity-80 hover:border-slate-700"
                    }`}
                  >
                    {mision.medalla.icono === "alchemical-cauldron" ? (
                      <MedallaCalderoSvg
                        className={`h-14 w-14 shrink-0 ${
                          isEarned
                            ? "drop-shadow-[0_0_12px_rgba(16,185,129,0.65)]"
                            : "opacity-35 grayscale"
                        }`}
                      />
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={mision.medalla.imagenUrl}
                        alt={mision.medalla.nombre}
                        className={`h-14 w-14 shrink-0 object-contain ${
                          isEarned
                            ? "drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]"
                            : "opacity-30 grayscale"
                        }`}
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300/85">
                        {isEarned
                          ? "Medalla Desbloqueada"
                          : `En progreso · ${donePoints}/${mision.puntosRequeridosIds.length}`}
                      </p>
                      <h3 className="line-clamp-2 font-display text-xs font-bold leading-snug text-amber-50 sm:text-sm">
                        {mision.medalla.nombre}
                      </h3>
                      <p className="mt-0.5 truncate text-[11px] text-slate-400">
                        {mision.titulo} · +{mision.xpBonus} XP
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Individual Bravery Medals for Heritage Tunnels */}
            {tunnelTreasuresWithMedals.length > 0 && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-orange-400" />
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-orange-200">
                      Medallas de Valentía · Túneles Patrimoniales
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold text-orange-300/90 tabular-nums">
                    {
                      tunnelTreasuresWithMedals.filter((t) =>
                        Boolean(earnedMedals[t.medallaValentia!.id])
                      ).length
                    }
                    /{tunnelTreasuresWithMedals.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {tunnelTreasuresWithMedals.map((tunnel) => {
                    const medal = tunnel.medallaValentia!;
                    const isEarned = Boolean(earnedMedals[medal.id]);

                    return (
                      <button
                        key={medal.id}
                        type="button"
                        data-testid={`grimoire-bravery-medal-${tunnel.id}`}
                        onClick={() => onInspectBraveryMedal(tunnel)}
                        className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${
                          isEarned
                            ? "border-orange-400/70 bg-gradient-to-r from-[#3f1407]/85 via-[#24120c]/90 to-[#12121f] shadow-[0_8px_22px_rgba(249,115,22,0.2)]"
                            : "border-slate-800 bg-slate-950/75 opacity-75 hover:border-orange-400/40"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={medal.imagenUrl}
                          alt={medal.nombre}
                          className={`h-12 w-12 shrink-0 object-contain ${
                            isEarned
                              ? "drop-shadow-[0_0_10px_rgba(249,115,22,0.6)]"
                              : "opacity-30 grayscale"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-extrabold uppercase tracking-wider text-orange-300/90">
                            {isEarned ? "Valentía Obtenida" : "Por Descubrir"}
                          </p>
                          <h4 className="line-clamp-2 font-display text-xs font-bold leading-tight text-amber-50">
                            {tunnel.nombre}
                          </h4>
                          <p className="mt-0.5 text-[10px] text-orange-200/75">
                            +{medal.xpBonus} XP Bonus
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Historical Research Lupas for Bandidos Históricos */}
            {banditTreasuresWithLupa.length > 0 && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Search className="h-3.5 w-3.5 text-red-400" />
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-red-200">
                      Lupas de Investigación Histórica · Bandidos Históricos
                    </h3>
                  </div>
                  <span
                    data-testid="lupas-earned-count"
                    className="text-[11px] font-bold text-red-300/90 tabular-nums"
                  >
                    {
                      banditTreasuresWithLupa.filter((t) =>
                        Boolean(earnedMedals[t.lupaInvestigacion!.id])
                      ).length
                    }
                    /{banditTreasuresWithLupa.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {banditTreasuresWithLupa.map((bandit) => {
                    const lupa = bandit.lupaInvestigacion!;
                    const isEarned = Boolean(earnedMedals[lupa.id]);

                    return (
                      <button
                        key={lupa.id}
                        type="button"
                        data-testid={`grimoire-lupa-${bandit.id}`}
                        onClick={() => onInspectResearchLupa(bandit)}
                        className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${
                          isEarned
                            ? "border-red-500/75 bg-gradient-to-r from-[#450a0a]/85 via-[#280b12]/90 to-[#12121f] shadow-[0_8px_22px_rgba(239,68,68,0.24)]"
                            : "border-slate-800 bg-slate-950/75 opacity-75 hover:border-red-500/45"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={lupa.imagenUrl}
                          alt={lupa.nombre}
                          className={`h-12 w-12 shrink-0 object-contain ${
                            isEarned
                              ? "drop-shadow-[0_0_10px_rgba(239,68,68,0.65)]"
                              : "opacity-30 grayscale"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-extrabold uppercase tracking-wider text-red-300/90">
                            {isEarned ? "Lupa Obtenida" : "Por Investigar"}
                          </p>
                          <h4 className="line-clamp-2 font-display text-xs font-bold leading-tight text-amber-50">
                            {bandit.nombre}
                          </h4>
                          <p className="mt-0.5 text-[10px] text-amber-200/80">
                            +{lupa.xpBonus} XP Bonus
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {/* Honor Medals Showcase for Batallas Históricas */}
            {historicBattles.length > 0 && (
              <div
                data-testid="honor-medals-vault"
                className="mt-4 border-t border-white/10 pt-4"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Swords className="h-3.5 w-3.5 text-amber-300" />
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-amber-200">
                      Medallas al Honor · Batallas Históricas
                    </h3>
                  </div>
                  <span
                    data-testid="honor-medals-earned-count"
                    className="text-[11px] font-bold text-amber-300/90 tabular-nums"
                  >
                    {historicBattles.filter((t) => unlockedSet.has(t.id)).length}
                    /{historicBattles.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {historicBattles.map((battle) => {
                    const isEarned = unlockedSet.has(battle.id);
                    return (
                      <button
                        key={battle.id}
                        type="button"
                        data-testid={`grimoire-honor-medal-${battle.id}`}
                        onClick={() =>
                          isEarned
                            ? onInspectHonorMedal(battle)
                            : onFocusOnMap(battle)
                        }
                        className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${
                          isEarned
                            ? "border-amber-400/80 bg-gradient-to-r from-[#1E3A8A]/85 via-[#3b1526]/90 to-[#7f1d1d]/80 shadow-[0_8px_22px_rgba(220,38,38,0.28)]"
                            : "border-slate-800 bg-slate-950/75 opacity-75 hover:border-amber-400/45"
                        }`}
                      >
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                            isEarned
                              ? "border-amber-300 bg-gradient-to-br from-[#1E3A8A] to-[#DC2626] text-amber-200 shadow-lg"
                              : "border-slate-700 bg-slate-900 text-slate-500"
                          }`}
                        >
                          {isEarned ? (
                            <Swords className="h-6 w-6 text-amber-300" />
                          ) : (
                            <Lock className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-extrabold uppercase tracking-wider text-amber-300/90">
                            {isEarned
                              ? "Medalla al Honor · Ver Animación"
                              : "Batalla por Conquistar"}
                          </p>
                          <h4 className="line-clamp-2 font-display text-xs font-bold leading-tight text-amber-50">
                            {battle.medallaHonor ?? battle.nombre}
                          </h4>
                          <p className="mt-0.5 truncate text-[10px] text-blue-200/80">
                            {battle.nombre}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Saved Ancient Treasure Maps Vault for Tesoros No Encontrados */}
            {unfoundTreasures.length > 0 && (
              <div
                data-testid="treasure-maps-vault"
                className="mt-4 border-t border-white/10 pt-4"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <MapIcon className="h-3.5 w-3.5 text-amber-300" />
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-amber-200">
                      Mapas Antiguos de Entierros · Cofres del Tesoro
                    </h3>
                  </div>
                  <span
                    data-testid="treasure-maps-earned-count"
                    className="text-[11px] font-bold text-amber-300/90 tabular-nums"
                  >
                    {
                      unfoundTreasures.filter((t) => unlockedSet.has(t.id))
                        .length
                    }
                    /{unfoundTreasures.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {unfoundTreasures.map((burial) => {
                    const isEarned = unlockedSet.has(burial.id);
                    return (
                      <button
                        key={burial.id}
                        type="button"
                        data-testid={`grimoire-treasure-map-${burial.id}`}
                        onClick={() =>
                          isEarned
                            ? onInspectChestMap(burial)
                            : onFocusOnMap(burial)
                        }
                        className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${
                          isEarned
                            ? "border-amber-400/75 bg-gradient-to-r from-[#3a250d]/90 via-[#24180c]/92 to-[#12121a] shadow-[0_8px_22px_rgba(245,158,11,0.22)]"
                            : "border-slate-800 bg-slate-950/75 opacity-75 hover:border-white/40"
                        }`}
                      >
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                            isEarned
                              ? "border-amber-400/70 bg-[#e6cb94] text-[#dc2626] shadow-inner"
                              : "border-slate-700 bg-slate-900 text-slate-500"
                          }`}
                        >
                          {isEarned ? (
                            <span className="font-display text-xl font-black leading-none">
                              ✕
                            </span>
                          ) : (
                            <Lock className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-extrabold uppercase tracking-wider text-amber-300/90">
                            {isEarned
                              ? "Mapa del Cofre Guardado · Ver Pergamino"
                              : "Cofre Sellado · Buscar Mancha Blanca ($)"}
                          </p>
                          <h4 className="line-clamp-2 font-display text-xs font-bold leading-tight text-amber-50">
                            {burial.nombre}
                          </h4>
                          <p className="mt-0.5 truncate text-[10px] text-amber-200/75">
                            {burial.ubicacionCorta ?? burial.epoca}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Collectible Cards Grid */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTreasures.map((treasure) => {
            const isUnlocked = unlockedSet.has(treasure.id);
            const distance = calculateDistanceMeters(userCoords, {
              lat: treasure.lat,
              lng: treasure.lng,
            });
            const CategoryIcon = getCategoryIcon(treasure.categoria);

            if (isUnlocked) {
              const isMonsterCard = treasure.categoria === "Monstruos";
              const isWitchCard = treasure.categoria === "Brujildos de Antaño";
              const isBattleCard = treasure.categoria === "Batallas Históricas";
              const isUfoCard =
                treasure.categoria === "Lugar de Avistamiento Ufológico";
              const isSaberesCard =
                treasure.categoria === "Saberes, Ciencia y Arte";
              const baseStyle = getUnlockedCardStyle(treasure.rareza);
              const style = isSaberesCard
                ? {
                    frame:
                      "border-amber-400/85 bg-gradient-to-b from-[#1D4ED8] via-[#172554] to-[#0c353a] shadow-[0_10px_32px_rgba(13,148,136,0.34)] legendary-shimmer",
                    badge:
                      "border-amber-400 bg-gradient-to-r from-[#1D4ED8] to-[#0D9488] text-amber-50",
                    iconBox:
                      "border-amber-300/85 bg-gradient-to-br from-[#1D4ED8] to-[#0D9488] text-teal-100",
                  }
                : isUfoCard
                ? {
                    frame:
                      "border-cyan-300/85 bg-gradient-to-b from-[#083344] via-[#0c1c36] to-[#050c1a] shadow-[0_10px_32px_rgba(34,211,238,0.36)] legendary-shimmer",
                    badge:
                      "border-cyan-300 bg-cyan-500/25 text-cyan-100",
                    iconBox:
                      "border-cyan-300/85 bg-gradient-to-br from-[#083344] to-[#0e7490] text-cyan-200",
                  }
                : isBattleCard
                ? {
                    frame:
                      "border-amber-400/85 bg-gradient-to-b from-[#1E3A8A] via-[#1b1b3a] to-[#3f0e16] shadow-[0_10px_32px_rgba(220,38,38,0.34)] legendary-shimmer",
                    badge:
                      "border-amber-400 bg-gradient-to-r from-[#1E3A8A] to-[#DC2626] text-amber-50",
                    iconBox:
                      "border-amber-300/85 bg-gradient-to-br from-[#1E3A8A] to-[#DC2626] text-amber-200",
                  }
                : isWitchCard
                ? {
                    frame:
                      "border-[#C8A24A]/85 bg-gradient-to-b from-[#064E3B] via-[#072920] to-[#061411] shadow-[0_10px_32px_rgba(16,185,129,0.34)] legendary-shimmer",
                    badge:
                      "border-[#C8A24A] bg-[#064E3B]/90 text-amber-100",
                    iconBox:
                      "border-[#C8A24A]/85 bg-gradient-to-br from-[#064E3B] to-[#042f24] text-emerald-300",
                  }
                : isMonsterCard
                  ? {
                      frame:
                        "border-[#DC143C]/85 bg-gradient-to-b from-[#090406] via-[#2b0509] to-[#120408] shadow-[0_10px_32px_rgba(139,0,0,0.45)] legendary-shimmer",
                      badge:
                        "border-[#DC143C] bg-[#8B0000]/45 text-red-100",
                      iconBox:
                        "border-[#DC143C]/80 bg-gradient-to-br from-[#090406] to-[#8B0000] text-[#ff4d6d]",
                    }
                  : baseStyle;
              return (
                <article
                  key={treasure.id}
                  data-testid={`grimoire-card-unlocked-${treasure.id}`}
                  onClick={() => onInspectTreasure(treasure)}
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-4 transition-transform hover:-translate-y-1 ${style.frame}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${style.badge}`}
                      >
                        <Sparkles className="h-3 w-3" />
                        {treasure.rareza}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-300">
                        <Trophy className="h-3.5 w-3.5" />+
                        {treasure.xpRecompensa} XP
                      </span>
                    </div>

                    {treasure.imagenUrl && (
                      <div className="relative mt-3 overflow-hidden rounded-2xl border border-amber-400/35">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={treasure.imagenUrl}
                          alt={treasure.nombre}
                          className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {treasure.imagenesUsuario &&
                          treasure.imagenesUsuario.length > 0 && (
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-amber-300/50 bg-slate-950/85 px-2 py-0.5 text-[10px] font-bold text-amber-200 backdrop-blur-sm tabular-nums">
                              <Camera className="h-3 w-3" />
                              {treasure.imagenesUsuario.length}/5
                            </span>
                          )}
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${style.iconBox}`}
                      >
                        <CategoryIcon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-amber-200/70">
                          {treasure.epoca}
                        </p>
                        <h2 className="font-display text-base font-bold leading-snug text-amber-50 group-hover:text-amber-200">
                          {treasure.nombre}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-300/90">
                      {treasure.descripcionCorta ?? treasure.historia}
                    </p>

                    {treasure.datosExplorador &&
                      treasure.datosExplorador.length > 0 && (
                        <div className="mt-2 space-y-1 rounded-xl border border-purple-400/30 bg-purple-500/10 px-2.5 py-2 text-[11px] leading-snug text-purple-100/90">
                          {treasure.datosExplorador.map((dato) => (
                            <p key={dato.etiqueta} className="line-clamp-2">
                              <strong className="font-bold text-amber-200">
                                {dato.etiqueta}:
                              </strong>{" "}
                              {dato.valor}
                            </p>
                          ))}
                        </div>
                      )}

                    {treasure.categoria === "Batallas Históricas" && (
                      <button
                        type="button"
                        onClick={(ev) => {
                          ev.stopPropagation();
                          onInspectHonorMedal(treasure);
                        }}
                        data-testid={`grimoire-card-honor-btn-${treasure.id}`}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-amber-400/75 bg-gradient-to-r from-[#1E3A8A]/85 to-[#DC2626]/75 px-2.5 py-1 text-[11px] font-bold text-amber-100 hover:brightness-110 cursor-pointer"
                      >
                        <Swords className="h-3.5 w-3.5 text-amber-300" />
                        Ver Medalla al Honor y Batalla
                      </button>
                    )}

                    {treasure.categoria === "Tesoros No Encontrados" && (
                      <button
                        type="button"
                        onClick={(ev) => {
                          ev.stopPropagation();
                          onInspectChestMap(treasure);
                        }}
                        data-testid={`grimoire-card-map-btn-${treasure.id}`}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-amber-400/70 bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/30 cursor-pointer"
                      >
                        <MapIcon className="h-3.5 w-3.5 text-amber-300" />
                        Ver Mapa Antiguo del Cofre
                      </button>
                    )}

                    {treasure.medallaValentia && (
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-orange-400/50 bg-orange-950/55 px-2.5 py-1 text-[11px] font-bold text-orange-200">
                        <Shield className="h-3.5 w-3.5 text-amber-300" />
                        {treasure.medallaValentia.nombre}
                      </p>
                    )}

                    {treasure.lupaInvestigacion && (
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-red-500/55 bg-red-950/60 px-2.5 py-1 text-[11px] font-bold text-red-200">
                        <Search className="h-3.5 w-3.5 text-amber-300" />
                        {treasure.lupaInvestigacion.nombre}
                      </p>
                    )}

                    {treasure.museoRecomendado && (
                      <p className="mt-2 line-clamp-2 rounded-xl border border-emerald-400/45 bg-emerald-950/55 px-2.5 py-1.5 text-[11px] leading-snug text-emerald-100/90">
                        <strong className="font-bold text-emerald-300">
                          🏛️ Museo:
                        </strong>{" "}
                        {treasure.museoRecomendado.nombre}
                      </p>
                    )}

                    {treasure.libroRecomendado && (
                      <p className="mt-2 line-clamp-2 rounded-xl border border-amber-400/45 bg-[#241038]/85 px-2.5 py-1.5 text-[11px] leading-snug text-amber-100/90">
                        <strong className="font-bold text-amber-300">
                          📚 Libro:
                        </strong>{" "}
                        {treasure.libroRecomendado.titulo} (
                        {treasure.libroRecomendado.autor})
                      </p>
                    )}

                    {treasure.mitoUrbano && (
                      <p className="mt-2 line-clamp-2 rounded-xl border border-purple-400/35 bg-purple-500/15 px-2.5 py-1.5 text-[11px] leading-snug text-purple-200/90">
                        <strong className="font-bold text-purple-300">
                          Mito urbano:
                        </strong>{" "}
                        {treasure.mitoUrbano}
                      </p>
                    )}

                    {treasure.leyendaLocal && (
                      <p className="mt-2 line-clamp-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] leading-snug text-emerald-200/90">
                        <strong className="font-bold text-emerald-300">
                          Leyenda local:
                        </strong>{" "}
                        {treasure.leyendaLocal}
                      </p>
                    )}

                    {treasure.datoCurioso && (
                      <p className="mt-2 line-clamp-2 rounded-xl border border-amber-400/25 bg-amber-500/10 px-2.5 py-1.5 text-[11px] leading-snug text-amber-200/90">
                        <strong className="font-bold text-amber-300">
                          Dato curioso:
                        </strong>{" "}
                        {treasure.datoCurioso}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px]">
                    <span className="font-semibold text-emerald-300">
                      Desbloqueada
                      {unlockedAt[treasure.id]
                        ? ` · ${new Date(unlockedAt[treasure.id]).toLocaleDateString("es-ES", { day: "2-digit", month: "short" })}`
                        : ""}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(ev) => {
                          ev.stopPropagation();
                          onFocusOnMap(treasure);
                        }}
                        className="rounded-lg border border-slate-700 bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-slate-200 hover:border-amber-400/60 hover:text-amber-200 cursor-pointer"
                      >
                        Ver en Mapa
                      </button>
                      <span className="font-bold text-amber-300 group-hover:underline">
                        Leer →
                      </span>
                    </div>
                  </div>
                </article>
              );
            }

            // Locked Dark Silhouette Card
            const isMonsterLocked = treasure.categoria === "Monstruos";
            const isWitchLocked = treasure.categoria === "Brujildos de Antaño";
            return (
              <article
                key={treasure.id}
                data-testid={`grimoire-card-locked-${treasure.id}`}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-4 shadow-inner ${
                  isWitchLocked
                    ? "border-[#C8A24A]/65 bg-gradient-to-b from-[#064E3B]/75 via-[#07231c] to-[#05120f] text-emerald-100/80"
                    : isMonsterLocked
                      ? "border-[#DC143C]/55 bg-gradient-to-b from-[#090406] via-[#180408] to-[#0a0406] text-red-200/75"
                      : "border-slate-800/90 bg-[#0c101b]/95 text-slate-500"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-slate-800 bg-slate-900/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {treasure.rareza}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isWitchLocked
                          ? "border border-[#C8A24A]/80 bg-[#064E3B] text-amber-100"
                          : isMonsterLocked
                            ? "border border-[#DC143C]/75 bg-[#8B0000]/40 text-red-200"
                            : "bg-slate-900 text-slate-500"
                      }`}
                    >
                      {treasure.categoria}
                    </span>
                  </div>

                  {/* Mysterious Silhouette Emblem */}
                  <div className="my-5 flex flex-col items-center justify-center py-2">
                    <div
                      className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border shadow-inner ${
                        isWitchLocked
                          ? "border-[#C8A24A]/70 bg-[#042f24] text-emerald-300"
                          : isMonsterLocked
                            ? "border-[#DC143C]/65 bg-[#090406] text-[#8B0000]"
                            : "border-slate-800 bg-slate-950/90 text-slate-700"
                      }`}
                    >
                      <CategoryIcon className="h-9 w-9 opacity-35" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Lock
                          className={`h-5 w-5 ${
                            isWitchLocked
                              ? "text-[#f3d68a]"
                              : isMonsterLocked
                                ? "text-[#DC143C]"
                                : "text-slate-400"
                          }`}
                        />
                      </div>
                    </div>
                    <h2 className="mt-3 text-center font-display text-sm font-bold tracking-wider text-slate-300">
                      {treasure.esHitoReal
                        ? treasure.nombre
                        : "Reliquia Sin Descubrir"}
                    </h2>
                    <p className="mt-1 text-center text-xs text-slate-500">
                      Acércate a menos de 40m en el mapa para revelar su
                      historia.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-400 tabular-nums">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />A{" "}
                    {formatDistance(distance)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onFocusOnMap(treasure)}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-amber-300/90 hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
                  >
                    Buscar en Mapa
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* Legal & Privacy Footer Link for Google Play / PWA transparency */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-amber-400/15 pt-4 text-xs text-slate-400">
          <span>Crónicas y Misterios de Santiago · Datos guardados localmente</span>
          <Link
            href="/privacidad"
            data-testid="grimoire-privacy-link"
            className="inline-flex items-center gap-1.5 font-semibold text-amber-300/90 underline decoration-amber-400/40 underline-offset-4 hover:text-amber-200"
          >
            <Shield className="h-3.5 w-3.5" />
            Política de Privacidad
          </Link>
        </footer>
      </div>
    </div>
  );
}
