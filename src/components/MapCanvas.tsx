"use client";

import dynamic from "next/dynamic";
import { Compass } from "lucide-react";
import type { GameMap3DProps } from "./GameMap3D";

const DynamicGameMap3D = dynamic(() => import("./GameMap3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#070c18] text-amber-200/80 gap-3">
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-amber-500/40 bg-slate-900/90 shadow-[0_0_30px_rgba(245,158,11,0.25)]">
        <Compass className="h-7 w-7 animate-spin text-amber-400" />
      </div>
      <p className="font-display text-sm tracking-widest uppercase text-amber-100/80">
        Renderizando mapa 3D…
      </p>
    </div>
  ),
});

export function MapCanvas(props: GameMap3DProps) {
  return <DynamicGameMap3D {...props} />;
}
