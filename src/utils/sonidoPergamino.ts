/**
 * Sintetizador procedural de roce de papel pergamino desplegándose
 * usando únicamente la Web Audio API nativa (sin archivos .mp3/.wav externos).
 *
 * Modela físicamente el despliegue de pergamino grueso del siglo XIX:
 * 1. Ruido rosa/fibroso con micro-crujidos de papel grueso pasado por un filtro
 *    paso-banda (bandpass) con barrido de frecuencia (1150 Hz -> 2550 Hz -> 900 Hz).
 * 2. Doble pliegue orgánico ("fshh-krrrsh") al abrirse el mapa o ficha.
 * 3. Cuerpo grave suave (~190 Hz) que simula el peso del pergamino asentándose.
 */

export type VarianteSonidoPergamino = "mapa" | "punto";

class SintetizadorPergamino {
  private ctx: AudioContext | null = null;
  private lastPlayedMs = 0;

  private obtenerContexto(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx || this.ctx.state === "closed") {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
        // Ignorar si el navegador aún no permite audio antes de interacción
      });
    }
    return this.ctx;
  }

  /** Genera un buffer estéreo de ruido fibroso con micro-crujidos de pergamino antiguo */
  private crearBufferPapel(
    ctx: AudioContext,
    duracionSeg: number
  ): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * duracionSeg));
    const buffer = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      // Filtro de Paul Kellet simplificado para ruido rosa cálido + textura fibrosa
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let crinkleEnv = 0;

      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        const pink = (b0 + b1 + b2 + white * 0.14) * 0.45;

        // Micro-crujidos orgánicos ocasionales propios del papel grueso al doblarse
        if (Math.random() < 0.0022) {
          crinkleEnv = 0.55 + Math.random() * 0.45;
        }
        crinkleEnv *= 0.982;

        // Mezcla de roce continuo + fibra crujiente
        data[i] = Math.max(-1, Math.min(1, pink * (0.72 + crinkleEnv * 0.9)));
      }
    }

    return buffer;
  }

  /**
   * Reproduce un breve efecto procedural de papel pergamino desplegándose.
   * - "mapa": despliegue en dos pliegues (~0.62 s) al cambiar al Mapa Pergamino.
   * - "punto": roce ágil de pergamino/hoja (~0.40 s) al abrir un punto.
   */
  public reproducir(variante: VarianteSonidoPergamino = "punto"): boolean {
    const nowMs = Date.now();
    // Evita doble disparo simultáneo (p. ej. al acercarse y abrir modal en el mismo gesto)
    if (nowMs - this.lastPlayedMs < 240) {
      return false;
    }

    const ctx = this.obtenerContexto();
    if (!ctx) return false;
    this.lastPlayedMs = nowMs;

    const now = ctx.currentTime + 0.005;
    const isMap = variante === "mapa";
    const duracion = isMap ? 0.64 : 0.42;

    try {
      const noiseBuffer = this.crearBufferPapel(ctx, duracion + 0.08);

      // Ganancia maestra moderada y agradable
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMap ? 0.34 : 0.27, now);
      masterGain.connect(ctx.destination);

      // -----------------------------------------------------------------------
      // Capa 1: Roce principal de pergamino (bandpass con barrido de apertura)
      // -----------------------------------------------------------------------
      const rustleSrc = ctx.createBufferSource();
      rustleSrc.buffer = noiseBuffer;

      const hpFilter = ctx.createBiquadFilter();
      hpFilter.type = "highpass";
      hpFilter.frequency.setValueAtTime(380, now);

      const bpFilter = ctx.createBiquadFilter();
      bpFilter.type = "bandpass";
      bpFilter.Q.setValueAtTime(isMap ? 1.45 : 1.75, now);
      bpFilter.frequency.setValueAtTime(1150, now);
      bpFilter.frequency.exponentialRampToValueAtTime(
        isMap ? 2550 : 2250,
        now + duracion * 0.38
      );
      bpFilter.frequency.exponentialRampToValueAtTime(
        860,
        now + duracion
      );

      const rustleEnv = ctx.createGain();
      rustleEnv.gain.setValueAtTime(0.0001, now);
      if (isMap) {
        // Dos pliegues suaves al desplegar el mapa completo
        rustleEnv.gain.linearRampToValueAtTime(0.85, now + 0.055);
        rustleEnv.gain.linearRampToValueAtTime(0.32, now + 0.19);
        rustleEnv.gain.linearRampToValueAtTime(0.95, now + 0.29);
        rustleEnv.gain.exponentialRampToValueAtTime(0.0008, now + duracion);
      } else {
        // Un solo trazo ágil de pergamino al abrir un punto
        rustleEnv.gain.linearRampToValueAtTime(0.92, now + 0.045);
        rustleEnv.gain.linearRampToValueAtTime(0.45, now + 0.16);
        rustleEnv.gain.exponentialRampToValueAtTime(0.0008, now + duracion);
      }

      rustleSrc.connect(hpFilter);
      hpFilter.connect(bpFilter);
      bpFilter.connect(rustleEnv);
      rustleEnv.connect(masterGain);

      rustleSrc.start(now);
      rustleSrc.stop(now + duracion + 0.04);

      // -----------------------------------------------------------------------
      // Capa 2: Crujido sutil de fibras altas (presencia táctil 2.8–4.4 kHz)
      // -----------------------------------------------------------------------
      const crispSrc = ctx.createBufferSource();
      crispSrc.buffer = noiseBuffer;

      const crispFilter = ctx.createBiquadFilter();
      crispFilter.type = "bandpass";
      crispFilter.Q.setValueAtTime(2.6, now);
      crispFilter.frequency.setValueAtTime(3100, now);
      crispFilter.frequency.exponentialRampToValueAtTime(
        4300,
        now + duracion * 0.45
      );
      crispFilter.frequency.exponentialRampToValueAtTime(
        2100,
        now + duracion
      );

      const crispEnv = ctx.createGain();
      crispEnv.gain.setValueAtTime(0.0001, now);
      crispEnv.gain.linearRampToValueAtTime(0.32, now + 0.06);
      crispEnv.gain.exponentialRampToValueAtTime(0.0008, now + duracion * 0.85);

      crispSrc.connect(crispFilter);
      crispFilter.connect(crispEnv);
      crispEnv.connect(masterGain);

      crispSrc.start(now + 0.015);
      crispSrc.stop(now + duracion + 0.03);

      // -----------------------------------------------------------------------
      // Capa 3: Peso grave del papel grueso al asentarse (~195 Hz)
      // -----------------------------------------------------------------------
      const bodySrc = ctx.createBufferSource();
      bodySrc.buffer = noiseBuffer;

      const bodyFilter = ctx.createBiquadFilter();
      bodyFilter.type = "lowpass";
      bodyFilter.frequency.setValueAtTime(240, now);

      const bodyEnv = ctx.createGain();
      const bodyStart = now + (isMap ? 0.16 : 0.07);
      const bodyDur = isMap ? 0.34 : 0.22;
      bodyEnv.gain.setValueAtTime(0.0001, bodyStart);
      bodyEnv.gain.linearRampToValueAtTime(0.42, bodyStart + 0.045);
      bodyEnv.gain.exponentialRampToValueAtTime(0.0008, bodyStart + bodyDur);

      bodySrc.connect(bodyFilter);
      bodyFilter.connect(bodyEnv);
      bodyEnv.connect(masterGain);

      bodySrc.start(bodyStart);
      bodySrc.stop(bodyStart + bodyDur + 0.03);

      return true;
    } catch {
      return false;
    }
  }
}

export const sonidoPergamino = new SintetizadorPergamino();

export function reproducirDesplieguePergamino(
  variante: VarianteSonidoPergamino = "punto"
): boolean {
  return sonidoPergamino.reproducir(variante);
}
