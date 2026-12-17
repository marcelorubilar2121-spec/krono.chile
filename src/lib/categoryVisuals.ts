import type { TreasureCategory } from "@/types/game";

export interface CategoryVisual {
  dotColor: string;
  dotBorder: string;
  dotGlow: string;
  fallbackPhoto: string;
}

export const CATEGORY_VISUALS: Record<TreasureCategory, CategoryVisual> = {
  "Bandidos Históricos": {
    dotColor: "#ef4444",
    dotBorder: "#fecaca",
    dotGlow: "rgba(239, 68, 68, 0.85)",
    fallbackPhoto: "/images/foto-bandidos-historicos.svg",
  },
  "Dinosaurios de Santiago": {
    dotColor: "#22c55e",
    dotBorder: "#bbf7d0",
    dotGlow: "rgba(34, 197, 94, 0.9)",
    fallbackPhoto: "/images/foto-dinosaurios-santiago.svg",
  },
  Monstruos: {
    dotColor: "#8B0000",
    dotBorder: "#DC143C",
    dotGlow: "rgba(139, 0, 0, 0.95)",
    fallbackPhoto: "/images/foto-monstruos-santiago.svg",
  },
  "Brujildos de Antaño": {
    dotColor: "#10b981",
    dotBorder: "#f3d68a",
    dotGlow: "rgba(52, 211, 153, 0.98)",
    fallbackPhoto: "/images/foto-brujildos-antano.svg",
  },
  "Tesoros No Encontrados": {
    dotColor: "#ffffff",
    dotBorder: "#000000",
    dotGlow: "rgba(255, 255, 255, 0.96)",
    fallbackPhoto: "/images/foto-tesoro-no-encontrado.svg",
  },
  "Batallas Históricas": {
    dotColor: "#1E3A8A",
    dotBorder: "#FBBF24",
    dotGlow: "rgba(220, 38, 38, 0.92)",
    fallbackPhoto: "/images/foto-batallas-historicas.svg",
  },
  "Lugar de Avistamiento Ufológico": {
    dotColor: "#22d3ee",
    dotBorder: "#a5f3fc",
    dotGlow: "rgba(34, 211, 238, 0.95)",
    fallbackPhoto: "/images/foto-ovnis-el-yeso.svg",
  },
  "Saberes, Ciencia y Arte": {
    dotColor: "#1D4ED8",
    dotBorder: "#FBBF24",
    dotGlow: "rgba(13, 148, 136, 0.95)",
    fallbackPhoto: "/images/foto-saberes-ciencia-arte.svg",
  },
  "Fauna Silvestre de Santiago": {
    dotColor: "#b45309",
    dotBorder: "#fde68a",
    dotGlow: "rgba(217, 119, 6, 0.92)",
    fallbackPhoto: "/images/fauna/puma-chileno-1898.jpg",
  },
  "Golpes y Quiebres": {
    dotColor: "#1D4ED8",
    dotBorder: "#DC2626",
    dotGlow: "rgba(220, 38, 38, 0.88)",
    fallbackPhoto: "/images/foto-golpes-quiebres.svg",
  },
  "Competencias Históricas": {
    dotColor: "#f43f5e",
    dotBorder: "#fecdd3",
    dotGlow: "rgba(244, 63, 94, 0.82)",
    fallbackPhoto: "/images/foto-competencias-historicas.svg",
  },
  "Túnel Patrimonial": {
    dotColor: "#f97316",
    dotBorder: "#fed7aa",
    dotGlow: "rgba(249, 115, 22, 0.82)",
    fallbackPhoto: "/images/foto-tunel-patrimonial.svg",
  },
  "Patrimonial Histórico Embrujado": {
    dotColor: "#a855f7",
    dotBorder: "#e9d5ff",
    dotGlow: "rgba(168, 85, 247, 0.84)",
    fallbackPhoto: "/images/foto-casona-embrujada.svg",
  },
  "Mitos y Leyendas": {
    dotColor: "#c084fc",
    dotBorder: "#f3e8ff",
    dotGlow: "rgba(192, 132, 252, 0.8)",
    fallbackPhoto: "/images/foto-casona-embrujada.svg",
  },
  "Mito Rural / Memoria Histórica": {
    dotColor: "#8b5cf6",
    dotBorder: "#ddd6fe",
    dotGlow: "rgba(139, 92, 246, 0.8)",
    fallbackPhoto: "/images/foto-casona-embrujada.svg",
  },
  "Árbol Legendario": {
    dotColor: "#10b981",
    dotBorder: "#a7f3d0",
    dotGlow: "rgba(16, 185, 129, 0.84)",
    fallbackPhoto: "/images/palma-los-copihues.svg",
  },
  Iglesia: {
    dotColor: "#38bdf8",
    dotBorder: "#bae6fd",
    dotGlow: "rgba(56, 189, 248, 0.82)",
    fallbackPhoto: "/images/foto-monumento-iglesia.svg",
  },
  Monumento: {
    dotColor: "#f59e0b",
    dotBorder: "#fde68a",
    dotGlow: "rgba(245, 158, 11, 0.84)",
    fallbackPhoto: "/images/foto-monumento-iglesia.svg",
  },
  "Calle Histórica": {
    dotColor: "#facc15",
    dotBorder: "#fef9c3",
    dotGlow: "rgba(250, 204, 21, 0.82)",
    fallbackPhoto: "/images/foto-calle-historica.svg",
  },
};

export function getCategoryVisual(categoria: TreasureCategory): CategoryVisual {
  return CATEGORY_VISUALS[categoria] ?? CATEGORY_VISUALS["Calle Histórica"];
}
