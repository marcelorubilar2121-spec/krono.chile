"use client";

import { useEffect, useId, useState } from "react";
import { BookOpen, Compass, Map as MapIcon, Scale, Sparkles, X } from "lucide-react";
import type { Treasure } from "@/types/game";

interface CofreMapaTesoroModalProps {
  treasure: Treasure;
  isNewlyOpened: boolean;
  unlockedDate?: string;
  onOpenGrimoire?: () => void;
  onClose: () => void;
}

const DEFAULT_LEGAL_NOTE =
  "En Chile, cualquier objeto arqueológico o histórico hallado en excavaciones pertenece por ley al Estado y está protegido por el Consejo de Monumentos Nacionales.";

/**
 * Deterministic visual variation for each unfound treasure's antique parchment trail & red X.
 */
function getMapLayoutSeed(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997;
  }
  const xMarkX = 335 + (hash % 125); // 335..459
  const xMarkY = 92 + ((hash * 7) % 102); // 92..193
  const midX1 = 150 + (hash % 55);
  const midY1 = 125 + ((hash * 3) % 75);
  const midX2 = 250 + ((hash * 5) % 65);
  const midY2 = 95 + ((hash * 11) % 95);
  return { xMarkX, xMarkY, midX1, midY1, midX2, midY2 };
}

