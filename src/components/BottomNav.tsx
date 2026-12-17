"use client";

import { BookOpen, Compass, ScrollText } from "lucide-react";
import type { ActiveTab } from "@/types/game";

interface BottomNavProps {
  activeTab: ActiveTab;
  unlockedCount: number;
  totalCount: number;
  completedMissionsCount: number;
  totalMissionsCount: number;
  onChangeTab: (tab: ActiveTab) => void;
}

export function BottomNav({
  activeTab,
  unlockedCount,
  totalCount,
  completedMissionsCount,
  totalMissionsCount,
  onChangeTab,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[1000] flex justify-center px-3 pb-4 pt-2 sm:px-4"
    >
      <div className="pointer-events-auto flex w-full max-w-md items-center gap-1.5 rounded-2xl border border-amber-400/25 bg-[#0b101d]/92 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        <button
          type="button"
          onClick={() => onChangeTab("mapa")}
          data-testid="tab-mapa"
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
            activeTab === "mapa"
              ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-[0_4px_18px_rgba(245,158,11,0.4)]"
              : "text-slate-300 hover:bg-slate-800/70 hover:text-amber-100"
          }`}
        >
          <Compass className="h-4 w-4 shrink-0" />
          <span>Mapa</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab("misiones")}
          data-testid="tab-misiones"
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
            activeTab === "misiones"
              ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-[0_4px_18px_rgba(245,158,11,0.4)]"
              : "text-slate-300 hover:bg-slate-800/70 hover:text-amber-100"
          }`}
        >
          <ScrollText className="h-4 w-4 shrink-0" />
          <span>Misiones</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
              activeTab === "misiones"
                ? "bg-slate-950/20 text-slate-950"
                : "bg-purple-500/25 text-purple-200"
            }`}
          >
            {completedMissionsCount}/{totalMissionsCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab("grimorio")}
          data-testid="tab-grimorio"
          className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
            activeTab === "grimorio"
              ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-[0_4px_18px_rgba(245,158,11,0.4)]"
              : "text-slate-300 hover:bg-slate-800/70 hover:text-amber-100"
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span className="truncate">Grimorio</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
              activeTab === "grimorio"
                ? "bg-slate-950/20 text-slate-950"
                : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {unlockedCount}/{totalCount}
          </span>
        </button>
      </div>
    </nav>
  );
}
