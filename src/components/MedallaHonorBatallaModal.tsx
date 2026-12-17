"use client";

import { useEffect, useId, useState } from "react";
import { Award, BookOpen, RotateCcw, Sparkles, Swords, X } from "lucide-react";
import type { BattleAnimationType, Treasure } from "@/types/game";

interface MedallaHonorBatallaModalProps {
  treasure: Treasure;
  isNewlyEarned: boolean;
  unlockedDate?: string;
  onOpenGrimoire?: () => void;
  onClose: () => void;
}

const ANIMATION_DURATION_MS = 3500;

function getBattleTacticalMeta(tipo?: BattleAnimationType): {
  etiqueta: string;
  fuerzaAzul: string;
  fuerzaRoja: string;
  flechaAzul1: string;
  flechaAzul2: string;
  flechaRoja: string;
  choqueX: number;
  choqueY: number;
} {
  switch (tipo) {
    case "plaza-artilleria":
      return {
        etiqueta: "Despliegue de Artillería · Plaza de Armas (1811)",
        fuerzaAzul: "Granaderos de la Junta",
        fuerzaRoja: "Amotinados de Figueroa",
        flechaAzul1: "M 70 175 Q 155 130, 238 118",
        flechaAzul2: "M 95 62 Q 175 88, 236 108",
        flechaRoja: "M 445 120 Q 360 116, 282 115",
        choqueX: 260,
        choqueY: 114,
      };
    case "acequias-cavalry":
      return {
        etiqueta: "Choque de Caballería · Las Tres Acequias (1814)",
        fuerzaAzul: "Columna de O'Higgins",
        fuerzaRoja: "Defensa de Carrera",
        flechaAzul1: "M 65 182 Q 165 162, 244 118",
        flechaAzul2: "M 75 132 Q 160 120, 240 112",
        flechaRoja: "M 450 75 Q 355 95, 282 110",
        choqueX: 262,
        choqueY: 114,
      };
    case "chacabuco-pincer":
      return {
        etiqueta: "Maniobra de Pinza · Cuesta de Chacabuco (1817)",
        fuerzaAzul: "Ejército de los Andes (Soler + O'Higgins)",
        fuerzaRoja: "Línea Realista de Maroto",
        flechaAzul1: "M 65 55 Q 190 42, 265 100",
        flechaAzul2: "M 68 188 Q 185 168, 258 126",
        flechaRoja: "M 448 116 Q 368 115, 290 114",
        choqueX: 272,
        choqueY: 114,
      };
    case "maipu-embrace":
      return {
        etiqueta: "Asalto Decisivo · Lomas de Maipú (1818)",
        fuerzaAzul: "Ejército Unido Libertador",
        fuerzaRoja: "División Realista de Osorio",
        flechaAzul1: "M 62 162 Q 170 118, 252 108",
        flechaAzul2: "M 105 196 Q 210 175, 272 132",
        flechaRoja: "M 452 84 Q 368 102, 292 112",
        choqueX: 270,
        choqueY: 116,
      };
    case "alameda-barricades":
      return {
        etiqueta: "Barricadas de la Alameda · Santa Lucía (1851)",
        fuerzaAzul: "Fuerzas de Gobierno (Bulnes)",
        fuerzaRoja: "Batallón Valdivia (Urriola)",
        flechaAzul1: "M 68 122 Q 165 118, 242 116",
        flechaAzul2: "M 92 178 Q 180 155, 244 128",
        flechaRoja: "M 442 74 Q 355 96, 282 112",
        choqueX: 262,
        choqueY: 116,
      };
    case "santiago-1891":
    default:
      return {
        etiqueta: "Ocupación de la Capital · Crisis de Agosto (1891)",
        fuerzaAzul: "Ejército Congresista",
        fuerzaRoja: "Guarnición de Santiago",
        flechaAzul1: "M 65 65 Q 175 82, 248 108",
        flechaAzul2: "M 65 178 Q 175 152, 248 124",
        flechaRoja: "M 446 118 Q 362 118, 284 116",
        choqueX: 266,
        choqueY: 116,
      };
  }
}

