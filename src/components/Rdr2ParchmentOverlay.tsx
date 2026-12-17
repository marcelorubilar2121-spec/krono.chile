"use client";

import { useEffect, useState } from "react";

interface Rdr2ParchmentOverlayProps {
  /** Map bearing in degrees (clockwise from North) */
  mapBearing?: number;
}

interface DeviceOrientationEventWithCompass extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

const PAPER_GRAIN_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <filter id="g" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="4" stitchTiles="stitch" />
      <feColorMatrix type="matrix" values="
        0.38 0 0 0 0.56
        0 0.30 0 0 0.44
        0 0 0.18 0 0.28
        0 0 0 0.42 0" />
    </filter>
    <rect width="240" height="240" filter="url(#g)" />
  </svg>`
);

export function Rdr2ParchmentOverlay({ mapBearing = 0 }: Rdr2ParchmentOverlayProps) {
  const [deviceHeading, setDeviceHeading] = useState<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      const compassEvent = event as DeviceOrientationEventWithCompass;
      if (typeof compassEvent.webkitCompassHeading === "number" && !Number.isNaN(compassEvent.webkitCompassHeading)) {
        setDeviceHeading(compassEvent.webkitCompassHeading);
      } else if (typeof event.alpha === "number" && !Number.isNaN(event.alpha)) {
        setDeviceHeading((360 - event.alpha) % 360);
      }
    };

    window.addEventListener("deviceorientation", handleOrientation, true);
    return () => {
      window.removeEventListener("deviceorientation", handleOrientation, true);
    };
  }, []);

  // Rotate compass smoothly according to map bearing + device compass heading
  const roseRotation = -(mapBearing + deviceHeading);

  return (
    <div
      data-testid="rdr2-parchment-overlay"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[12] overflow-hidden select-none"
    >
      {/* 1. Warm aged 1899 ochre paper tint wash + subtle paper grain texture (multiply) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "rgba(196, 148, 72, 0.16)",
          mixBlendMode: "multiply",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,${PAPER_GRAIN_SVG}")`,
          backgroundRepeat: "repeat",
          backgroundSize: "220px 220px",
          mixBlendMode: "multiply",
          opacity: 0.34,
        }}
      />

      {/* Subtle folded field-map crease lines */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, transparent 49.8%, rgba(44,26,14,0.38) 50%, rgba(255,244,222,0.28) 50.25%, transparent 50.6%), linear-gradient(0deg, transparent 49.75%, rgba(44,26,14,0.34) 50%, rgba(255,244,222,0.22) 50.25%, transparent 50.6%)",
        }}
      />

      {/* 2. Worn folded-map dark radial edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow:
            "inset 0 0 90px rgba(44, 26, 14, 0.65), inset 0 0 28px rgba(31, 20, 14, 0.48)",
          background:
            "radial-gradient(ellipse at center, rgba(244,232,209,0) 56%, rgba(44,26,14,0.26) 86%, rgba(31,20,14,0.52) 100%)",
        }}
      />

      {/* 3. Double thin-line 1899 topographic border frame inset 10px from edges */}
      <div
        className="absolute inset-[10px]"
        style={{
          border: "1.5px solid rgba(44, 30, 22, 0.78)",
          boxShadow: "0 0 0 1px rgba(244, 232, 209, 0.25)",
        }}
      >
        <div
          className="absolute inset-[3.5px]"
          style={{
            border: "0.75px solid rgba(44, 30, 22, 0.58)",
          }}
        />

        {/* Corner graduation marks & 1899 topographic survey ticks */}
        {/* Top-Left Corner */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          className="absolute -left-[1px] -top-[1px]"
          fill="none"
        >
          <path d="M1 14 H14 V1" stroke="#2C1E16" strokeWidth="1.4" opacity="0.88" />
          <path d="M5 10 H10 V5" stroke="#8B1E1E" strokeWidth="1.1" opacity="0.85" />
          <path d="M18 1 V6 M26 1 V5 M34 1 V6 M42 1 V4" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
          <path d="M1 18 H6 M1 26 H5 M1 34 H6 M1 42 H4" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
        </svg>

        {/* Top-Right Corner */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          className="absolute -right-[1px] -top-[1px]"
          fill="none"
        >
          <path d="M47 14 H34 V1" stroke="#2C1E16" strokeWidth="1.4" opacity="0.88" />
          <path d="M43 10 H38 V5" stroke="#8B1E1E" strokeWidth="1.1" opacity="0.85" />
          <path d="M30 1 V6 M22 1 V5 M14 1 V6 M6 1 V4" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
          <path d="M47 18 H42 M47 26 H43 M47 34 H42 M47 42 H44" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
        </svg>

        {/* Bottom-Left Corner */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          className="absolute -bottom-[1px] -left-[1px]"
          fill="none"
        >
          <path d="M1 34 H14 V47" stroke="#2C1E16" strokeWidth="1.4" opacity="0.88" />
          <path d="M5 38 H10 V43" stroke="#8B1E1E" strokeWidth="1.1" opacity="0.85" />
          <path d="M18 47 V42 M26 47 V43 M34 47 V42 M42 47 V44" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
          <path d="M1 30 H6 M1 22 H5 M1 14 H6 M1 6 H4" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
        </svg>

        {/* Bottom-Right Corner */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          className="absolute -bottom-[1px] -right-[1px]"
          fill="none"
        >
          <path d="M47 34 H34 V47" stroke="#2C1E16" strokeWidth="1.4" opacity="0.88" />
          <path d="M43 38 H38 V43" stroke="#8B1E1E" strokeWidth="1.1" opacity="0.85" />
          <path d="M30 47 V42 M22 47 V43 M14 47 V42 M6 47 V44" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
          <path d="M47 30 H42 M47 22 H43 M47 14 H42 M47 6 H44" stroke="#2C1E16" strokeWidth="1" opacity="0.72" />
        </svg>
      </div>

      {/* 4. Ornamental RDR2 19th-Century Compass Rose (Bottom-Left, clear of BottomNav) */}
      <div
        data-testid="rdr2-compass-rose"
        className="absolute bottom-24 left-4 sm:bottom-16 sm:left-6"
        style={{
          fontFamily: '"Cinzel", Georgia, "Times New Roman", serif',
          filter: "drop-shadow(0 2px 5px rgba(31, 20, 14, 0.32))",
        }}
      >
        <div
          className="relative flex flex-col items-center"
          style={{
            transform: `rotate(${roseRotation.toFixed(1)}deg)`,
            transition: "transform 0.25s ease-out",
          }}
        >
          <svg
            width="86"
            height="86"
            viewBox="0 0 120 120"
            className="h-[76px] w-[76px] sm:h-[92px] sm:w-[92px]"
            fill="none"
          >
            {/* Subtle aged cream disc behind engraved rose for legibility */}
            <circle cx="60" cy="60" r="46" fill="rgba(244, 232, 209, 0.56)" />
            {/* Double outer cartographic rings */}
            <circle cx="60" cy="60" r="46" stroke="#2C1E16" strokeWidth="1.5" />
            <circle cx="60" cy="60" r="42" stroke="#2C1E16" strokeWidth="0.8" strokeDasharray="2.5 2.5" />
            <circle cx="60" cy="60" r="24" stroke="#2C1E16" strokeWidth="0.7" opacity="0.7" />

            {/* Fine 16-point degree tick marks */}
            {Array.from({ length: 16 }).map((_, idx) => {
              const angle = (idx * 22.5 * Math.PI) / 180;
              const isMajor = idx % 4 === 0;
              const r1 = isMajor ? 42 : 43.5;
              const r2 = 46;
              return (
                <line
                  key={idx}
                  x1={(60 + Math.sin(angle) * r1).toFixed(2)}
                  y1={(60 - Math.cos(angle) * r1).toFixed(2)}
                  x2={(60 + Math.sin(angle) * r2).toFixed(2)}
                  y2={(60 - Math.cos(angle) * r2).toFixed(2)}
                  stroke={idx === 0 ? "#8B1E1E" : "#2C1E16"}
                  strokeWidth={isMajor ? "1.4" : "0.8"}
                />
              );
            })}

            {/* Intercardinal NE / SE / SW / NW engraved points */}
            {/* NE */}
            <polygon points="60,60 66,54 83,37" fill="#2C1E16" />
            <polygon points="60,60 54,54 83,37" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="0.9" />
            {/* SE */}
            <polygon points="60,60 66,66 83,83" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="0.9" />
            <polygon points="60,60 54,66 83,83" fill="#2C1E16" />
            {/* SW */}
            <polygon points="60,60 54,66 37,83" fill="#2C1E16" />
            <polygon points="60,60 54,54 37,83" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="0.9" />
            {/* NW */}
            <polygon points="60,60 54,54 37,37" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="0.9" />
            <polygon points="60,60 66,54 37,37" fill="#2C1E16" />

            {/* Cardinal N / E / S / O engraved star needles */}
            {/* North (Rust Red #8B1E1E highlight + dark sepia shadow) */}
            <polygon points="60,60 53,53 60,18" fill="#8B1E1E" stroke="#2C1E16" strokeWidth="0.9" />
            <polygon points="60,60 67,53 60,18" fill="#2C1E16" stroke="#2C1E16" strokeWidth="0.9" />
            {/* South */}
            <polygon points="60,60 67,67 60,102" fill="#2C1E16" stroke="#2C1E16" strokeWidth="0.9" />
            <polygon points="60,60 53,67 60,102" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="0.9" />
            {/* East */}
            <polygon points="60,60 67,53 102,60" fill="#2C1E16" stroke="#2C1E16" strokeWidth="0.9" />
            <polygon points="60,60 67,67 102,60" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="0.9" />
            {/* West */}
            <polygon points="60,60 53,67 18,60" fill="#2C1E16" stroke="#2C1E16" strokeWidth="0.9" />
            <polygon points="60,60 53,53 18,60" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="0.9" />

            {/* Center brass/ink pivot rivet */}
            <circle cx="60" cy="60" r="5" fill="#F4E8D1" stroke="#2C1E16" strokeWidth="1.3" />
            <circle cx="60" cy="60" r="2.2" fill="#8B1E1E" />

            {/* Cardinal Serif Letters (N in rust red, E/S/O in dark sepia ink) */}
            <text
              x="60"
              y="12"
              textAnchor="middle"
              fill="#8B1E1E"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              N
            </text>
            <text
              x="60"
              y="116"
              textAnchor="middle"
              fill="#2C1E16"
              fontSize="10"
              fontWeight="700"
            >
              S
            </text>
            <text
              x="113"
              y="63.5"
              textAnchor="middle"
              fill="#2C1E16"
              fontSize="10"
              fontWeight="700"
            >
              E
            </text>
            <text
              x="7.5"
              y="63.5"
              textAnchor="middle"
              fill="#2C1E16"
              fontSize="10"
              fontWeight="700"
            >
              O
            </text>
          </svg>
        </div>
        <div
          className="mt-0.5 text-center text-[8px] font-bold tracking-[0.22em] uppercase"
          style={{ color: "#2C1E16", textShadow: "0 1px 0 rgba(244,232,209,0.8)" }}
        >
          SANTIAGO · 1899
        </div>
      </div>
    </div>
  );
}