export function CofreMapaTesoroModal({
  treasure,
  isNewlyOpened,
  unlockedDate,
  onOpenGrimoire,
  onClose,
}: CofreMapaTesoroModalProps) {
  const [chestOpened, setChestOpened] = useState<boolean>(!isNewlyOpened);
  const uid = useId().replace(/:/g, "");
  const layout = getMapLayoutSeed(treasure.id);

  // Automatically trigger the dramatic chest-opening animation shortly after mount
  useEffect(() => {
    if (!isNewlyOpened) return;
    setChestOpened(false);
    const timer = window.setTimeout(() => {
      setChestOpened(true);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isNewlyOpened, treasure.id]);

  const pistaText =
    treasure.pistaMapa ??
    "Sigue el antiguo rastro del valle hacia las coordenadas marcadas en rojo donde la tradición oral sitúa el posible entierro.";
  const notaLegalText = treasure.notaLegal ?? DEFAULT_LEGAL_NOTE;

  const parchGradId = `parchGrad-${uid}`;
  const chestWoodId = `chestWood-${uid}`;
  const goldStrapId = `goldStrap-${uid}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chest-map-modal-title"
      data-testid="cofre-mapa-tesoro-modal"
      className="fixed inset-0 z-[2250] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-5"
    >
      <div className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-[28px] border-2 border-amber-400/80 bg-gradient-to-b from-[#2c1a08] via-[#17110b] to-[#0b0a0c] p-1 shadow-[0_0_70px_rgba(251,191,36,0.35),0_25px_75px_rgba(0,0,0,0.95)]">
        <div className="relative rounded-[23px] border border-amber-300/30 bg-[#100d0a]/95 px-5 pb-5 pt-5 text-center">
          {/* Header Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-500/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            {chestOpened
              ? "Mapa Antiguo del Posible Entierro"
              : "¡Cofre del Tesoro Encontrado!"}
          </div>

          <h2
            id="chest-map-modal-title"
            className="mt-2.5 font-display text-xl font-extrabold leading-snug text-amber-50 sm:text-2xl"
          >
            {treasure.nombre}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-amber-200/75">
            {treasure.ubicacionCorta ?? treasure.epoca}
          </p>

          {/* Animated Treasure Chest Opening Sequence */}
          <div className="relative mx-auto my-4 flex flex-col items-center justify-center">
            <button
              type="button"
              onClick={() => setChestOpened(true)}
              data-testid="treasure-chest-visual"
              aria-label={chestOpened ? "Cofre abierto" : "Abrir cofre del tesoro"}
              className="group relative flex h-32 w-40 items-center justify-center cursor-pointer focus:outline-none"
            >
              {/* Golden Light Burst when Chest Opens */}
              <div
                className={`pointer-events-none absolute inset-0 rounded-full bg-amber-300/45 blur-2xl transition-all duration-700 ${
                  chestOpened ? "scale-125 opacity-95" : "scale-75 opacity-35 animate-pulse"
                }`}
              />

              <svg viewBox="0 0 200 160" fill="none" className="relative h-32 w-40 overflow-visible">
                <defs>
                  <linearGradient id={chestWoodId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a14b14" />
                    <stop offset="55%" stopColor="#6b2e0b" />
                    <stop offset="100%" stopColor="#3b1605" />
                  </linearGradient>
                  <linearGradient id={goldStrapId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef08a" />
                    <stop offset="50%" stopColor="#eab308" />
                    <stop offset="100%" stopColor="#854d0e" />
                  </linearGradient>
                </defs>

                {/* Radiant Rays Emerging From Open Chest */}
                <g
                  style={{
                    opacity: chestOpened ? 1 : 0,
                    transform: chestOpened ? "scale(1)" : "scale(0.4)",
                    transformOrigin: "100px 85px",
                    transition: "all 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <polygon points="100,82 42,10 74,10" fill="#fef08a" opacity="0.28" />
                  <polygon points="100,82 86,4 114,4" fill="#fde047" opacity="0.38" />
                  <polygon points="100,82 126,10 158,10" fill="#fef08a" opacity="0.28" />
                  {/* Floating Parchment Scroll Rising Out */}
                  <g transform="translate(76 34)">
                    <rect
                      x="0"
                      y="6"
                      width="48"
                      height="30"
                      rx="5"
                      fill="#f5e6c4"
                      stroke="#78350f"
                      strokeWidth="2"
                    />
                    <path
                      d="M10 24 C18 16, 28 24, 34 17"
                      stroke="#9a3412"
                      strokeWidth="2"
                      strokeDasharray="3 2"
                    />
                    <path
                      d="M32 13 L39 20 M39 13 L32 20"
                      stroke="#dc2626"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </g>
                </g>

                {/* Shadow */}
                <ellipse cx="100" cy="144" rx="68" ry="10" fill="#000000" opacity="0.65" />

                {/* Animated Chest Lid */}
                <g
                  style={{
                    transform: chestOpened
                      ? "translateY(-18px) rotate(-24deg)"
                      : "translateY(0px) rotate(0deg)",
                    transformOrigin: "40px 82px",
                    transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <path
                    d="M36 82 C40 48, 160 48, 164 82 Z"
                    fill={`url(#${chestWoodId})`}
                    stroke={`url(#${goldStrapId})`}
                    strokeWidth="3"
                  />
                  <path d="M58 55 L58 82 M142 55 L142 82" stroke={`url(#${goldStrapId})`} strokeWidth="8" />
                </g>

                {/* Gold Coins Inside Chest */}
                {chestOpened && (
                  <g>
                    <circle cx="68" cy="83" r="8" fill="#fde047" stroke="#854d0e" strokeWidth="1.5" />
                    <circle cx="84" cy="80" r="9" fill="#facc15" stroke="#854d0e" strokeWidth="1.5" />
                    <circle cx="102" cy="79" r="9.5" fill="#fef08a" stroke="#854d0e" strokeWidth="1.5" />
                    <circle cx="118" cy="81" r="8.5" fill="#facc15" stroke="#854d0e" strokeWidth="1.5" />
                    <circle cx="133" cy="84" r="7.5" fill="#fde047" stroke="#854d0e" strokeWidth="1.5" />
                  </g>
                )}

                {/* Chest Base Box */}
                <rect
                  x="34"
                  y="82"
                  width="132"
                  height="58"
                  rx="8"
                  fill={`url(#${chestWoodId})`}
                  stroke={`url(#${goldStrapId})`}
                  strokeWidth="3"
                />
                <rect x="54" y="82" width="10" height="58" fill={`url(#${goldStrapId})`} />
                <rect x="136" y="82" width="10" height="58" fill={`url(#${goldStrapId})`} />
                {/* Center Clasp with $ */}
                <rect
                  x="86"
                  y="90"
                  width="28"
                  height="30"
                  rx="5"
                  fill={`url(#${goldStrapId})`}
                  stroke="#422006"
                  strokeWidth="2"
                />
                <text
                  x="100"
                  y="112"
                  textAnchor="middle"
                  fill="#000000"
                  fontFamily="Georgia, serif"
                  fontSize="20"
                  fontWeight="900"
                >
                  $
                </text>
              </svg>
            </button>

            {!chestOpened && (
              <p className="mt-1 text-xs font-bold text-amber-300 animate-pulse">
                Abriendo cofre antiguo…
              </p>
            )}
          </div>

          {/* Unrolled Antique Parchment Treasure Map */}
          <div
            data-testid="parchment-treasure-map"
            className={`transition-all duration-700 ${
              chestOpened
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-2xl border-2 border-[#a16207]/85 bg-[#e6cb94] p-3 text-left text-[#3b230a] shadow-[inset_0_0_32px_rgba(92,51,14,0.45),0_12px_30px_rgba(0,0,0,0.6)]">
              {/* Top Parchment Header */}
              <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#7c5120]/45 pb-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#6b3e12]">
                  <MapIcon className="h-3.5 w-3.5" />
                  Pergamino de Posible Entierro
                </span>
                <span className="font-mono text-[10px] font-bold text-[#6b3e12]/85 tabular-nums">
                  {treasure.lat.toFixed(4)}°, {treasure.lng.toFixed(4)}°
                </span>
              </div>

              {/* Illustrated Antique SVG Map with Compass Rose & Red X */}
              <div className="overflow-hidden rounded-xl border border-[#7c5120]/60 bg-[#f3e1b8]">
                <svg
                  viewBox="0 0 520 240"
                  fill="none"
                  role="img"
                  aria-label={`Mapa antiguo del tesoro: ${treasure.nombre}`}
                  className="h-44 w-full sm:h-48"
                >
                  <defs>
                    <radialGradient id={parchGradId} cx="50%" cy="50%" r="68%">
                      <stop offset="0%" stopColor="#f9edd0" />
                      <stop offset="68%" stopColor="#e4c68b" />
                      <stop offset="100%" stopColor="#b88c4a" />
                    </radialGradient>
                  </defs>

                  <rect width="520" height="240" fill={`url(#${parchGradId})`} />

                  {/* Subtle Cartographer Grid & Aged Border */}
                  <rect
                    x="8"
                    y="8"
                    width="504"
                    height="224"
                    rx="6"
                    stroke="#6b4218"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                    opacity="0.65"
                  />
                  <line x1="170" y1="8" x2="170" y2="232" stroke="#7c5120" strokeWidth="0.6" opacity="0.25" />
                  <line x1="340" y1="8" x2="340" y2="232" stroke="#7c5120" strokeWidth="0.6" opacity="0.25" />
                  <line x1="8" y1="120" x2="512" y2="120" stroke="#7c5120" strokeWidth="0.6" opacity="0.25" />

                  {/* Stylized Andes Hills & Valley River */}
                  <path
                    d="M115 190 L165 135 L205 170 L255 112 L310 165 L360 124 L420 185"
                    stroke="#7c5120"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.45"
                  />
                  <path
                    d="M20 205 C115 182, 185 215, 275 186 C355 162, 430 198, 505 172"
                    stroke="#1e5a6b"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.38"
                  />

                  {/* Antique Compass Rose (Brújula Antigua) */}
                  <g transform="translate(68 68)">
                    <circle
                      cx="0"
                      cy="0"
                      r="36"
                      fill="#f8ecd0"
                      fillOpacity="0.65"
                      stroke="#5c3610"
                      strokeWidth="2"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="30"
                      stroke="#7c5120"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z"
                      fill="#b45309"
                      stroke="#451a03"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M0 -24 L4 -4 L24 0 L4 4 L0 24 L-4 4 L-24 0 L-4 -4 Z"
                      fill="#fde68a"
                      transform="rotate(45)"
                      opacity="0.85"
                    />
                    <circle cx="0" cy="0" r="4" fill="#451a03" />
                    <text x="0" y="-39" textAnchor="middle" fill="#451a03" fontFamily="Georgia, serif" fontSize="11" fontWeight="bold">
                      N
                    </text>
                    <text x="0" y="48" textAnchor="middle" fill="#451a03" fontFamily="Georgia, serif" fontSize="10" fontWeight="bold">
                      S
                    </text>
                    <text x="44" y="4" textAnchor="middle" fill="#451a03" fontFamily="Georgia, serif" fontSize="10" fontWeight="bold">
                      E
                    </text>
                    <text x="-44" y="4" textAnchor="middle" fill="#451a03" fontFamily="Georgia, serif" fontSize="10" fontWeight="bold">
                      O
                    </text>
                  </g>

                  {/* Dashed Explorer Route Leading to the Red X */}
                  <path
                    d={`M 98 156 Q ${layout.midX1} ${layout.midY1}, ${layout.midX2} ${layout.midY2} T ${layout.xMarkX} ${layout.xMarkY}`}
                    stroke="#7c2d12"
                    strokeWidth="3.2"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Origin Pin */}
                  <circle cx="98" cy="156" r="5" fill="#451a03" stroke="#f9edd0" strokeWidth="2" />

                  {/* White Diffused Burial Zone & Bold Red "X" */}
                  <circle
                    cx={layout.xMarkX}
                    cy={layout.xMarkY}
                    r="34"
                    fill="#ffffff"
                    fillOpacity="0.45"
                    stroke="#dc2626"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <g transform={`translate(${layout.xMarkX} ${layout.xMarkY})`}>
                    <path
                      d="M-14 -14 L14 14 M14 -14 L-14 14"
                      stroke="#dc2626"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M-14 -14 L14 14 M14 -14 L-14 14"
                      stroke="#7f1d1d"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Map Stamp */}
                  <text
                    x="260"
                    y="222"
                    textAnchor="middle"
                    fill="#5c3610"
                    fontFamily="Georgia, serif"
                    fontSize="11"
                    fontWeight="bold"
                    letterSpacing="2"
                  >
                    ZONA PROBABLE DEL ENTIERRO · RADIO ~175M
                  </text>
                </svg>
              </div>

              {/* Geographic Clue (pistaMapa) */}
              <div className="mt-3 rounded-xl border border-[#8c5a24]/50 bg-[#f6e8c6]/85 p-3">
                <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#7c2d12]">
                  <Compass className="h-3.5 w-3.5 text-[#b91c1c]" />
                  Pista Geográfica del Cofre
                </p>
                <p
                  data-testid="chest-map-clue-text"
                  className="mt-1 font-serif text-xs italic leading-relaxed text-[#2d1a07] sm:text-sm"
                >
                  “{pistaText}”
                </p>
              </div>

              {/* Compact Patrimonial Legal Reminder */}
              <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-[#78350f]/45 bg-[#d9b879]/65 px-2.5 py-2 text-[10px] leading-snug text-[#3b230a]">
                <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7c2d12]" />
                <span>
                  <strong>Nota Legal:</strong> {notaLegalText}
                </span>
              </div>
            </div>

            {unlockedDate && (
              <p className="mt-2.5 text-[10px] text-amber-200/70">
                Mapa guardado en Mi Grimorio el{" "}
                {new Date(unlockedDate).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            )}

            {/* Action Buttons + Bottom Close */}
            <div className="mt-4 flex flex-col gap-2">
              {onOpenGrimoire && (
                <button
                  type="button"
                  onClick={onOpenGrimoire}
                  data-testid="chest-modal-grimoire-btn"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  Ver Mapas en Mi Grimorio
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                data-testid="close-chest-modal-btn"
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-400/40 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-amber-100 hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