export function MedallaHonorBatallaModal({
  treasure,
  isNewlyEarned,
  unlockedDate,
  onOpenGrimoire,
  onClose,
}: MedallaHonorBatallaModalProps) {
  const [isAnimatingBattle, setIsAnimatingBattle] = useState<boolean>(isNewlyEarned);
  const [replayNonce, setReplayNonce] = useState<number>(0);
  const uid = useId().replace(/:/g, "");
  const tactical = getBattleTacticalMeta(treasure.tipoAnimacionBatalla);

  useEffect(() => {
    if (!isAnimatingBattle) return;
    const timer = window.setTimeout(() => {
      setIsAnimatingBattle(false);
    }, ANIMATION_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isAnimatingBattle, replayNonce]);

  const goldId = `honorGold-${uid}`;
  const prussianId = `honorPrussian-${uid}`;
  const honorName =
    treasure.medallaHonor ?? `Medalla al Honor: ${treasure.nombre}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="honor-medal-modal-title"
      data-testid="medalla-honor-batalla-modal"
      className="fixed inset-0 z-[2260] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-5"
    >
      <style>{`
        @keyframes battleArrowMarch {
          0% { stroke-dashoffset: 240; opacity: 0.25; }
          35% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes battleSmokeDrift {
          0% { transform: translate(0px, 8px) scale(0.7); opacity: 0; }
          35% { opacity: 0.52; }
          100% { transform: translate(16px, -18px) scale(1.38); opacity: 0; }
        }
        @keyframes battleFlashBurst {
          0%, 15%, 100% { transform: scale(0.2); opacity: 0; }
          25%, 55%, 80% { transform: scale(1.25); opacity: 0.95; }
          40%, 68% { transform: scale(0.5); opacity: 0.2; }
        }
        @keyframes saberLeftSwing {
          0% { transform: rotate(-42deg) translate(-18px, 12px); opacity: 0; }
          35% { transform: rotate(8deg) translate(0px, 0px); opacity: 1; }
          55% { transform: rotate(-4deg); }
          75% { transform: rotate(6deg); }
          100% { transform: rotate(0deg); opacity: 1; }
        }
        @keyframes saberRightSwing {
          0% { transform: rotate(42deg) translate(18px, 12px); opacity: 0; }
          35% { transform: rotate(-8deg) translate(0px, 0px); opacity: 1; }
          55% { transform: rotate(4deg); }
          75% { transform: rotate(-6deg); }
          100% { transform: rotate(0deg); opacity: 1; }
        }
        @keyframes battleProgressSweep {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

      <div className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-[28px] border-2 border-amber-400/85 bg-gradient-to-b from-[#1E3A8A] via-[#131d3b] to-[#1a0b12] p-1 shadow-[0_0_70px_rgba(220,38,38,0.35),0_25px_75px_rgba(0,0,0,0.95)]">
        <div className="relative rounded-[23px] border border-amber-300/35 bg-[#0b1124]/95 px-5 pb-5 pt-5 text-center">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/80 bg-gradient-to-r from-[#1E3A8A] via-[#7f1d1d] to-[#DC2626] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-100 shadow-lg">
            <Swords className="h-3.5 w-3.5 text-amber-300" />
            {isAnimatingBattle
              ? "Reconstrucción Táctica de Batalla"
              : "¡Medalla al Honor Concedida!"}
          </div>

          <h2
            id="honor-medal-modal-title"
            className="mt-2.5 font-display text-xl font-extrabold leading-snug text-amber-50 sm:text-2xl"
          >
            {isAnimatingBattle ? treasure.nombre : honorName}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-blue-200/80">
            {tactical.etiqueta}
          </p>

          {/* STAGE 1: 3.5-Second Tactical Battle Mini-Animation */}
          {isAnimatingBattle ? (
            <div
              key={`battle-anim-${replayNonce}`}
              data-testid="battle-tactical-animation"
              data-animation-type={treasure.tipoAnimacionBatalla ?? "santiago-1891"}
              className="mt-4 space-y-3"
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400/65 bg-gradient-to-br from-[#0e1b3d] via-[#151e36] to-[#2c0d14] p-2 shadow-inner">
                <svg
                  viewBox="0 0 520 230"
                  fill="none"
                  role="img"
                  aria-label={`Animación táctica: ${treasure.nombre}`}
                  className="h-48 w-full sm:h-52"
                >
                  {/* Tactical Topographic Grid */}
                  <rect
                    x="6"
                    y="6"
                    width="508"
                    height="218"
                    rx="10"
                    stroke="#fbbf24"
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                    opacity="0.4"
                  />
                  <path
                    d="M25 185 Q130 140, 260 158 T495 148"
                    stroke="#94a3b8"
                    strokeWidth="1.4"
                    opacity="0.24"
                  />
                  <path
                    d="M35 88 Q165 55, 290 82 T485 68"
                    stroke="#94a3b8"
                    strokeWidth="1.2"
                    opacity="0.2"
                  />

                  {/* Gunpowder Smoke Clouds */}
                  <g
                    style={{
                      animation: "battleSmokeDrift 3.2s ease-out infinite",
                      transformOrigin: `${tactical.choqueX - 55}px ${tactical.choqueY}px`,
                    }}
                  >
                    <circle cx={tactical.choqueX - 65} cy={tactical.choqueY + 22} r="32" fill="#e2e8f0" opacity="0.28" />
                    <circle cx={tactical.choqueX - 35} cy={tactical.choqueY + 14} r="24" fill="#cbd5e1" opacity="0.24" />
                  </g>
                  <g
                    style={{
                      animation: "battleSmokeDrift 2.9s ease-out 0.4s infinite",
                      transformOrigin: `${tactical.choqueX + 55}px ${tactical.choqueY}px`,
                    }}
                  >
                    <circle cx={tactical.choqueX + 62} cy={tactical.choqueY + 18} r="34" fill="#f1f5f9" opacity="0.25" />
                    <circle cx={tactical.choqueX + 28} cy={tactical.choqueY - 12} r="22" fill="#cbd5e1" opacity="0.22" />
                  </g>

                  {/* Tactical Advance Arrows (Prussian Blue + Flag Red) */}
                  <path
                    d={tactical.flechaAzul1}
                    stroke="#60a5fa"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="240"
                    style={{ animation: "battleArrowMarch 1.7s ease-out forwards" }}
                  />
                  <path
                    d={tactical.flechaAzul2}
                    stroke="#3b82f6"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray="240"
                    style={{ animation: "battleArrowMarch 2.0s ease-out 0.25s forwards" }}
                  />
                  <path
                    d={tactical.flechaRoja}
                    stroke="#ef4444"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="240"
                    style={{ animation: "battleArrowMarch 1.8s ease-out 0.15s forwards" }}
                  />

                  {/* Artillery Muzzle Flashes */}
                  <g
                    style={{
                      animation: "battleFlashBurst 1.3s ease-in-out infinite",
                      transformOrigin: `${tactical.choqueX - 88}px ${tactical.choqueY + 34}px`,
                    }}
                  >
                    <circle cx={tactical.choqueX - 88} cy={tactical.choqueY + 34} r="14" fill="#fde047" opacity="0.7" />
                    <circle cx={tactical.choqueX - 88} cy={tactical.choqueY + 34} r="7" fill="#ffffff" />
                  </g>
                  <g
                    style={{
                      animation: "battleFlashBurst 1.45s ease-in-out 0.45s infinite",
                      transformOrigin: `${tactical.choqueX + 92}px ${tactical.choqueY - 14}px`,
                    }}
                  >
                    <circle cx={tactical.choqueX + 92} cy={tactical.choqueY - 14} r="15" fill="#f97316" opacity="0.72" />
                    <circle cx={tactical.choqueX + 92} cy={tactical.choqueY - 14} r="7" fill="#fef08a" />
                  </g>

                  {/* Clashing Crossed Sabers & Sparks at Battle Epicenter */}
                  <g transform={`translate(${tactical.choqueX} ${tactical.choqueY})`}>
                    <g
                      style={{
                        animation: "battleFlashBurst 0.9s ease-in-out 0.5s infinite",
                        transformOrigin: "0px 0px",
                      }}
                    >
                      <polygon
                        points="0,-28 6,-8 26,0 6,8 0,28 -6,8 -26,0 -6,-8"
                        fill="#fef08a"
                        opacity="0.9"
                      />
                    </g>
                    <g
                      style={{
                        animation: "saberLeftSwing 1.4s ease-out forwards",
                        transformOrigin: "0px 0px",
                      }}
                    >
                      <path d="M-36 32 L30 -34 L36 -38 L34 -28 L-30 36 Z" fill="#f8fafc" stroke="#f59e0b" strokeWidth="1.2" />
                      <path d="M-38 22 L-22 38" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
                    </g>
                    <g
                      style={{
                        animation: "saberRightSwing 1.4s ease-out forwards",
                        transformOrigin: "0px 0px",
                      }}
                    >
                      <path d="M36 32 L-30 -34 L-36 -38 L-34 -28 L30 36 Z" fill="#e2e8f0" stroke="#f59e0b" strokeWidth="1.2" />
                      <path d="M38 22 L22 38" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
                    </g>
                  </g>

                  {/* Force Legend Pills */}
                  <g transform="translate(20 198)">
                    <circle cx="8" cy="6" r="5" fill="#60a5fa" />
                    <text x="19" y="10" fill="#dbeafe" fontFamily="sans-serif" fontSize="11" fontWeight="bold">
                      {tactical.fuerzaAzul}
                    </text>
                  </g>
                  <g transform="translate(285 198)">
                    <circle cx="8" cy="6" r="5" fill="#ef4444" />
                    <text x="19" y="10" fill="#fee2e2" fontFamily="sans-serif" fontSize="11" fontWeight="bold">
                      {tactical.fuerzaRoja}
                    </text>
                  </g>
                </svg>
              </div>

              {/* 3.5s Tactical Sequence Progress Bar */}
              <div className="space-y-1">
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90 ring-1 ring-amber-400/30">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1E3A8A] via-amber-400 to-[#DC2626]"
                    style={{
                      animation: `battleProgressSweep ${ANIMATION_DURATION_MS}ms linear forwards`,
                    }}
                  />
                </div>
                <p className="text-[11px] font-semibold text-amber-200/90 animate-pulse">
                  Choque de sables y descarga de artillería… preparando Medalla al Honor
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsAnimatingBattle(false)}
                data-testid="skip-battle-anim-btn"
                className="text-[11px] font-semibold text-slate-400 underline-offset-2 hover:text-amber-200 hover:underline cursor-pointer"
              >
                Ver Medalla al Honor ahora →
              </button>
            </div>
          ) : (
            /* STAGE 2: Individual Honor Medal Showcase */
            <div data-testid="honor-medal-showcase" className="mt-3">
              <div className="relative mx-auto my-3 flex h-40 w-40 items-center justify-center">
                <div className="absolute inset-2 rounded-full bg-amber-400/30 blur-2xl animate-pulse" />
                <svg
                  viewBox="0 0 220 220"
                  fill="none"
                  role="img"
                  aria-label={honorName}
                  className="relative h-36 w-36 drop-shadow-[0_10px_28px_rgba(251,191,36,0.58)]"
                >
                  <defs>
                    <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff4c4" />
                      <stop offset="45%" stopColor="#f59e0b" />
                      <stop offset="80%" stopColor="#b45309" />
                      <stop offset="100%" stopColor="#451a03" />
                    </linearGradient>
                    <radialGradient id={prussianId} cx="50%" cy="45%" r="58%">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="58%" stopColor="#1E3A8A" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </radialGradient>
                  </defs>

                  {/* Prussian Blue + Flag Red Military Ribbon */}
                  <path d="M78 10 L142 10 L132 62 L88 62 Z" fill="#1E3A8A" stroke={`url(#${goldId})`} strokeWidth="2" />
                  <path d="M110 11 L141 11 L131 61 L110 61 Z" fill="#DC2626" />
                  <rect x="84" y="58" width="52" height="8" rx="3" fill={`url(#${goldId})`} stroke="#451a03" strokeWidth="1.5" />

                  {/* Crossed Sabers */}
                  <path d="M56 184 L164 76 L170 72 L166 82 L62 188 Z" fill="#f8fafc" stroke="#78350f" strokeWidth="1.3" />
                  <path d="M164 184 L56 76 L50 72 L54 82 L158 188 Z" fill="#e2e8f0" stroke="#78350f" strokeWidth="1.3" />

                  {/* Golden Military Medallion */}
                  <circle cx="110" cy="128" r="54" fill={`url(#${goldId})`} stroke="#451a03" strokeWidth="2.6" />
                  <circle cx="110" cy="128" r="45" fill={`url(#${prussianId})`} stroke="#DC2626" strokeWidth="3" />
                  <circle cx="110" cy="128" r="38" fill="none" stroke="#fef08a" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.8" />

                  {/* Center Golden Star */}
                  <polygon
                    points="110,95 118,116 140,116 122,129 129,150 110,137 91,150 98,129 80,116 102,116"
                    fill={`url(#${goldId})`}
                    stroke="#451a03"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/55 bg-amber-500/15 px-3.5 py-1 text-xs font-extrabold text-amber-200">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                {isNewlyEarned
                  ? `Guardada en tu Vitrina del Grimorio (+${treasure.xpRecompensa} XP)`
                  : `Condecoración Histórica · ${treasure.nombre}`}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Condecoración individual otorgada por conquistar la crónica y trivia de{" "}
                <strong className="text-amber-100">{treasure.nombre}</strong>.
              </p>

              {unlockedDate && (
                <p className="mt-2 text-[10px] text-slate-400">
                  Concedida el{" "}
                  {new Date(unlockedDate).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              )}

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReplayNonce((n) => n + 1);
                    setIsAnimatingBattle(true);
                  }}
                  data-testid="replay-battle-anim-btn"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-blue-400/55 bg-[#1E3A8A]/45 px-4 py-2 text-xs font-bold text-blue-100 hover:bg-[#1E3A8A]/70 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Repetir Animación Táctica de Batalla
                </button>

                {onOpenGrimoire && (
                  <button
                    type="button"
                    onClick={onOpenGrimoire}
                    data-testid="honor-modal-grimoire-btn"
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4" />
                    Ver Vitrina de Medallas al Honor
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  data-testid="close-honor-medal-btn"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
                >
                  <Award className="h-3.5 w-3.5 text-amber-300" />
                  Cerrar
                </button>
              </div>
            </div>
          )}

          {isAnimatingBattle && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/85 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Cerrar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
