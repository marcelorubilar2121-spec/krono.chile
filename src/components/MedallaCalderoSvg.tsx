"use client";

import { useId } from "react";

interface MedallaCalderoSvgProps {
  className?: string;
}

/**
 * Medalla personalizada SVG: Caldero negro humeante burbujeando con pócima
 * verde esmeralda, acompañado de un sapo y una culebra enroscada sobre un
 * medallón dorado antiguo.
 */
export function MedallaCalderoSvg({
  className = "h-36 w-36",
}: MedallaCalderoSvgProps) {
  const uid = useId().replace(/:/g, "");
  const goldRimId = `goldRim-${uid}`;
  const innerId = `medallionInner-${uid}`;
  const radianceId = `potionRadiance-${uid}`;
  const ironId = `ironCauldron-${uid}`;
  const snakeId = `snakeScale-${uid}`;
  const toadId = `toadBody-${uid}`;

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      role="img"
      aria-label="Medalla Caldero de los Brujildos de Antaño con pócima verde esmeralda, sapo y culebra"
      data-testid="medalla-caldero-svg"
      className={className}
    >
      <defs>
        <radialGradient id={goldRimId} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fff2c2" />
          <stop offset="35%" stopColor="#d8b056" />
          <stop offset="72%" stopColor="#9e7627" />
          <stop offset="100%" stopColor="#5d4211" />
        </radialGradient>
        <radialGradient id={innerId} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#0b6149" />
          <stop offset="52%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#041914" />
        </radialGradient>
        <radialGradient id={radianceId} cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#064E3B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ironId} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#2e3533" />
          <stop offset="40%" stopColor="#131716" />
          <stop offset="100%" stopColor="#050707" />
        </linearGradient>
        <linearGradient id={snakeId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={toadId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="55%" stopColor="#3f6212" />
          <stop offset="100%" stopColor="#1a2e05" />
        </linearGradient>
      </defs>

      {/* Hanging Antique Gold Clasp */}
      <path
        d="M98 18 L142 18 L134 34 L106 34 Z"
        fill={`url(#${goldRimId})`}
        stroke="#5d4211"
        strokeWidth="2"
      />
      <circle
        cx="120"
        cy="16"
        r="8"
        fill="none"
        stroke={`url(#${goldRimId})`}
        strokeWidth="4"
      />

      {/* Outer Ornate Antique Gold Medallion */}
      <circle
        cx="120"
        cy="126"
        r="98"
        fill={`url(#${goldRimId})`}
        stroke="#4c350d"
        strokeWidth="3"
      />
      <circle
        cx="120"
        cy="126"
        r="89"
        fill="#3a290b"
        stroke="#f7df99"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <circle
        cx="120"
        cy="126"
        r="83"
        fill={`url(#${innerId})`}
        stroke="#d8b056"
        strokeWidth="2"
      />
      <circle
        cx="120"
        cy="126"
        r="76"
        fill="none"
        stroke="#e4c16f"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.65"
      />

      {/* Alchemical Stars */}
      <path
        d="M120 34 L122.5 40 L128 42 L122.5 44 L120 50 L117.5 44 L112 42 L117.5 40 Z"
        fill="#fff2c2"
      />
      <circle cx="48" cy="126" r="2.6" fill="#f7df99" />
      <circle cx="192" cy="126" r="2.6" fill="#f7df99" />
      <circle cx="120" cy="212" r="2.6" fill="#f7df99" />

      {/* Emerald Potion Glow */}
      <circle cx="120" cy="116" r="62" fill={`url(#${radianceId})`} />

      {/* Steaming Green Alchemical Smoke Wisps */}
      <path
        d="M98 106 C88 86, 106 74, 96 56 C92 49, 100 44, 106 42"
        stroke="#34d399"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M120 102 C132 82, 110 68, 124 50 C128 44, 122 39, 118 36"
        stroke="#6ee7b7"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M142 106 C152 88, 134 76, 144 59"
        stroke="#10b981"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.68"
      />

      {/* Rising Potion Bubbles */}
      <circle
        cx="105"
        cy="94"
        r="5.5"
        fill="#6ee7b7"
        stroke="#064E3B"
        strokeWidth="1.3"
      />
      <circle cx="103.5" cy="92.5" r="1.6" fill="#ecfdf5" />
      <circle
        cx="123"
        cy="84"
        r="7"
        fill="#34d399"
        stroke="#064E3B"
        strokeWidth="1.4"
      />
      <circle cx="121" cy="82" r="2" fill="#ecfdf5" />
      <circle
        cx="137"
        cy="96"
        r="4.5"
        fill="#a7f3d0"
        stroke="#064E3B"
        strokeWidth="1.2"
      />
      <circle cx="114" cy="69" r="3.8" fill="#6ee7b7" opacity="0.9" />
      <circle cx="132" cy="72" r="3" fill="#a7f3d0" opacity="0.85" />

      {/* Ground Shadow */}
      <ellipse cx="120" cy="186" rx="60" ry="9" fill="#020a07" opacity="0.75" />

      {/* Snake Back Coil Behind Cauldron */}
      <path
        d="M158 134 C174 136, 174 156, 154 162"
        stroke="#043927"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M158 134 C174 136, 174 156, 154 162"
        stroke={`url(#${snakeId})`}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cauldron Feet */}
      <path
        d="M92 167 L84 185 L97 185 L102 170 Z"
        fill="#090c0b"
        stroke="#c8a24a"
        strokeWidth="1.2"
      />
      <path
        d="M148 167 L156 185 L143 185 L138 170 Z"
        fill="#090c0b"
        stroke="#c8a24a"
        strokeWidth="1.2"
      />
      <path
        d="M116 172 L114 186 L126 186 L124 172 Z"
        fill="#090c0b"
        stroke="#c8a24a"
        strokeWidth="1"
      />

      {/* Cauldron Handles */}
      <path
        d="M80 124 C67 126, 67 146, 82 148"
        stroke="#c8a24a"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M160 124 C173 126, 173 146, 158 148"
        stroke="#c8a24a"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Black Iron Cauldron Body */}
      <path
        d="M82 114 C72 146, 84 176, 120 178 C156 176, 168 146, 158 114 Z"
        fill={`url(#${ironId})`}
        stroke="#c8a24a"
        strokeWidth="2"
      />
      <path
        d="M90 128 C86 144, 92 160, 102 166"
        stroke="#6ee7b7"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.28"
      />

      {/* Cauldron Rim & Emerald Bubbling Potion */}
      <ellipse
        cx="120"
        cy="114"
        rx="40"
        ry="10.5"
        fill="#0d1211"
        stroke={`url(#${goldRimId})`}
        strokeWidth="2.4"
      />
      <ellipse cx="120" cy="114" rx="34" ry="7.2" fill="#059669" />
      <ellipse cx="120" cy="113.5" rx="28" ry="4.8" fill="#34d399" />
      <path
        d="M96 119 C96 128, 101 131, 101 122 C101 126, 106 135, 108 124"
        stroke="#34d399"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="107" cy="133" r="2.2" fill="#6ee7b7" />

      {/* Coiled Serpent (Culebra) Wrapping Around the Cauldron */}
      <path
        d="M157 160 C138 172, 104 166, 90 151 C82 142, 92 134, 114 140 C138 146, 164 146, 169 124 C171 116, 165 110, 156 112"
        stroke="#03261b"
        strokeWidth="11.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M157 160 C138 172, 104 166, 90 151 C82 142, 92 134, 114 140 C138 146, 164 146, 169 124 C171 116, 165 110, 156 112"
        stroke={`url(#${snakeId})`}
        strokeWidth="8.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M152 162 C135 170, 106 164, 94 152 M116 141 C138 147, 161 145, 167 126"
        stroke="#f3d68a"
        strokeWidth="1.6"
        strokeDasharray="3 5"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M156 161 C166 167, 174 172, 180 168"
        stroke="#10b981"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse
        cx="154"
        cy="112"
        rx="7.5"
        ry="5.2"
        transform="rotate(-12 154 112)"
        fill="#10b981"
        stroke="#03261b"
        strokeWidth="1.5"
      />
      <circle cx="152" cy="110.5" r="1.6" fill="#fef08a" />
      <circle cx="152" cy="110.5" r="0.7" fill="#041914" />
      <path
        d="M146 113 L139 114 L136 111 M139 114 L136 117"
        stroke="#f43f5e"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Mystical Alchemical Toad (Sapo) on the Left */}
      <g transform="translate(54 146)">
        <ellipse
          cx="10"
          cy="31"
          rx="8"
          ry="5"
          fill="#365314"
          stroke="#1a2e05"
          strokeWidth="1.4"
        />
        <ellipse
          cx="20"
          cy="24"
          rx="16"
          ry="12.5"
          fill={`url(#${toadId})`}
          stroke="#1a2e05"
          strokeWidth="1.6"
        />
        <ellipse cx="23" cy="28" rx="9" ry="6" fill="#bef264" opacity="0.7" />
        <circle cx="13" cy="20" r="1.7" fill="#a3e635" opacity="0.75" />
        <circle cx="18" cy="24" r="1.4" fill="#1a2e05" opacity="0.45" />
        <circle cx="10" cy="25" r="1.3" fill="#a3e635" opacity="0.65" />
        <path
          d="M27 31 L31 36 M25 32 L27 36 M29 30 L34 33"
          stroke="#3f6212"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="24"
          cy="12"
          r="4.8"
          fill="#65a30d"
          stroke="#1a2e05"
          strokeWidth="1.3"
        />
        <circle
          cx="31"
          cy="14"
          r="4.4"
          fill="#65a30d"
          stroke="#1a2e05"
          strokeWidth="1.3"
        />
        <circle cx="24.5" cy="11.8" r="2.3" fill="#fde047" />
        <circle cx="31.5" cy="13.8" r="2.1" fill="#fde047" />
        <circle cx="25" cy="11.8" r="1" fill="#050707" />
        <circle cx="32" cy="13.8" r="0.9" fill="#050707" />
        <path
          d="M25 21 C29 22.5, 33 21.5, 35 19.5"
          stroke="#1a2e05"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
