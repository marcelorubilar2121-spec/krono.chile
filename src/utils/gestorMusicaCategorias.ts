import type { TreasureCategory } from "@/types/game";
import { musicaMisterio, type ModoMusica } from "@/utils/musicaMisterio";

export interface ConfiguracionMusicaCategoria {
  pistaAudioUrl: string;
  modoProceduralRespaldo: ModoMusica;
  ambienteDescripcion: string;
}

/**
 * Mapa de pistas musicales temáticas por clasificación histórica.
 * Permite asociar pistas .mp3 dedicadas en /public/audio/categorias/
 * con respaldo procedural automático vía Web Audio API si el archivo aún no existe.
 */
export const MUSICA_POR_CATEGORIA: Partial<
  Record<TreasureCategory, ConfiguracionMusicaCategoria>
> = {
  "Golpes y Quiebres": {
    pistaAudioUrl: "/audio/categorias/golpes-quiebres.mp3",
    modoProceduralRespaldo: "peligro",
    ambienteDescripcion: "Atmósfera dramática y solemne de crónica republicana",
  },
  "Batallas Históricas": {
    pistaAudioUrl: "/audio/categorias/batallas-historicas.mp3",
    modoProceduralRespaldo: "peligro",
    ambienteDescripcion: "Tensión bélica e histórica",
  },
  Monstruos: {
    pistaAudioUrl: "/audio/categorias/monstruos.mp3",
    modoProceduralRespaldo: "persecucion",
    ambienteDescripcion: "Persecución tensa en crónica negra",
  },
  "Competencias Históricas": {
    pistaAudioUrl: "/audio/categorias/competencias-historicas.mp3",
    modoProceduralRespaldo: "deportivo",
    ambienteDescripcion: "Música deportiva alegre",
  },
  "Saberes, Ciencia y Arte": {
    pistaAudioUrl: "/audio/categorias/saberes-ciencia-arte.mp3",
    modoProceduralRespaldo: "alegre",
    ambienteDescripcion: "Música luminosa y celebratoria",
  },
  "Dinosaurios de Santiago": {
    pistaAudioUrl: "/audio/categorias/dinosaurios.mp3",
    modoProceduralRespaldo: "salvaje",
    ambienteDescripcion: "Tambores salvajes prehistóricos",
  },
  "Patrimonial Histórico Embrujado": {
    pistaAudioUrl: "/audio/categorias/casonas-embrujadas.mp3",
    modoProceduralRespaldo: "terror",
    ambienteDescripcion: "Atmósfera espectral de terror",
  },
};

class GestorMusicaCategorias {
  private audioActual: HTMLAudioElement | null = null;
  private pistaActualUrl: string | null = null;

  public obtenerConfiguracion(
    categoria: TreasureCategory
  ): ConfiguracionMusicaCategoria | null {
    return MUSICA_POR_CATEGORIA[categoria] ?? null;
  }

  public obtenerPistaUrl(categoria: TreasureCategory): string | null {
    return MUSICA_POR_CATEGORIA[categoria]?.pistaAudioUrl ?? null;
  }

  public detenerPistaExterna(): void {
    if (this.audioActual) {
      try {
        this.audioActual.pause();
        this.audioActual.currentTime = 0;
      } catch {
        // Ignorar errores de pausa
      }
      this.audioActual = null;
      this.pistaActualUrl = null;
    }
  }

  /**
   * Reproduce la pista dramática/solemne asociada a una categoría.
   * Si el archivo .mp3 no está disponible o falla la reproducción,
   * activa el respaldo procedural Web Audio sin lanzar errores.
   */
  public async reproducirParaCategoria(
    categoria: TreasureCategory,
    estaSilenciado = false
  ): Promise<void> {
    if (estaSilenciado || typeof window === "undefined") return;
    const config = this.obtenerConfiguracion(categoria);
    if (!config) return;

    if (
      this.pistaActualUrl === config.pistaAudioUrl &&
      this.audioActual &&
      !this.audioActual.paused
    ) {
      return;
    }

    this.detenerPistaExterna();

    // Respaldo procedural inmediato y silencioso si el archivo MP3 no está en public/audio/categorias/
    try {
      const check = await fetch(config.pistaAudioUrl, { method: "HEAD" });
      if (check.ok) {
        const audio = new Audio(config.pistaAudioUrl);
        audio.loop = true;
        audio.volume = 0.28;
        this.audioActual = audio;
        this.pistaActualUrl = config.pistaAudioUrl;
        await audio.play();
        return;
      }
    } catch {
      // Continuar con respaldo procedural Web Audio
    }

    musicaMisterio.establecerModo(config.modoProceduralRespaldo);
    if (musicaMisterio.estaActiva()) {
      await musicaMisterio.iniciar(config.modoProceduralRespaldo);
    }
  }
}

export const gestorMusicaCategorias = new GestorMusicaCategorias();
