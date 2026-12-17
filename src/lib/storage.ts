import type { PlayerProgress } from "@/types/game";

const STORAGE_KEY = "cronica_urbana_mvp_v1";

export const EMPTY_PROGRESS: PlayerProgress = {
  xp: 0,
  nivel: 1,
  unlockedIds: [],
  unlockedAt: {},
  earnedMedals: {},
  customPhotos: {},
  treasures: [],
  originCoords: null,
};

export function loadProgress(): PlayerProgress | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    if (!Array.isArray(parsed.treasures) || !Array.isArray(parsed.unlockedIds)) {
      return null;
    }

    // Normalize customPhotos (migrates legacy single-string entries to string[] up to 5)
    const normalizedCustomPhotos: Record<string, string[]> = {};
    if (parsed.customPhotos && typeof parsed.customPhotos === "object") {
      for (const [id, value] of Object.entries(
        parsed.customPhotos as Record<string, unknown>
      )) {
        if (Array.isArray(value)) {
          const valid = value
            .filter((item): item is string => typeof item === "string" && item.length > 0)
            .slice(0, 5);
          if (valid.length > 0) {
            normalizedCustomPhotos[id] = valid;
          }
        } else if (typeof value === "string" && value.length > 0) {
          normalizedCustomPhotos[id] = [value];
        }
      }
    }

    return {
      xp: typeof parsed.xp === "number" ? parsed.xp : 0,
      nivel: typeof parsed.nivel === "number" ? parsed.nivel : 1,
      unlockedIds: parsed.unlockedIds,
      unlockedAt:
        parsed.unlockedAt && typeof parsed.unlockedAt === "object"
          ? parsed.unlockedAt
          : {},
      earnedMedals:
        parsed.earnedMedals && typeof parsed.earnedMedals === "object"
          ? parsed.earnedMedals
          : {},
      customPhotos: normalizedCustomPhotos,
      treasures: parsed.treasures,
      originCoords: parsed.originCoords ?? null,
    };
  } catch {
    return null;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
