/**
 * Generador procedural de música ambiental de suspenso, misterio, peligro y terror
 * usando únicamente la Web Audio API nativa (cero archivos .mp3 externos).
 *
 * Modos soportados:
 *  - "misterio": Colchón profundo en Re menor / Do# grave con filtro lowpass lento
 *    y notas agudas suaves con reverberación cada 8–15 s.
 *  - "peligro": Al acercarse o entrar a una mancha roja de Bandidos Históricos,
 *    la armonía se desliza a un tritono oscuro con latido subterráneo rítmico.
 *  - "terror": Al acercarse a un punto Patrimonial Histórico Embrujado, entra un
 *    clúster disonante de segunda menor, viento espectral aullante (ruido filtrado),
 *    cuerdas tensas fantasmales, glissandos tipo waterphone y golpes huecos lejanos.
 *  - "salvaje": Al acercarse a una mancha verde de Dinosaurios de Santiago,
 *    entra una percusión tribal salvaje (bombos profundos tipo taiko, toms en estéreo,
 *    sonajas selváticas), quinta abierta primitiva y ecos prehistóricos.
 *  - "persecucion": En los puntos de "Monstruos", se desata una música de persecución
 *    acelerada (~150 BPM) con pulso cardíaco frenético, ostinato de bajo frigio en
 *    semicorcheas, caja/ticks tensos, golpes staccato de cuerdas y stingers agudos.
 *  - "deportivo": Al abrir un punto de "Competencias Históricas", cambia a música
 *    alegre y enérgica en Do Mayor (~125 BPM) con ritmo bailable de estadio (bombo
 *    four-on-the-floor, palmas/caja, hi-hat), bajo alegre, melodía brillante y
 *    fanfarrias triunfales de bronce deportivo.
 *  - "alegre": Al desbloquear o abrir un punto desbloqueado de "Saberes, Ciencia y Arte",
 *    suena una música muy alegre y luminosa en Sol Mayor (~134 BPM) con marimba/celesta
 *    chispeante, arpegios festivos, pulso saltarín y cascadas de campanas de celebración.
 */

export type ModoMusica =
  | "misterio"
  | "peligro"
  | "terror"
  | "salvaje"
  | "persecucion"
  | "deportivo"
  | "alegre";

const FREQ_DRONE_RE_GRAVE = 73.42; // D2 (Re grave)
const FREQ_DRONE_DO_SOSTENIDO = 69.3; // C#2 (Do# grave: tensión menor oscura)
const FREQ_DRONE_PELIGRO_TRITONO = 103.83; // Ab2 (tritono oscuro respecto a Re)
const FREQ_DRONE_SALVAJE_QUINTA = 110.0; // A2 (quinta abierta primitiva y poderosa sobre Re)
const FREQ_DRONE_PERSECUCION_SEMITONO = 77.78; // Eb2 (segunda menor frigia de máxima tensión)
const FREQ_DRONE_DEPORTIVO_DO = 65.41; // C2 (base luminosa en Do Mayor)
const FREQ_DRONE_DEPORTIVO_SOL = 98.0; // G2 (quinta alegre y triunfal sobre Do)
const FREQ_DRONE_ALEGRE_SOL = 98.0; // G2 (base radiante en Sol Mayor)
const FREQ_DRONE_ALEGRE_RE = 146.83; // D3 (quinta solar sobre Sol Mayor)
const FREQ_SUB_PELIGRO = 51.91; // Ab1 (sub-grave amenazante)

// Frecuencias lúgubres de choque de segunda menor para modo terror
const FREQ_TERROR_DRONE_1 = 61.74; // B1
const FREQ_TERROR_DRONE_2 = 65.41; // C2 (choque disonante de semitono muy inquietante)

// Escala aguda en Re menor armónica para modo misterio
const NOTAS_MISTERIO_HZ = [
  587.33, // D5
  659.25, // E5
  698.46, // F5
  880.0, // A5
  932.33, // Bb5
  1108.73, // C#6
  1174.66, // D6
];

// Notas agudas disonantes para modo peligro
const NOTAS_PELIGRO_HZ = [
  622.25, // Eb5
  739.99, // F#5
  830.61, // Ab5
  1108.73, // C#6
  1244.51, // Eb6
  1396.91, // F6
];

// Frecuencias espectrales (waterphone / vidrio frotado) para modo terror
const NOTAS_TERROR_HZ = [
  1174.66, // D6
  1244.51, // Eb6
  1479.98, // F#6
  1567.98, // G6
  1864.66, // Bb6
  1975.53, // B6
];

// Escala pentatónica primitiva (Re menor) para llamadas prehistóricas salvajes
const NOTAS_SALVAJE_HZ = [
  293.66, // D4
  349.23, // F4
  392.0, // G4
  440.0, // A4
  523.25, // C5
  587.33, // D5
];

const MASTER_GAIN_SUAVE = 0.17;
const FADE_IN_SEGUNDOS = 2.0;
const FADE_OUT_SEGUNDOS = 1.1;
const MIN_INTERVALO_MISTERIO_MS = 8000;
const MAX_INTERVALO_MISTERIO_MS = 15000;
const MIN_INTERVALO_PELIGRO_MS = 3200;
const MAX_INTERVALO_PELIGRO_MS = 6200;
const MIN_INTERVALO_TERROR_MS = 2800;
const MAX_INTERVALO_TERROR_MS = 5600;
const MIN_INTERVALO_SALVAJE_MS = 3600;
const MAX_INTERVALO_SALVAJE_MS = 6800;
const MIN_INTERVALO_PERSECUCION_MS = 2100;
const MAX_INTERVALO_PERSECUCION_MS = 4200;
const MIN_INTERVALO_DEPORTIVO_MS = 3800;
const MAX_INTERVALO_DEPORTIVO_MS = 6800;
const MIN_INTERVALO_ALEGRE_MS = 3200;
const MAX_INTERVALO_ALEGRE_MS = 5800;
const PASO_TAMBOR_SALVAJE_MS = 128; // ~117 BPM en semicorcheas tribales
const PASO_PERSECUCION_MS = 100; // 150 BPM en semicorcheas de persecución frenética
const PASO_DEPORTIVO_MS = 120; // 125 BPM en semicorcheas alegres de estadio deportivo
const PASO_ALEGRE_MS = 112; // ~134 BPM en semicorcheas luminosas de celebración

// Bajo saltarín festivo en Sol Mayor (16 pasos)
const BAJO_ALEGRE_HZ = [
  196.0,  // G3
  0,
  246.94, // B3
  0,
  293.66, // D4
  0,
  246.94, // B3
  196.0,  // G3
  261.63, // C4
  0,
  329.63, // E4
  0,
  293.66, // D4
  0,
  369.99, // F#4
  293.66, // D4
];

// Melodía muy alegre y chispeante en Sol Mayor (marimba / celesta)
const MELODIA_ALEGRE_HZ = [
  783.99,  // G5
  987.77,  // B5
  1174.66, // D6
  0,
  1567.98, // G6
  1318.51, // E6
  1174.66, // D6
  987.77,  // B5
  1046.5,  // C6
  0,
  1318.51, // E6
  1174.66, // D6
  987.77,  // B5
  1174.66, // D6
  1479.98, // F#6
  1567.98, // G6
];

// Cascadas festivas ascendentes en Sol Mayor (celebración de Saberes, Ciencia y Arte)
const FANFARRIAS_ALEGRES_HZ: number[][] = [
  [783.99, 987.77, 1174.66, 1567.98, 1975.53], // G5 - B5 - D6 - G6 - B6
  [587.33, 783.99, 987.77, 1174.66, 1567.98],  // D5 - G5 - B5 - D6 - G6
  [659.25, 783.99, 1046.5, 1318.51, 1567.98],  // E5 - G5 - C6 - E6 - G6
];

// Bajo saltarín en Do Mayor (16 pasos) para ambiente alegre y deportivo
const BAJO_DEPORTIVO_HZ = [
  130.81, // C3
  0,
  196.0,  // G3
  0,
  164.81, // E3
  0,
  196.0,  // G3
  130.81, // C3
  174.61, // F3
  0,
  220.0,  // A3
  0,
  196.0,  // G3
  0,
  246.94, // B3
  196.0,  // G3
];

// Melodía/arpegio alegre y brillante en Do Mayor (estilo transmisión deportiva)
const MELODIA_DEPORTIVA_HZ = [
  523.25, // C5
  0,
  659.25, // E5
  783.99, // G5
  0,
  659.25, // E5
  783.99, // G5
  1046.5, // C6
  880.0,  // A5
  0,
  783.99, // G5
  659.25, // E5
  783.99, // G5
  0,
  880.0,  // A5
  783.99, // G5
];

// Fanfarrias triunfales de bronce deportivo (tríadas ascendentes en Do / Sol Mayor)
const FANFARRIAS_DEPORTIVAS_HZ: number[][] = [
  [523.25, 659.25, 783.99, 1046.5], // C5 - E5 - G5 - C6
  [392.0, 523.25, 659.25, 783.99],  // G4 - C5 - E5 - G5
  [587.33, 783.99, 987.77, 1174.66], // D5 - G5 - B5 - D6
];

// Patrón de bajo ostinato frigio oscuro (16 pasos en semicorcheas) para persecución
const OSTINATO_PERSECUCION_HZ = [
  73.42, // D2
  73.42, // D2
  77.78, // Eb2
  73.42, // D2
  87.31, // F2
  73.42, // D2
  77.78, // Eb2
  69.3,  // C#2
  73.42, // D2
  73.42, // D2
  77.78, // Eb2
  73.42, // D2
  103.83, // Ab2 (tritono)
  98.0,   // G2
  87.31,  // F2
  77.78,  // Eb2
];

// Frecuencias tensas para stingers cinematográficos de persecución
const NOTAS_PERSECUCION_HZ = [
  587.33, // D5
  622.25, // Eb5
  830.61, // Ab5
  932.33, // Bb5
  1174.66, // D6
  1244.51, // Eb6
];

type WindowWithWebkitAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * Construye una respuesta al impulso (Impulse Response) estéreo sintética
 * para simular reverberación de cámara subterránea / casona abandonada.
 */
function crearImpulseResponseReverb(
  ctx: AudioContext,
  duracionSegundos = 3.4,
  decaimiento = 2.8
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const longitud = Math.floor(sampleRate * duracionSegundos);
  const buffer = ctx.createBuffer(2, longitud, sampleRate);

  for (let canal = 0; canal < 2; canal++) {
    const data = buffer.getChannelData(canal);
    let filtroSuave = 0;
    for (let i = 0; i < longitud; i++) {
      const progreso = i / longitud;
      const envolvente = Math.pow(1 - progreso, decaimiento);
      const ruidoBlanco = Math.random() * 2 - 1;
      filtroSuave = filtroSuave * 0.82 + ruidoBlanco * 0.18;
      data[i] = filtroSuave * envolvente;
    }
  }

  return buffer;
}

/**
 * Genera un buffer cíclico de ruido oscuro suavizado para simular viento
 * helado y susurros espectrales en pasillos de casonas embrujadas.
 */
function crearBufferRuidoEspectral(
  ctx: AudioContext,
  duracionSegundos = 4.0
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const longitud = Math.floor(sampleRate * duracionSegundos);
  const buffer = ctx.createBuffer(2, longitud, sampleRate);

  for (let canal = 0; canal < 2; canal++) {
    const data = buffer.getChannelData(canal);
    let ultimo = 0;
    for (let i = 0; i < longitud; i++) {
      const blanco = Math.random() * 2 - 1;
      ultimo = (ultimo + 0.04 * blanco) / 1.04;
      data[i] = ultimo * 2.4;
    }
  }

  return buffer;
}

