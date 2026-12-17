export interface LevelInfo {
  nivel: number;
  titulo: string;
  xpEnNivelActual: number;
  xpParaSiguienteNivel: number;
  progresoPorcentaje: number;
}

const LEVEL_THRESHOLDS = [
  { nivel: 1, minXp: 0, titulo: "Aprendiz de Crónicas" },
  { nivel: 2, minXp: 250, titulo: "Caminante Curioso" },
  { nivel: 3, minXp: 600, titulo: "Cartógrafo Urbano" },
  { nivel: 4, minXp: 1050, titulo: "Archivista del Tiempo" },
  { nivel: 5, minXp: 1600, titulo: "Guardián de la Memoria" },
  { nivel: 6, minXp: 2300, titulo: "Maestro Cronista" },
];

export function calculateLevelInfo(totalXp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let current = LEVEL_THRESHOLDS[0];
  let next = LEVEL_THRESHOLDS[1];

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (safeXp >= LEVEL_THRESHOLDS[i].minXp) {
      current = LEVEL_THRESHOLDS[i];
      next = LEVEL_THRESHOLDS[i + 1] ?? {
        nivel: current.nivel + 1,
        minXp: current.minXp + 800,
        titulo: "Leyenda Histórica",
      };
    }
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const xpEnNivelActual = safeXp - current.minXp;
  const progresoPorcentaje = Math.min(
    100,
    Math.round((xpEnNivelActual / span) * 100)
  );

  return {
    nivel: current.nivel,
    titulo: current.titulo,
    xpEnNivelActual,
    xpParaSiguienteNivel: span,
    progresoPorcentaje,
  };
}