export class GeneradorMusicaMisterio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbBus: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private filterLfo: OscillatorNode | null = null;
  private filterLfoDepth: GainNode | null = null;

  // Capa de peligro (Bandidos Históricos)
  private dangerOsc: OscillatorNode | null = null;
  private dangerPulseLfo: OscillatorNode | null = null;
  private dangerGain: GainNode | null = null;

  // Capa de terror paranormal (Patrimonial Histórico Embrujado)
  private terrorWindSource: AudioBufferSourceNode | null = null;
  private terrorWindLfo: OscillatorNode | null = null;
  private terrorStringOsc1: OscillatorNode | null = null;
  private terrorStringOsc2: OscillatorNode | null = null;
  private terrorVibratoLfo: OscillatorNode | null = null;
  private terrorGain: GainNode | null = null;

  // Capa de percusión salvaje (Dinosaurios de Santiago)
  private drumBus: GainNode | null = null;
  private shakerNoiseBuffer: AudioBuffer | null = null;
  private drumIntervalId: number | null = null;
  private drumStepIndex = 0;

  // Capa de persecución frenética (Monstruos)
  private chaseBus: GainNode | null = null;
  private chaseIntervalId: number | null = null;
  private chaseStepIndex = 0;

  // Capa alegre y deportiva (Competencias Históricas)
  private sportBus: GainNode | null = null;
  private sportIntervalId: number | null = null;
  private sportStepIndex = 0;

  // Capa muy alegre y luminosa (Saberes, Ciencia y Arte desbloqueados)
  private joyBus: GainNode | null = null;
  private joyIntervalId: number | null = null;
  private joyStepIndex = 0;

  private droneNodes: AudioNode[] = [];
  private chimeTimerId: number | null = null;
  private stopCleanupTimerId: number | null = null;
  private ultimaNotaIdx = -1;
  private activo = false;
  private modoActual: ModoMusica = "misterio";

  public estaActiva(): boolean {
    return this.activo;
  }

  public obtenerModo(): ModoMusica {
    return this.modoActual;
  }

  private obtenerAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;

    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as WindowWithWebkitAudio).webkitAudioContext;
      if (!AudioCtor) return null;
      this.ctx = new AudioCtor();
    }

    return this.ctx;
  }

  public async iniciar(modoInicial?: ModoMusica): Promise<boolean> {
    if (modoInicial) {
      this.modoActual = modoInicial;
    }
    if (this.activo) {
      this.aplicarParametrosModo();
      return true;
    }

    const ctx = this.obtenerAudioContext();
    if (!ctx) return false;

    if (this.stopCleanupTimerId !== null) {
      window.clearTimeout(this.stopCleanupTimerId);
      this.stopCleanupTimerId = null;
      this.limpiarNodosActivos();
    }

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    const ahora = ctx.currentTime;
    const esPeligro = this.modoActual === "peligro";
    const esTerror = this.modoActual === "terror";
    const esSalvaje = this.modoActual === "salvaje";
    const esPersecucion = this.modoActual === "persecucion";
    const esDeportivo = this.modoActual === "deportivo";
    const esAlegre = this.modoActual === "alegre";

    // 1. Ganancia maestra suave (acompaña sin saturar ni fatigar el oído)
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ahora);
    masterGain.gain.exponentialRampToValueAtTime(
      MASTER_GAIN_SUAVE,
      ahora + FADE_IN_SEGUNDOS
    );
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    // 2. Bus de reverberación cavernosa (ConvolverNode procedural + retardo de eco)
    const reverbBus = ctx.createGain();
    reverbBus.gain.setValueAtTime(0.78, ahora);

    const convolver = ctx.createConvolver();
    convolver.buffer = crearImpulseResponseReverb(ctx, 3.6, 2.7);

    const reverbToneFilter = ctx.createBiquadFilter();
    reverbToneFilter.type = "lowpass";
    reverbToneFilter.frequency.setValueAtTime(2200, ahora);

    const reverbWetGain = ctx.createGain();
    reverbWetGain.gain.setValueAtTime(0.68, ahora);

    reverbBus.connect(convolver);
    convolver.connect(reverbToneFilter);
    reverbToneFilter.connect(reverbWetGain);
    reverbWetGain.connect(masterGain);

    const echoDelay = ctx.createDelay(1.5);
    echoDelay.delayTime.setValueAtTime(0.44, ahora);

    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = "lowpass";
    echoFilter.frequency.setValueAtTime(1400, ahora);

    const echoFeedback = ctx.createGain();
    echoFeedback.gain.setValueAtTime(0.34, ahora);

    const echoWetGain = ctx.createGain();
    echoWetGain.gain.setValueAtTime(0.3, ahora);

    reverbBus.connect(echoDelay);
    echoDelay.connect(echoFilter);
    echoFilter.connect(echoFeedback);
    echoFeedback.connect(echoDelay);
    echoFilter.connect(echoWetGain);
    echoWetGain.connect(masterGain);

    this.reverbBus = reverbBus;

    // 3. Colchón atmosférico profundo: 2 osciladores graves + filtro lowpass oscilante
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.setValueAtTime(
      esAlegre
        ? 360
        : esDeportivo
          ? 320
          : esPersecucion
            ? 620
            : esSalvaje
              ? 520
              : esPeligro
                ? 430
                : esTerror
                  ? 310
                  : 230,
      ahora
    );
    droneFilter.Q.setValueAtTime(
      esAlegre
        ? 1.1
        : esDeportivo
          ? 1.2
          : esTerror
            ? 7.8
            : esPeligro
              ? 6.2
              : esPersecucion
                ? 5.6
                : esSalvaje
                  ? 2.8
                  : 3.4,
      ahora
    );

    const filterLfo = ctx.createOscillator();
    filterLfo.type = "sine";
    filterLfo.frequency.setValueAtTime(
      esAlegre
        ? 0.45
        : esDeportivo
          ? 0.5
          : esPersecucion
            ? 1.85
            : esSalvaje
              ? 0.62
              : esPeligro
                ? 0.38
                : esTerror
                  ? 0.21
                  : 0.075,
      ahora
    );

    const filterLfoDepth = ctx.createGain();
    filterLfoDepth.gain.setValueAtTime(
      esAlegre
        ? 55
        : esDeportivo
          ? 60
          : esPersecucion
            ? 260
            : esSalvaje
              ? 210
              : esPeligro
                ? 190
                : esTerror
                  ? 160
                  : 125,
      ahora
    );

    filterLfo.connect(filterLfoDepth);
    filterLfoDepth.connect(droneFilter.frequency);

    const droneOsc1 = ctx.createOscillator();
    droneOsc1.type = "sawtooth";
    droneOsc1.frequency.setValueAtTime(
      esAlegre
        ? FREQ_DRONE_ALEGRE_SOL
        : esDeportivo
          ? FREQ_DRONE_DEPORTIVO_DO
          : esTerror
            ? FREQ_TERROR_DRONE_1
            : FREQ_DRONE_RE_GRAVE,
      ahora
    );
    droneOsc1.detune.setValueAtTime(-4, ahora);

    const droneGain1 = ctx.createGain();
    droneGain1.gain.setValueAtTime(0.24, ahora);

    const droneOsc2 = ctx.createOscillator();
    droneOsc2.type = "triangle";
    droneOsc2.frequency.setValueAtTime(
      esAlegre
        ? FREQ_DRONE_ALEGRE_RE
        : esDeportivo
          ? FREQ_DRONE_DEPORTIVO_SOL
          : esPersecucion
            ? FREQ_DRONE_PERSECUCION_SEMITONO
            : esSalvaje
              ? FREQ_DRONE_SALVAJE_QUINTA
              : esTerror
                ? FREQ_TERROR_DRONE_2
                : esPeligro
                  ? FREQ_DRONE_PELIGRO_TRITONO
                  : FREQ_DRONE_DO_SOSTENIDO,
      ahora
    );
    droneOsc2.detune.setValueAtTime(3, ahora);

    const droneGain2 = ctx.createGain();
    droneGain2.gain.setValueAtTime(0.18, ahora);

    const droneDryGain = ctx.createGain();
    droneDryGain.gain.setValueAtTime(0.72, ahora);

    const droneReverbSend = ctx.createGain();
    droneReverbSend.gain.setValueAtTime(0.32, ahora);

    droneOsc1.connect(droneGain1);
    droneOsc2.connect(droneGain2);
    droneGain1.connect(droneFilter);
    droneGain2.connect(droneFilter);
    droneFilter.connect(droneDryGain);
    droneFilter.connect(droneReverbSend);
    droneDryGain.connect(masterGain);
    droneReverbSend.connect(reverbBus);

    // 4. Capa de Peligro (Bandidos Históricos): sub-tritono con latido rítmico
    const dangerOsc = ctx.createOscillator();
    dangerOsc.type = "sawtooth";
    dangerOsc.frequency.setValueAtTime(FREQ_SUB_PELIGRO, ahora);

    const dangerFilter = ctx.createBiquadFilter();
    dangerFilter.type = "lowpass";
    dangerFilter.frequency.setValueAtTime(190, ahora);
    dangerFilter.Q.setValueAtTime(5.2, ahora);

    const dangerPulseVca = ctx.createGain();
    dangerPulseVca.gain.setValueAtTime(0.55, ahora);

    const dangerPulseLfo = ctx.createOscillator();
    dangerPulseLfo.type = "sine";
    dangerPulseLfo.frequency.setValueAtTime(1.45, ahora);

    const dangerPulseDepth = ctx.createGain();
    dangerPulseDepth.gain.setValueAtTime(0.42, ahora);

    dangerPulseLfo.connect(dangerPulseDepth);
    dangerPulseDepth.connect(dangerPulseVca.gain);

    const dangerGain = ctx.createGain();
    dangerGain.gain.setValueAtTime(esPeligro ? 0.28 : 0.0001, ahora);

    const dangerReverbSend = ctx.createGain();
    dangerReverbSend.gain.setValueAtTime(0.35, ahora);

    dangerOsc.connect(dangerFilter);
    dangerFilter.connect(dangerPulseVca);
    dangerPulseVca.connect(dangerGain);
    dangerGain.connect(masterGain);
    dangerGain.connect(dangerReverbSend);
    dangerReverbSend.connect(reverbBus);

    // 5. Capa de Terror Paranormal (Patrimonial Histórico Embrujado):
    //    (a) Viento fantasmal aullante mediante ruido filtrado paso-banda resonante
    const terrorWindSource = ctx.createBufferSource();
    terrorWindSource.buffer = crearBufferRuidoEspectral(ctx, 4.5);
    terrorWindSource.loop = true;

    const terrorWindFilter = ctx.createBiquadFilter();
    terrorWindFilter.type = "bandpass";
    terrorWindFilter.frequency.setValueAtTime(560, ahora);
    terrorWindFilter.Q.setValueAtTime(9.5, ahora);

    const terrorWindLfo = ctx.createOscillator();
    terrorWindLfo.type = "sine";
    terrorWindLfo.frequency.setValueAtTime(0.19, ahora);

    const terrorWindLfoDepth = ctx.createGain();
    terrorWindLfoDepth.gain.setValueAtTime(290, ahora);

    terrorWindLfo.connect(terrorWindLfoDepth);
    terrorWindLfoDepth.connect(terrorWindFilter.frequency);

    const terrorWindLevel = ctx.createGain();
    terrorWindLevel.gain.setValueAtTime(0.55, ahora);

    //    (b) Clúster de cuerdas disonantes de terror (Bb4 + B4) con vibrato inquietante
    const terrorStringOsc1 = ctx.createOscillator();
    terrorStringOsc1.type = "sawtooth";
    terrorStringOsc1.frequency.setValueAtTime(466.16, ahora); // Bb4

    const terrorStringOsc2 = ctx.createOscillator();
    terrorStringOsc2.type = "sawtooth";
    terrorStringOsc2.frequency.setValueAtTime(493.88, ahora); // B4 (segunda menor escalofriante)

    const terrorVibratoLfo = ctx.createOscillator();
    terrorVibratoLfo.type = "sine";
    terrorVibratoLfo.frequency.setValueAtTime(4.8, ahora);

    const terrorVibratoDepth = ctx.createGain();
    terrorVibratoDepth.gain.setValueAtTime(16, ahora);

    terrorVibratoLfo.connect(terrorVibratoDepth);
    terrorVibratoDepth.connect(terrorStringOsc1.detune);
    terrorVibratoDepth.connect(terrorStringOsc2.detune);

    const terrorStringFilter = ctx.createBiquadFilter();
    terrorStringFilter.type = "bandpass";
    terrorStringFilter.frequency.setValueAtTime(920, ahora);
    terrorStringFilter.Q.setValueAtTime(4.5, ahora);

    const terrorStringLevel = ctx.createGain();
    terrorStringLevel.gain.setValueAtTime(0.11, ahora);

    const terrorGain = ctx.createGain();
    terrorGain.gain.setValueAtTime(esTerror ? 0.34 : 0.0001, ahora);

    const terrorReverbSend = ctx.createGain();
    terrorReverbSend.gain.setValueAtTime(0.85, ahora);

    terrorWindSource.connect(terrorWindFilter);
    terrorWindFilter.connect(terrorWindLevel);
    terrorWindLevel.connect(terrorGain);

    terrorStringOsc1.connect(terrorStringFilter);
    terrorStringOsc2.connect(terrorStringFilter);
    terrorStringFilter.connect(terrorStringLevel);
    terrorStringLevel.connect(terrorGain);

    terrorGain.connect(masterGain);
    terrorGain.connect(terrorReverbSend);
    terrorReverbSend.connect(reverbBus);

    // 6. Bus de Percusión Salvaje con Tambores Tribales (Dinosaurios de Santiago)
    const drumBus = ctx.createGain();
    drumBus.gain.setValueAtTime(esSalvaje ? 0.92 : 0.0001, ahora);

    const drumReverbSend = ctx.createGain();
    drumReverbSend.gain.setValueAtTime(0.32, ahora);

    drumBus.connect(masterGain);
    drumBus.connect(drumReverbSend);
    drumReverbSend.connect(reverbBus);

    this.drumBus = drumBus;
    this.shakerNoiseBuffer = crearBufferRuidoEspectral(ctx, 0.25);

    // 7. Bus de Persecución Frenética (Monstruos): ostinato, latido acelerado, cajas y cuerdas tensas
    const chaseBus = ctx.createGain();
    chaseBus.gain.setValueAtTime(esPersecucion ? 0.96 : 0.0001, ahora);

    const chaseReverbSend = ctx.createGain();
    chaseReverbSend.gain.setValueAtTime(0.22, ahora);

    chaseBus.connect(masterGain);
    chaseBus.connect(chaseReverbSend);
    chaseReverbSend.connect(reverbBus);

    this.chaseBus = chaseBus;

    // 8. Bus Alegre y Deportivo (Competencias Históricas): groove de estadio, arpegio en Do Mayor y fanfarrias
    const sportBus = ctx.createGain();
    sportBus.gain.setValueAtTime(esDeportivo ? 0.96 : 0.0001, ahora);

    const sportReverbSend = ctx.createGain();
    sportReverbSend.gain.setValueAtTime(0.25, ahora);

    sportBus.connect(masterGain);
    sportBus.connect(sportReverbSend);
    sportReverbSend.connect(reverbBus);

    this.sportBus = sportBus;

    // 9. Bus Muy Alegre y Luminoso (Saberes, Ciencia y Arte): celesta, marimba, pulso festivo en Sol Mayor
    const joyBus = ctx.createGain();
    joyBus.gain.setValueAtTime(esAlegre ? 0.98 : 0.0001, ahora);

    const joyReverbSend = ctx.createGain();
    joyReverbSend.gain.setValueAtTime(0.32, ahora);

    joyBus.connect(masterGain);
    joyBus.connect(joyReverbSend);
    joyReverbSend.connect(reverbBus);

    this.joyBus = joyBus;

    // Iniciar fuentes continuas
    droneOsc1.start(ahora);
    droneOsc2.start(ahora);
    filterLfo.start(ahora);
    dangerOsc.start(ahora);
    dangerPulseLfo.start(ahora);
    terrorWindSource.start(ahora);
    terrorWindLfo.start(ahora);
    terrorStringOsc1.start(ahora);
    terrorStringOsc2.start(ahora);
    terrorVibratoLfo.start(ahora);

    this.droneOsc1 = droneOsc1;
    this.droneOsc2 = droneOsc2;
    this.droneFilter = droneFilter;
    this.filterLfo = filterLfo;
    this.filterLfoDepth = filterLfoDepth;
    this.dangerOsc = dangerOsc;
    this.dangerPulseLfo = dangerPulseLfo;
    this.dangerGain = dangerGain;
    this.terrorWindSource = terrorWindSource;
    this.terrorWindLfo = terrorWindLfo;
    this.terrorStringOsc1 = terrorStringOsc1;
    this.terrorStringOsc2 = terrorStringOsc2;
    this.terrorVibratoLfo = terrorVibratoLfo;
    this.terrorGain = terrorGain;

    this.droneNodes = [
      droneFilter,
      filterLfoDepth,
      droneGain1,
      droneGain2,
      droneDryGain,
      droneReverbSend,
      dangerFilter,
      dangerPulseVca,
      dangerPulseDepth,
      dangerGain,
      dangerReverbSend,
      terrorWindFilter,
      terrorWindLfoDepth,
      terrorWindLevel,
      terrorVibratoDepth,
      terrorStringFilter,
      terrorStringLevel,
      terrorGain,
      terrorReverbSend,
      drumBus,
      drumReverbSend,
      chaseBus,
      chaseReverbSend,
      sportBus,
      sportReverbSend,
      joyBus,
      joyReverbSend,
      reverbBus,
      convolver,
      reverbToneFilter,
      reverbWetGain,
      echoDelay,
      echoFilter,
      echoFeedback,
      echoWetGain,
      masterGain,
    ];

    this.activo = true;

    if (esAlegre) {
      this.iniciarSecuenciadorAlegre();
    } else if (esDeportivo) {
      this.iniciarSecuenciadorDeportivo();
    } else if (esPersecucion) {
      this.iniciarSecuenciadorPersecucion();
    } else if (esSalvaje) {
      this.iniciarSecuenciadorTambores();
    }

    this.programarSiguienteNotaMisterio(
      esAlegre
        ? 240
        : esDeportivo
          ? 450
          : esPersecucion
            ? 850
            : esSalvaje
              ? 1100
              : esTerror
                ? 550
                : esPeligro
                  ? 900
                  : 4000 + Math.random() * 2500
    );

    return true;
  }

  /**
   * Cambia suavemente entre "misterio", "peligro" (bandidos),
   * "terror" (casonas embrujadas), "salvaje" (dinosaurios con tambores tribales),
   * "persecucion" (Monstruos), "deportivo" (Competencias Históricas) y
   * "alegre" (Saberes, Ciencia y Arte desbloqueados).
   */
  public establecerModo(modo: ModoMusica): void {
    if (this.modoActual === modo) return;
    this.modoActual = modo;

    if (!this.activo) return;
    this.aplicarParametrosModo();

    if (modo === "alegre") {
      this.detenerSecuenciadorTambores();
      this.detenerSecuenciadorPersecucion();
      this.detenerSecuenciadorDeportivo();
      this.iniciarSecuenciadorAlegre();
      this.programarSiguienteNotaMisterio(220);
    } else if (modo === "deportivo") {
      this.detenerSecuenciadorTambores();
      this.detenerSecuenciadorPersecucion();
      this.detenerSecuenciadorAlegre();
      this.iniciarSecuenciadorDeportivo();
      this.programarSiguienteNotaMisterio(420);
    } else if (modo === "persecucion") {
      this.detenerSecuenciadorTambores();
      this.detenerSecuenciadorDeportivo();
      this.detenerSecuenciadorAlegre();
      this.iniciarSecuenciadorPersecucion();
      this.programarSiguienteNotaMisterio(700);
    } else if (modo === "salvaje") {
      this.detenerSecuenciadorPersecucion();
      this.detenerSecuenciadorDeportivo();
      this.detenerSecuenciadorAlegre();
      this.iniciarSecuenciadorTambores();
      this.programarSiguienteNotaMisterio(950);
    } else {
      this.detenerSecuenciadorTambores();
      this.detenerSecuenciadorPersecucion();
      this.detenerSecuenciadorDeportivo();
      this.detenerSecuenciadorAlegre();
      if (modo === "terror") {
        this.programarSiguienteNotaMisterio(280);
      } else if (modo === "peligro") {
        this.programarSiguienteNotaMisterio(350);
      } else {
        this.programarSiguienteNotaMisterio();
      }
    }
  }

  private aplicarParametrosModo(): void {
    const ctx = this.ctx;
    if (!ctx || !this.activo) return;

    const ahora = ctx.currentTime;
    const esPeligro = this.modoActual === "peligro";
    const esTerror = this.modoActual === "terror";
    const esSalvaje = this.modoActual === "salvaje";
    const esPersecucion = this.modoActual === "persecucion";
    const esDeportivo = this.modoActual === "deportivo";
    const esAlegre = this.modoActual === "alegre";
    const rampa = esAlegre
      ? 0.28
      : esDeportivo
        ? 0.32
        : esPersecucion
          ? 0.28
          : esSalvaje
            ? 0.4
            : esTerror
              ? 0.45
              : esPeligro
                ? 0.55
                : 0.9;

    try {
      if (this.droneOsc1) {
        this.droneOsc1.frequency.cancelScheduledValues(ahora);
        this.droneOsc1.frequency.setValueAtTime(
          this.droneOsc1.frequency.value,
          ahora
        );
        this.droneOsc1.frequency.exponentialRampToValueAtTime(
          esAlegre
            ? FREQ_DRONE_ALEGRE_SOL
            : esDeportivo
              ? FREQ_DRONE_DEPORTIVO_DO
              : esTerror
                ? FREQ_TERROR_DRONE_1
                : FREQ_DRONE_RE_GRAVE,
          ahora + rampa
        );
      }

      if (this.droneOsc2) {
        this.droneOsc2.frequency.cancelScheduledValues(ahora);
        this.droneOsc2.frequency.setValueAtTime(
          this.droneOsc2.frequency.value,
          ahora
        );
        this.droneOsc2.frequency.exponentialRampToValueAtTime(
          esAlegre
            ? FREQ_DRONE_ALEGRE_RE
            : esDeportivo
              ? FREQ_DRONE_DEPORTIVO_SOL
              : esPersecucion
                ? FREQ_DRONE_PERSECUCION_SEMITONO
                : esSalvaje
                  ? FREQ_DRONE_SALVAJE_QUINTA
                  : esTerror
                    ? FREQ_TERROR_DRONE_2
                    : esPeligro
                      ? FREQ_DRONE_PELIGRO_TRITONO
                      : FREQ_DRONE_DO_SOSTENIDO,
          ahora + rampa
        );
      }

      if (this.droneFilter) {
        this.droneFilter.frequency.cancelScheduledValues(ahora);
        this.droneFilter.frequency.setValueAtTime(
          Math.max(80, this.droneFilter.frequency.value),
          ahora
        );
        this.droneFilter.frequency.exponentialRampToValueAtTime(
          esAlegre
            ? 360
            : esDeportivo
              ? 320
              : esPersecucion
                ? 620
                : esSalvaje
                  ? 520
                  : esPeligro
                    ? 430
                    : esTerror
                      ? 310
                      : 230,
          ahora + rampa
        );
        this.droneFilter.Q.cancelScheduledValues(ahora);
        this.droneFilter.Q.setValueAtTime(this.droneFilter.Q.value, ahora);
        this.droneFilter.Q.linearRampToValueAtTime(
          esAlegre
            ? 1.1
            : esDeportivo
              ? 1.2
              : esTerror
                ? 7.8
                : esPeligro
                  ? 6.2
                  : esPersecucion
                    ? 5.6
                    : esSalvaje
                      ? 2.8
                      : 3.4,
          ahora + rampa
        );
      }

      if (this.filterLfo) {
        this.filterLfo.frequency.cancelScheduledValues(ahora);
        this.filterLfo.frequency.setValueAtTime(
          this.filterLfo.frequency.value,
          ahora
        );
        this.filterLfo.frequency.linearRampToValueAtTime(
          esAlegre
            ? 0.45
            : esDeportivo
              ? 0.5
              : esPersecucion
                ? 1.85
                : esSalvaje
                  ? 0.62
                  : esPeligro
                    ? 0.38
                    : esTerror
                      ? 0.21
                      : 0.075,
          ahora + rampa
        );
      }

      if (this.filterLfoDepth) {
        this.filterLfoDepth.gain.cancelScheduledValues(ahora);
        this.filterLfoDepth.gain.setValueAtTime(
          this.filterLfoDepth.gain.value,
          ahora
        );
        this.filterLfoDepth.gain.linearRampToValueAtTime(
          esAlegre
            ? 55
            : esDeportivo
              ? 60
              : esPersecucion
                ? 260
                : esSalvaje
                  ? 210
                  : esPeligro
                    ? 190
                    : esTerror
                      ? 160
                      : 125,
          ahora + rampa
        );
      }

      if (this.dangerGain) {
        this.dangerGain.gain.cancelScheduledValues(ahora);
        this.dangerGain.gain.setValueAtTime(
          Math.max(0.0001, this.dangerGain.gain.value),
          ahora
        );
        this.dangerGain.gain.exponentialRampToValueAtTime(
          esPeligro ? 0.28 : 0.0001,
          ahora + rampa
        );
      }

      if (this.terrorGain) {
        this.terrorGain.gain.cancelScheduledValues(ahora);
        this.terrorGain.gain.setValueAtTime(
          Math.max(0.0001, this.terrorGain.gain.value),
          ahora
        );
        this.terrorGain.gain.exponentialRampToValueAtTime(
          esTerror ? 0.34 : 0.0001,
          ahora + rampa
        );
      }

      if (this.drumBus) {
        this.drumBus.gain.cancelScheduledValues(ahora);
        this.drumBus.gain.setValueAtTime(
          Math.max(0.0001, this.drumBus.gain.value),
          ahora
        );
        this.drumBus.gain.exponentialRampToValueAtTime(
          esSalvaje ? 0.92 : 0.0001,
          ahora + rampa
        );
      }

      if (this.chaseBus) {
        this.chaseBus.gain.cancelScheduledValues(ahora);
        this.chaseBus.gain.setValueAtTime(
          Math.max(0.0001, this.chaseBus.gain.value),
          ahora
        );
        this.chaseBus.gain.exponentialRampToValueAtTime(
          esPersecucion ? 0.96 : 0.0001,
          ahora + rampa
        );
      }

      if (this.sportBus) {
        this.sportBus.gain.cancelScheduledValues(ahora);
        this.sportBus.gain.setValueAtTime(
          Math.max(0.0001, this.sportBus.gain.value),
          ahora
        );
        this.sportBus.gain.exponentialRampToValueAtTime(
          esDeportivo ? 0.96 : 0.0001,
          ahora + rampa
        );
      }

      if (this.joyBus) {
        this.joyBus.gain.cancelScheduledValues(ahora);
        this.joyBus.gain.setValueAtTime(
          Math.max(0.0001, this.joyBus.gain.value),
          ahora
        );
        this.joyBus.gain.exponentialRampToValueAtTime(
          esAlegre ? 0.98 : 0.0001,
          ahora + rampa
        );
      }
    } catch {
      // Ignorar si el AudioContext fue cerrado durante la transición
    }
  }

  private iniciarSecuenciadorTambores(): void {
    if (typeof window === "undefined") return;
    if (this.drumIntervalId !== null) return;

    this.drumStepIndex = 0;
    this.tocarPasoTamborSalvaje(0);
    this.drumStepIndex = 1;

    this.drumIntervalId = window.setInterval(() => {
      if (!this.activo || this.modoActual !== "salvaje") {
        this.detenerSecuenciadorTambores();
        return;
      }
      this.tocarPasoTamborSalvaje(this.drumStepIndex);
      this.drumStepIndex = (this.drumStepIndex + 1) % 16;
    }, PASO_TAMBOR_SALVAJE_MS);
  }

  private detenerSecuenciadorTambores(): void {
    if (this.drumIntervalId !== null) {
      window.clearInterval(this.drumIntervalId);
      this.drumIntervalId = null;
    }
  }

  private iniciarSecuenciadorPersecucion(): void {
    if (typeof window === "undefined") return;
    if (this.chaseIntervalId !== null) return;

    this.chaseStepIndex = 0;
    this.tocarPasoPersecucion(0);
    this.chaseStepIndex = 1;

    this.chaseIntervalId = window.setInterval(() => {
      if (!this.activo || this.modoActual !== "persecucion") {
        this.detenerSecuenciadorPersecucion();
        return;
      }
      this.tocarPasoPersecucion(this.chaseStepIndex);
      this.chaseStepIndex = (this.chaseStepIndex + 1) % 16;
    }, PASO_PERSECUCION_MS);
  }

  private detenerSecuenciadorPersecucion(): void {
    if (this.chaseIntervalId !== null) {
      window.clearInterval(this.chaseIntervalId);
      this.chaseIntervalId = null;
    }
  }

  private iniciarSecuenciadorDeportivo(): void {
    if (typeof window === "undefined") return;
    if (this.sportIntervalId !== null) return;

    this.sportStepIndex = 0;
    this.tocarPasoDeportivo(0);
    this.sportStepIndex = 1;

    this.sportIntervalId = window.setInterval(() => {
      if (!this.activo || this.modoActual !== "deportivo") {
        this.detenerSecuenciadorDeportivo();
        return;
      }
      this.tocarPasoDeportivo(this.sportStepIndex);
      this.sportStepIndex = (this.sportStepIndex + 1) % 16;
    }, PASO_DEPORTIVO_MS);
  }

  private detenerSecuenciadorDeportivo(): void {
    if (this.sportIntervalId !== null) {
      window.clearInterval(this.sportIntervalId);
      this.sportIntervalId = null;
    }
  }

  private iniciarSecuenciadorAlegre(): void {
    if (typeof window === "undefined") return;
    if (this.joyIntervalId !== null) return;

    this.joyStepIndex = 0;
    this.tocarPasoAlegre(0);
    this.joyStepIndex = 1;

    this.joyIntervalId = window.setInterval(() => {
      if (!this.activo || this.modoActual !== "alegre") {
        this.detenerSecuenciadorAlegre();
        return;
      }
      this.tocarPasoAlegre(this.joyStepIndex);
      this.joyStepIndex = (this.joyStepIndex + 1) % 16;
    }, PASO_ALEGRE_MS);
  }

  private detenerSecuenciadorAlegre(): void {
    if (this.joyIntervalId !== null) {
      window.clearInterval(this.joyIntervalId);
      this.joyIntervalId = null;
    }
  }

  /**
   * Secuenciador muy alegre y festivo (~134 BPM en Sol Mayor) para
   * "Saberes, Ciencia y Arte": celesta/marimba brillante, bajo bailarín,
   * pulso ligero y pandereta luminosa.
   */
  private tocarPasoAlegre(paso: number): void {
    const ctx = this.ctx;
    const joyBus = this.joyBus;
    if (!ctx || !joyBus || !this.activo) return;

    // 1. Pulso suave y alegre en los tiempos fuertes
    if (paso === 0 || paso === 4 || paso === 8 || paso === 12) {
      this.sintetizarPulsoAlegre(paso === 0 || paso === 8 ? 0.88 : 0.68);
    }

    // 2. Pandereta chispeante en contratiempo
    if (paso === 2 || paso === 6 || paso === 10 || paso === 14 || paso === 15) {
      this.sintetizarPanderetaAlegre(paso % 2 === 0 ? 0.22 : 0.14);
    }

    // 3. Bajo saltarín en Sol Mayor
    const freqBajo = BAJO_ALEGRE_HZ[paso % BAJO_ALEGRE_HZ.length];
    if (freqBajo > 0) {
      this.sintetizarBajoAlegre(freqBajo, paso % 4 === 0 ? 0.92 : 0.7);
    }

    // 4. Melodía radiante de celesta / marimba
    const freqMel = MELODIA_ALEGRE_HZ[paso % MELODIA_ALEGRE_HZ.length];
    if (freqMel > 0) {
      this.sintetizarCelestaAlegre(
        freqMel,
        paso === 0 || paso === 4 || paso === 15 ? 0.98 : 0.76
      );
    }
  }

  private sintetizarPulsoAlegre(fuerza: number): void {
    const ctx = this.ctx;
    const joyBus = this.joyBus;
    if (!ctx || !joyBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, ahora);
    osc.frequency.exponentialRampToValueAtTime(54, ahora + 0.11);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.32 * fuerza, ahora + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.14);

    osc.connect(env);
    env.connect(joyBus);

    osc.start(ahora);
    osc.stop(ahora + 0.16);
    osc.onended = () => {
      try {
        osc.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarPanderetaAlegre(volumen: number): void {
    const ctx = this.ctx;
    const joyBus = this.joyBus;
    const buf = this.shakerNoiseBuffer;
    if (!ctx || !joyBus || !buf) return;

    const ahora = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(7200, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(volumen, ahora + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.06);

    src.connect(hp);
    hp.connect(env);
    env.connect(joyBus);

    src.start(ahora);
    src.stop(ahora + 0.075);
    src.onended = () => {
      try {
        src.disconnect();
        hp.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarBajoAlegre(freq: number, fuerza: number): void {
    const ctx = this.ctx;
    const joyBus = this.joyBus;
    if (!ctx || !joyBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, ahora);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.22 * fuerza, ahora + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.16);

    osc.connect(filter);
    filter.connect(env);
    env.connect(joyBus);

    osc.start(ahora);
    osc.stop(ahora + 0.18);
    osc.onended = () => {
      try {
        osc.disconnect();
        filter.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarCelestaAlegre(freq: number, fuerza: number): void {
    const ctx = this.ctx;
    const joyBus = this.joyBus;
    if (!ctx || !joyBus) return;

    const ahora = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, ahora);

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, ahora); // Brillo cristalino de glockenspiel

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.24, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.14 * fuerza, ahora + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.22);

    osc1.connect(env);
    osc2.connect(osc2Gain);
    osc2Gain.connect(env);
    env.connect(joyBus);

    osc1.start(ahora);
    osc2.start(ahora);
    osc1.stop(ahora + 0.24);
    osc2.stop(ahora + 0.24);
    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        osc2Gain.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  /**
   * Cascada festiva de campanas / arpa brillante en Sol Mayor al desbloquear Saberes, Ciencia y Arte.
   */
  private dispararFanfarriaAlegre(): void {
    const ctx = this.ctx;
    const joyBus = this.joyBus;
    if (!ctx || !joyBus || !this.activo) return;

    const notas =
      FANFARRIAS_ALEGRES_HZ[
        Math.floor(Math.random() * FANFARRIAS_ALEGRES_HZ.length)
      ];
    const baseTime = ctx.currentTime;

    notas.forEach((freq, idx) => {
      const inicio = baseTime + idx * 0.085;
      const esUltima = idx === notas.length - 1;
      const duracion = esUltima ? 0.72 : 0.2;

      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, inicio);

      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, inicio);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.2, inicio);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, inicio);
      env.gain.exponentialRampToValueAtTime(esUltima ? 0.13 : 0.095, inicio + 0.014);
      env.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);

      osc1.connect(env);
      osc2.connect(osc2Gain);
      osc2Gain.connect(env);
      env.connect(joyBus);

      osc1.start(inicio);
      osc2.start(inicio);
      osc1.stop(inicio + duracion + 0.05);
      osc2.stop(inicio + duracion + 0.05);
      osc1.onended = () => {
        try {
          osc1.disconnect();
          osc2.disconnect();
          osc2Gain.disconnect();
          env.disconnect();
        } catch {
          // Ignorar
        }
      };
    });
  }

  /**
   * Secuenciador alegre y enérgico (125 BPM en Do Mayor) para puntos de
   * "Competencias Históricas": bombo de estadio, palmas/caja, hi-hat vivo,
   * bajo saltarín y melodía brillante tipo transmisión deportiva.
   */
  private tocarPasoDeportivo(paso: number): void {
    const ctx = this.ctx;
    const sportBus = this.sportBus;
    if (!ctx || !sportBus || !this.activo) return;

    // 1. Bombo alegre de estadio (four-on-the-floor + empuje final)
    if (paso === 0 || paso === 4 || paso === 8 || paso === 12 || paso === 14) {
      this.sintetizarBomboDeportivo(paso === 14 ? 0.65 : 0.95);
    }

    // 2. Palmas / caja enérgica en 2 y 4 (ritmo de tribuna)
    if (paso === 4 || paso === 12) {
      this.sintetizarPalmaDeportiva(0.85);
    }

    // 3. Hi-hat saltarín en contratempo
    if (paso === 2 || paso === 6 || paso === 10 || paso === 14 || paso === 7 || paso === 15) {
      this.sintetizarHiHatDeportivo(paso % 2 === 0 ? 0.24 : 0.14);
    }

    // 4. Bajo alegre saltarín en Do Mayor
    const freqBajo = BAJO_DEPORTIVO_HZ[paso % BAJO_DEPORTIVO_HZ.length];
    if (freqBajo > 0) {
      this.sintetizarBajoDeportivo(freqBajo, paso % 4 === 0 ? 0.95 : 0.72);
    }

    // 5. Melodía/arpegio brillante en Do Mayor
    const freqMel = MELODIA_DEPORTIVA_HZ[paso % MELODIA_DEPORTIVA_HZ.length];
    if (freqMel > 0) {
      this.sintetizarPluckDeportivo(freqMel, paso === 0 || paso === 7 ? 0.95 : 0.72);
    }
  }

  private sintetizarBomboDeportivo(fuerza: number): void {
    const ctx = this.ctx;
    const sportBus = this.sportBus;
    if (!ctx || !sportBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(132, ahora);
    osc.frequency.exponentialRampToValueAtTime(48, ahora + 0.12);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.42 * fuerza, ahora + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.16);

    osc.connect(env);
    env.connect(sportBus);

    osc.start(ahora);
    osc.stop(ahora + 0.18);
    osc.onended = () => {
      try {
        osc.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarPalmaDeportiva(fuerza: number): void {
    const ctx = this.ctx;
    const sportBus = this.sportBus;
    const buf = this.shakerNoiseBuffer;
    if (!ctx || !sportBus || !buf) return;

    const ahora = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1450, ahora);
    bp.Q.setValueAtTime(1.1, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.28 * fuerza, ahora + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.11);

    src.connect(bp);
    bp.connect(env);
    env.connect(sportBus);

    src.start(ahora);
    src.stop(ahora + 0.13);
    src.onended = () => {
      try {
        src.disconnect();
        bp.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarHiHatDeportivo(volumen: number): void {
    const ctx = this.ctx;
    const sportBus = this.sportBus;
    const buf = this.shakerNoiseBuffer;
    if (!ctx || !sportBus || !buf) return;

    const ahora = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(6400, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(volumen, ahora + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.055);

    src.connect(hp);
    hp.connect(env);
    env.connect(sportBus);

    src.start(ahora);
    src.stop(ahora + 0.07);
    src.onended = () => {
      try {
        src.disconnect();
        hp.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarBajoDeportivo(freq: number, fuerza: number): void {
    const ctx = this.ctx;
    const sportBus = this.sportBus;
    if (!ctx || !sportBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, ahora);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(980, ahora);
    filter.frequency.exponentialRampToValueAtTime(320, ahora + 0.13);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.24 * fuerza, ahora + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.16);

    osc.connect(filter);
    filter.connect(env);
    env.connect(sportBus);

    osc.start(ahora);
    osc.stop(ahora + 0.18);
    osc.onended = () => {
      try {
        osc.disconnect();
        filter.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarPluckDeportivo(freq: number, fuerza: number): void {
    const ctx = this.ctx;
    const sportBus = this.sportBus;
    if (!ctx || !sportBus) return;

    const ahora = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, ahora);

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, ahora); // Armónico brillante

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.22, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.13 * fuerza, ahora + 0.007);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.17);

    osc1.connect(env);
    osc2.connect(osc2Gain);
    osc2Gain.connect(env);
    env.connect(sportBus);

    osc1.start(ahora);
    osc2.start(ahora);
    osc1.stop(ahora + 0.19);
    osc2.stop(ahora + 0.19);
    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        osc2Gain.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  /**
   * Fanfarria triunfal de bronces deportivos (arpegio ascendente brillante en tono mayor).
   */
  private dispararFanfarriaDeportiva(): void {
    const ctx = this.ctx;
    const sportBus = this.sportBus;
    if (!ctx || !sportBus || !this.activo) return;

    const notas =
      FANFARRIAS_DEPORTIVAS_HZ[
        Math.floor(Math.random() * FANFARRIAS_DEPORTIVAS_HZ.length)
      ];
    const baseTime = ctx.currentTime;

    notas.forEach((freq, idx) => {
      const inicio = baseTime + idx * 0.12;
      const esUltima = idx === notas.length - 1;
      const duracion = esUltima ? 0.62 : 0.15;

      const osc1 = ctx.createOscillator();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(freq, inicio);

      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 1.003, inicio); // Chorus cálido de trompeta

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2400, inicio);
      filter.Q.setValueAtTime(1.8, inicio);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, inicio);
      env.gain.exponentialRampToValueAtTime(esUltima ? 0.12 : 0.09, inicio + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(env);
      env.connect(sportBus);

      osc1.start(inicio);
      osc2.start(inicio);
      osc1.stop(inicio + duracion + 0.05);
      osc2.stop(inicio + duracion + 0.05);
      osc1.onended = () => {
        try {
          osc1.disconnect();
          osc2.disconnect();
          filter.disconnect();
          env.disconnect();
        } catch {
          // Ignorar
        }
      };
    });
  }

  /**
   * Secuenciador frenético de 16 pasos (~150 BPM) para puntos de "Monstruos":
   * latido cardíaco acelerado, ostinato de bajo frigio en semicorcheas,
   * ticks metálicos urgentes, golpes de caja y staccatos disonantes de cuerdas.
   */
  private tocarPasoPersecucion(paso: number): void {
    const ctx = this.ctx;
    const chaseBus = this.chaseBus;
    if (!ctx || !chaseBus || !this.activo) return;

    // 1. Bajo ostinato constante en semicorcheas (motor de persecución)
    const freqBajo = OSTINATO_PERSECUCION_HZ[paso % OSTINATO_PERSECUCION_HZ.length];
    const acentoBajo = paso % 4 === 0 ? 1.0 : paso % 2 === 0 ? 0.72 : 0.52;
    this.sintetizarBajoPersecucion(freqBajo, acentoBajo);

    // 2. Pulso cardíaco acelerado / bombo de persecución (doble golpe apremiante)
    if (paso === 0 || paso === 2 || paso === 4 || paso === 8 || paso === 10 || paso === 12) {
      const fuerza = paso === 0 || paso === 8 ? 1.0 : 0.76;
      this.sintetizarBomboPersecucion(fuerza);
    }

    // 3. Golpe tenso de caja / rim metálico en contratempo y remates
    if (paso === 4 || paso === 12 || paso === 14) {
      this.sintetizarCajaPersecucion(paso === 14 ? 0.58 : 0.82);
    } else if (paso % 2 === 1) {
      // Tick metálico acelerado (sensación de reloj / fuga)
      this.sintetizarTickPersecucion(paso === 7 || paso === 15 ? 0.24 : 0.14);
    }

    // 4. Golpes staccato de cuerdas tensas de thriller
    if (paso === 0 || paso === 6 || paso === 8 || paso === 14) {
      const freqCuerda = paso === 6 || paso === 14 ? 466.16 : 440.0; // Bb4 / A4
      this.sintetizarStabCuerdasPersecucion(freqCuerda, paso === 0 || paso === 8 ? 0.72 : 0.56);
    }
  }

  private sintetizarBajoPersecucion(freq: number, fuerza: number): void {
    const ctx = this.ctx;
    const chaseBus = this.chaseBus;
    if (!ctx || !chaseBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, ahora);

    const sub = ctx.createOscillator();
    sub.type = "square";
    sub.frequency.setValueAtTime(freq * 0.5, ahora);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.32, ahora);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1150 * fuerza, ahora);
    filter.frequency.exponentialRampToValueAtTime(190, ahora + 0.085);
    filter.Q.setValueAtTime(4.2, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.24 * fuerza, ahora + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.095);

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(chaseBus);

    osc.start(ahora);
    sub.start(ahora);
    osc.stop(ahora + 0.11);
    sub.stop(ahora + 0.11);

    osc.onended = () => {
      try {
        osc.disconnect();
        sub.disconnect();
        subGain.disconnect();
        filter.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarBomboPersecucion(fuerza: number): void {
    const ctx = this.ctx;
    const chaseBus = this.chaseBus;
    if (!ctx || !chaseBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(112, ahora);
    osc.frequency.exponentialRampToValueAtTime(36, ahora + 0.14);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.52 * fuerza, ahora + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.18);

    osc.connect(env);
    env.connect(chaseBus);

    osc.start(ahora);
    osc.stop(ahora + 0.2);
    osc.onended = () => {
      try {
        osc.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarCajaPersecucion(fuerza: number): void {
    const ctx = this.ctx;
    const chaseBus = this.chaseBus;
    const buf = this.shakerNoiseBuffer;
    if (!ctx || !chaseBus || !buf) return;

    const ahora = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(1850, ahora);
    hp.Q.setValueAtTime(1.6, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.32 * fuerza, ahora + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.09);

    src.connect(hp);
    hp.connect(env);
    env.connect(chaseBus);

    src.start(ahora);
    src.stop(ahora + 0.11);
    src.onended = () => {
      try {
        src.disconnect();
        hp.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarTickPersecucion(volumen: number): void {
    const ctx = this.ctx;
    const chaseBus = this.chaseBus;
    const buf = this.shakerNoiseBuffer;
    if (!ctx || !chaseBus || !buf) return;

    const ahora = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = "highpass";
    bp.frequency.setValueAtTime(4800, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(volumen, ahora + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.042);

    src.connect(bp);
    bp.connect(env);
    env.connect(chaseBus);

    src.start(ahora);
    src.stop(ahora + 0.05);
    src.onended = () => {
      try {
        src.disconnect();
        bp.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarStabCuerdasPersecucion(freqBase: number, fuerza: number): void {
    const ctx = this.ctx;
    const chaseBus = this.chaseBus;
    if (!ctx || !chaseBus) return;

    const ahora = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(freqBase, ahora);

    const osc2 = ctx.createOscillator();
    osc2.type = "sawtooth";
    osc2.frequency.setValueAtTime(freqBase * 1.0595, ahora); // Segunda menor tensa

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, ahora);
    filter.Q.setValueAtTime(2.6, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.11 * fuerza, ahora + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.14);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(chaseBus);

    osc1.start(ahora);
    osc2.start(ahora);
    osc1.stop(ahora + 0.16);
    osc2.stop(ahora + 0.16);
    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        filter.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  /**
   * Stinger agudo y ascendente de persecución (cuerdas/metales chirriantes de suspenso).
   */
  private dispararStingerPersecucion(): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const reverbBus = this.reverbBus;
    if (!ctx || !masterGain || !reverbBus || !this.activo) return;

    const ahora = ctx.currentTime;
    const freq =
      NOTAS_PERSECUCION_HZ[
        Math.floor(Math.random() * NOTAS_PERSECUCION_HZ.length)
      ];
    const duracion = 0.72 + Math.random() * 0.45;

    const osc1 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(freq * 0.92, ahora);
    osc1.frequency.exponentialRampToValueAtTime(freq * 1.12, ahora + duracion);

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 0.92 * 1.0595, ahora);
    osc2.frequency.exponentialRampToValueAtTime(
      freq * 1.12 * 1.0595,
      ahora + duracion
    );

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2100, ahora);
    filter.Q.setValueAtTime(3.6, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.082, ahora + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

    const wet = ctx.createGain();
    wet.gain.setValueAtTime(0.75, ahora);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(masterGain);
    env.connect(wet);
    wet.connect(reverbBus);

    osc1.start(ahora);
    osc2.start(ahora);
    osc1.stop(ahora + duracion + 0.08);
    osc2.stop(ahora + duracion + 0.08);
    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        filter.disconnect();
        env.disconnect();
        wet.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  /**
   * Secuenciador tribal de 16 pasos: bombos profundos tipo taiko,
   * toms salvajes en estéreo y sonajas selváticas.
   */
  private tocarPasoTamborSalvaje(paso: number): void {
    const ctx = this.ctx;
    const drumBus = this.drumBus;
    if (!ctx || !drumBus || !this.activo) return;

    const taikoSteps = new Set([0, 3, 6, 8, 11, 14]);
    if (taikoSteps.has(paso)) {
      const acento = paso === 0 || paso === 8 ? 1.0 : 0.72;
      this.sintetizarTamborTaiko(acento);
    }

    if (paso === 2 || paso === 10 || paso === 13) {
      this.sintetizarTomTribal(178, 92, -0.45, 0.56);
    } else if (paso === 5 || paso === 12 || paso === 15) {
      this.sintetizarTomTribal(236, 128, 0.45, paso === 15 ? 0.64 : 0.48);
    }

    if (paso % 2 === 0 || paso === 7 || paso === 15) {
      const vol = paso % 4 === 0 ? 0.24 : 0.14;
      this.sintetizarSonajaSelvatica(vol);
    }
  }

  private sintetizarTamborTaiko(fuerza: number): void {
    const ctx = this.ctx;
    const drumBus = this.drumBus;
    if (!ctx || !drumBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118 * (0.97 + Math.random() * 0.06), ahora);
    osc.frequency.exponentialRampToValueAtTime(42, ahora + 0.26);

    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = "triangle";
    bodyOsc.frequency.setValueAtTime(165, ahora);
    bodyOsc.frequency.exponentialRampToValueAtTime(58, ahora + 0.14);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.32, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.55 * fuerza, ahora + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.34);

    osc.connect(env);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(env);
    env.connect(drumBus);

    osc.start(ahora);
    bodyOsc.start(ahora);
    osc.stop(ahora + 0.36);
    bodyOsc.stop(ahora + 0.2);

    osc.onended = () => {
      try {
        osc.disconnect();
        bodyOsc.disconnect();
        bodyGain.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarTomTribal(
    freqInicio: number,
    freqFin: number,
    pan: number,
    fuerza: number
  ): void {
    const ctx = this.ctx;
    const drumBus = this.drumBus;
    if (!ctx || !drumBus) return;

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freqInicio, ahora);
    osc.frequency.exponentialRampToValueAtTime(freqFin, ahora + 0.16);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(720, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.36 * fuerza, ahora + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.22);

    osc.connect(filter);
    filter.connect(env);

    let salida: AudioNode = env;
    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(pan, ahora);
      env.connect(panner);
      salida = panner;
    }
    salida.connect(drumBus);

    osc.start(ahora);
    osc.stop(ahora + 0.24);
    osc.onended = () => {
      try {
        osc.disconnect();
        filter.disconnect();
        env.disconnect();
        if (salida !== env) salida.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private sintetizarSonajaSelvatica(volumen: number): void {
    const ctx = this.ctx;
    const drumBus = this.drumBus;
    const buf = this.shakerNoiseBuffer;
    if (!ctx || !drumBus || !buf) return;

    const ahora = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(3600 + Math.random() * 900, ahora);
    bp.Q.setValueAtTime(2.6, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(volumen, ahora + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.075);

    src.connect(bp);
    bp.connect(env);
    env.connect(drumBus);

    src.start(ahora);
    src.stop(ahora + 0.09);
    src.onended = () => {
      try {
        src.disconnect();
        bp.disconnect();
        env.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  /**
   * Llamada prehistórica salvaje (eco de flauta/cuerno ancestral sobre cañón jurásico).
   */
  private dispararLlamadaSalvaje(): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const reverbBus = this.reverbBus;
    if (!ctx || !masterGain || !reverbBus || !this.activo) return;

    const ahora = ctx.currentTime;
    const freq =
      NOTAS_SALVAJE_HZ[Math.floor(Math.random() * NOTAS_SALVAJE_HZ.length)];
    const duracion = 1.9 + Math.random() * 0.9;

    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq * 0.96, ahora);
    osc.frequency.exponentialRampToValueAtTime(freq, ahora + 0.22);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.98, ahora + duracion);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq * 1.8, ahora);
    filter.Q.setValueAtTime(3.2, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.11, ahora + 0.28);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

    const wet = ctx.createGain();
    wet.gain.setValueAtTime(0.85, ahora);

    osc.connect(filter);
    filter.connect(env);
    env.connect(masterGain);
    env.connect(wet);
    wet.connect(reverbBus);

    osc.start(ahora);
    osc.stop(ahora + duracion + 0.1);
    osc.onended = () => {
      try {
        osc.disconnect();
        filter.disconnect();
        env.disconnect();
        wet.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private programarSiguienteNotaMisterio(retardoPersonalizadoMs?: number): void {
    if (!this.activo || typeof window === "undefined") return;

    if (this.chimeTimerId !== null) {
      window.clearTimeout(this.chimeTimerId);
    }

    const esAlegre = this.modoActual === "alegre";
    const esDeportivo = this.modoActual === "deportivo";
    const esPersecucion = this.modoActual === "persecucion";
    const esSalvaje = this.modoActual === "salvaje";
    const esTerror = this.modoActual === "terror";
    const esPeligro = this.modoActual === "peligro";
    const minMs = esAlegre
      ? MIN_INTERVALO_ALEGRE_MS
      : esDeportivo
        ? MIN_INTERVALO_DEPORTIVO_MS
        : esPersecucion
          ? MIN_INTERVALO_PERSECUCION_MS
          : esSalvaje
            ? MIN_INTERVALO_SALVAJE_MS
            : esTerror
              ? MIN_INTERVALO_TERROR_MS
              : esPeligro
                ? MIN_INTERVALO_PELIGRO_MS
                : MIN_INTERVALO_MISTERIO_MS;
    const maxMs = esAlegre
      ? MAX_INTERVALO_ALEGRE_MS
      : esDeportivo
        ? MAX_INTERVALO_DEPORTIVO_MS
        : esPersecucion
          ? MAX_INTERVALO_PERSECUCION_MS
          : esSalvaje
            ? MAX_INTERVALO_SALVAJE_MS
            : esTerror
              ? MAX_INTERVALO_TERROR_MS
              : esPeligro
                ? MAX_INTERVALO_PELIGRO_MS
                : MAX_INTERVALO_MISTERIO_MS;

    const esperaMs =
      retardoPersonalizadoMs ?? minMs + Math.random() * (maxMs - minMs);

    this.chimeTimerId = window.setTimeout(() => {
      this.chimeTimerId = null;
      if (!this.activo) return;
      if (this.modoActual === "alegre") {
        this.dispararFanfarriaAlegre();
      } else if (this.modoActual === "deportivo") {
        this.dispararFanfarriaDeportiva();
      } else if (this.modoActual === "persecucion") {
        this.dispararStingerPersecucion();
      } else if (this.modoActual === "salvaje") {
        this.dispararLlamadaSalvaje();
      } else if (this.modoActual === "terror") {
        this.dispararEventoTerror();
      } else {
        this.dispararNotaAgudaMisterio();
      }
      this.programarSiguienteNotaMisterio();
    }, esperaMs);
  }

  /**
   * Dispara efectos espeluznantes aleatorios en modo "terror":
   * alterna entre glissandos metálicos tipo waterphone y golpes huecos lejanos
   * como pasos o puertas cerrándose en una casona embrujada.
   */
  private dispararEventoTerror(): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const reverbBus = this.reverbBus;
    if (!ctx || !masterGain || !reverbBus || !this.activo) return;

    const ahora = ctx.currentTime;
    const esGolpeEspectral = Math.random() < 0.38;

    if (esGolpeEspectral) {
      // Golpe hueco lejano / paso fantasmal en corredor oscuro
      const oscThud = ctx.createOscillator();
      oscThud.type = "sine";
      oscThud.frequency.setValueAtTime(76 + Math.random() * 18, ahora);
      oscThud.frequency.exponentialRampToValueAtTime(30, ahora + 0.42);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, ahora);
      env.gain.exponentialRampToValueAtTime(0.22, ahora + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.55);

      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.95, ahora);

      oscThud.connect(env);
      env.connect(masterGain);
      env.connect(wet);
      wet.connect(reverbBus);

      oscThud.start(ahora);
      oscThud.stop(ahora + 0.65);
      oscThud.onended = () => {
        try {
          oscThud.disconnect();
          env.disconnect();
          wet.disconnect();
        } catch {
          // Ignorar
        }
      };
      return;
    }

    // Glissando espectral tipo waterphone / metal frotado de cine de terror
    let idx = Math.floor(Math.random() * NOTAS_TERROR_HZ.length);
    if (idx === this.ultimaNotaIdx) {
      idx = (idx + 1) % NOTAS_TERROR_HZ.length;
    }
    this.ultimaNotaIdx = idx;
    const freqBase = NOTAS_TERROR_HZ[idx];
    const duracion = 2.8 + Math.random() * 1.4;

    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freqBase, ahora);
    osc1.frequency.exponentialRampToValueAtTime(
      freqBase * (0.86 + Math.random() * 0.08),
      ahora + duracion
    );

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freqBase * 1.059, ahora); // Segunda menor disonante
    osc2.frequency.exponentialRampToValueAtTime(
      freqBase * 0.94,
      ahora + duracion
    );

    const vib = ctx.createOscillator();
    vib.type = "sine";
    vib.frequency.setValueAtTime(6.5, ahora);
    const vibGain = ctx.createGain();
    vibGain.gain.setValueAtTime(22, ahora);
    vib.connect(vibGain);
    vibGain.connect(osc1.detune);
    vibGain.connect(osc2.detune);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.45, ahora);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1750, ahora);
    filter.Q.setValueAtTime(3.2, ahora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(0.062, ahora + 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

    const wet = ctx.createGain();
    wet.gain.setValueAtTime(1.0, ahora);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);

    let salida: AudioNode = env;
    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime((Math.random() - 0.5) * 1.2, ahora);
      env.connect(panner);
      salida = panner;
    }

    salida.connect(wet);
    wet.connect(reverbBus);

    osc1.start(ahora);
    osc2.start(ahora);
    vib.start(ahora);
    osc1.stop(ahora + duracion + 0.12);
    osc2.stop(ahora + duracion + 0.12);
    vib.stop(ahora + duracion + 0.12);

    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        vib.disconnect();
        vibGain.disconnect();
        osc2Gain.disconnect();
        filter.disconnect();
        env.disconnect();
        wet.disconnect();
        if (salida !== env) salida.disconnect();
      } catch {
        // Ignorar
      }
    };
  }

  private dispararNotaAgudaMisterio(): void {
    const ctx = this.ctx;
    const masterGain = this.masterGain;
    const reverbBus = this.reverbBus;
    if (!ctx || !masterGain || !reverbBus || !this.activo) return;

    const esPeligro = this.modoActual === "peligro";
    const paleta = esPeligro ? NOTAS_PELIGRO_HZ : NOTAS_MISTERIO_HZ;

    let idx = Math.floor(Math.random() * paleta.length);
    if (idx === this.ultimaNotaIdx) {
      idx = (idx + 1 + Math.floor(Math.random() * 2)) % paleta.length;
    }
    this.ultimaNotaIdx = idx;
    const freq = paleta[idx];

    const ahora = ctx.currentTime;
    const ataque = esPeligro
      ? 0.18 + Math.random() * 0.25
      : 0.75 + Math.random() * 0.45;
    const duracion = esPeligro
      ? 2.6 + Math.random() * 1.2
      : 3.8 + Math.random() * 1.6;
    const picoGain = esPeligro
      ? 0.068 + Math.random() * 0.025
      : 0.048 + Math.random() * 0.022;

    const oscPrincipal = ctx.createOscillator();
    oscPrincipal.type = esPeligro ? "triangle" : "sine";
    oscPrincipal.frequency.setValueAtTime(freq, ahora);
    if (esPeligro) {
      oscPrincipal.frequency.exponentialRampToValueAtTime(
        freq * 0.985,
        ahora + duracion
      );
    }

    const oscArmonico = ctx.createOscillator();
    oscArmonico.type = "triangle";
    oscArmonico.frequency.setValueAtTime(
      esPeligro ? freq * 1.414 : freq * 2,
      ahora
    );
    oscArmonico.detune.setValueAtTime((Math.random() - 0.5) * 14, ahora);

    const gainArmonico = ctx.createGain();
    gainArmonico.gain.setValueAtTime(esPeligro ? 0.22 : 0.14, ahora);

    const notaFilter = ctx.createBiquadFilter();
    notaFilter.type = "lowpass";
    notaFilter.frequency.setValueAtTime(esPeligro ? 3100 : 2600, ahora);

    const envGain = ctx.createGain();
    envGain.gain.setValueAtTime(0.0001, ahora);
    envGain.gain.exponentialRampToValueAtTime(picoGain, ahora + ataque);
    envGain.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

    const drySend = ctx.createGain();
    drySend.gain.setValueAtTime(0.32, ahora);

    const wetSend = ctx.createGain();
    wetSend.gain.setValueAtTime(0.95, ahora);

    oscPrincipal.connect(notaFilter);
    oscArmonico.connect(gainArmonico);
    gainArmonico.connect(notaFilter);

    let salidaNota: AudioNode = envGain;
    notaFilter.connect(envGain);

    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime((Math.random() - 0.5) * 0.9, ahora);
      envGain.connect(panner);
      salidaNota = panner;
    }

    salidaNota.connect(drySend);
    salidaNota.connect(wetSend);
    drySend.connect(masterGain);
    wetSend.connect(reverbBus);

    oscPrincipal.start(ahora);
    oscArmonico.start(ahora);
    oscPrincipal.stop(ahora + duracion + 0.1);
    oscArmonico.stop(ahora + duracion + 0.1);

    oscPrincipal.onended = () => {
      try {
        oscPrincipal.disconnect();
        oscArmonico.disconnect();
        gainArmonico.disconnect();
        notaFilter.disconnect();
        envGain.disconnect();
        drySend.disconnect();
        wetSend.disconnect();
        if (salidaNota !== envGain) {
          salidaNota.disconnect();
        }
      } catch {
        // Ignorar desconexiones repetidas
      }
    };
  }

  public detener(): void {
    if (!this.activo) return;
    this.activo = false;
    this.detenerSecuenciadorTambores();
    this.detenerSecuenciadorPersecucion();
    this.detenerSecuenciadorDeportivo();
    this.detenerSecuenciadorAlegre();

    if (this.chimeTimerId !== null) {
      window.clearTimeout(this.chimeTimerId);
      this.chimeTimerId = null;
    }

    const ctx = this.ctx;
    const masterGain = this.masterGain;

    if (ctx && masterGain) {
      const ahora = ctx.currentTime;
      try {
        masterGain.gain.cancelScheduledValues(ahora);
        masterGain.gain.setValueAtTime(
          Math.max(0.0001, masterGain.gain.value),
          ahora
        );
        masterGain.gain.exponentialRampToValueAtTime(
          0.0001,
          ahora + FADE_OUT_SEGUNDOS
        );
      } catch {
        // Ignorar si el contexto ya fue cerrado
      }

      if (typeof window !== "undefined") {
        this.stopCleanupTimerId = window.setTimeout(() => {
          this.stopCleanupTimerId = null;
          if (!this.activo) {
            this.limpiarNodosActivos();
          }
        }, Math.ceil((FADE_OUT_SEGUNDOS + 0.15) * 1000));
      } else {
        this.limpiarNodosActivos();
      }
    } else {
      this.limpiarNodosActivos();
    }
  }

  private limpiarNodosActivos(): void {
    const sources: Array<OscillatorNode | AudioBufferSourceNode | null> = [
      this.droneOsc1,
      this.droneOsc2,
      this.filterLfo,
      this.dangerOsc,
      this.dangerPulseLfo,
      this.terrorWindSource,
      this.terrorWindLfo,
      this.terrorStringOsc1,
      this.terrorStringOsc2,
      this.terrorVibratoLfo,
    ];
    for (const src of sources) {
      if (!src) continue;
      try {
        src.stop();
        src.disconnect();
      } catch {
        // Fuente ya detenida
      }
    }
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.droneFilter = null;
    this.filterLfo = null;
    this.filterLfoDepth = null;
    this.dangerOsc = null;
    this.dangerPulseLfo = null;
    this.dangerGain = null;
    this.terrorWindSource = null;
    this.terrorWindLfo = null;
    this.terrorStringOsc1 = null;
    this.terrorStringOsc2 = null;
    this.terrorVibratoLfo = null;
    this.terrorGain = null;
    this.drumBus = null;
    this.chaseBus = null;
    this.sportBus = null;
    this.joyBus = null;
    this.shakerNoiseBuffer = null;

    for (const node of this.droneNodes) {
      try {
        node.disconnect();
      } catch {
        // Nodo ya desconectado
      }
    }
    this.droneNodes = [];
    this.masterGain = null;
    this.reverbBus = null;
  }

  public async alternar(): Promise<boolean> {
    if (this.activo) {
      this.detener();
      return false;
    }
    return this.iniciar();
  }

  public destruir(): void {
    this.activo = false;
    this.detenerSecuenciadorTambores();
    this.detenerSecuenciadorPersecucion();
    this.detenerSecuenciadorDeportivo();
    this.detenerSecuenciadorAlegre();
    if (this.chimeTimerId !== null) {
      window.clearTimeout(this.chimeTimerId);
      this.chimeTimerId = null;
    }
    if (this.stopCleanupTimerId !== null) {
      window.clearTimeout(this.stopCleanupTimerId);
      this.stopCleanupTimerId = null;
    }
    this.limpiarNodosActivos();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const musicaMisterio = new GeneradorMusicaMisterio();

export function iniciarMusicaMisterio(modo?: ModoMusica): Promise<boolean> {
  return musicaMisterio.iniciar(modo);
}

export function detenerMusicaMisterio(): void {
  musicaMisterio.detener();
}

export function alternarMusicaMisterio(): Promise<boolean> {
  return musicaMisterio.alternar();
}

export function establecerModoMusicaMisterio(modo: ModoMusica): void {
  musicaMisterio.establecerModo(modo);
}

export function obtenerModoMusicaMisterio(): ModoMusica {
  return musicaMisterio.obtenerModo();
}

export function estaMusicaMisterioActiva(): boolean {
  return musicaMisterio.estaActiva();
}
