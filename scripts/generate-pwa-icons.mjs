import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve(process.cwd(), "public", "icons");
fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Builds an opaque antique sepia/parchment SVG icon featuring a classic 1899
 * golden cartographic compass rose.
 * - For `maskable: true`, keeps the full compass artwork comfortably within the
 *   inner 60% safe zone (20% safe margin on all sides) for Android adaptive masks.
 */
function buildCompassIconSvg(size, maskable) {
  const scale = maskable ? 0.6 : 0.82;
  const cx = size / 2;
  const cy = size / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <radialGradient id="parchmentBg" cx="50%" cy="42%" r="70%">
        <stop offset="0%" stop-color="#3c291b" />
        <stop offset="52%" stop-color="#261910" />
        <stop offset="100%" stop-color="#170f0a" />
      </radialGradient>
      <radialGradient id="medallionFace" cx="46%" cy="38%" r="62%">
        <stop offset="0%" stop-color="#f7ecd2" />
        <stop offset="68%" stop-color="#dfca9c" />
        <stop offset="100%" stop-color="#b99559" />
      </radialGradient>
      <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="45%" stop-color="#eab308" />
        <stop offset="100%" stop-color="#92400e" />
      </linearGradient>
      <linearGradient id="crimsonNeedle" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#dc2626" />
        <stop offset="100%" stop-color="#7f1d1d" />
      </linearGradient>
    </defs>

    <!-- 100% Opaque Aged Sepia / Parchment Background (no transparent edges) -->
    <rect width="${size}" height="${size}" fill="url(#parchmentBg)" />

    <!-- Subtle engraved cartographic border lines -->
    ${
      maskable
        ? ""
        : `<rect x="${size * 0.04}" y="${size * 0.04}" width="${size * 0.92}" height="${size * 0.92}" rx="${size * 0.08}" fill="none" stroke="#c89d54" stroke-width="${Math.max(2, size * 0.008)}" stroke-opacity="0.45" />
           <rect x="${size * 0.065}" y="${size * 0.065}" width="${size * 0.87}" height="${size * 0.87}" rx="${size * 0.06}" fill="none" stroke="#f5d78e" stroke-width="${Math.max(1, size * 0.004)}" stroke-opacity="0.28" stroke-dasharray="${size * 0.02} ${size * 0.015}" />`
    }

    <!-- Centered Golden Antique Compass Emblem (normalized to 200x200 coordinate space) -->
    <g transform="translate(${cx}, ${cy}) scale(${(size / 200) * scale}) translate(-100, -100)">
      <!-- Outer soft brass glow ring -->
      <circle cx="100" cy="100" r="94" fill="#120b06" stroke="url(#goldRim)" stroke-width="7" />
      <!-- Aged parchment inner dial -->
      <circle cx="100" cy="100" r="85" fill="url(#medallionFace)" stroke="#3d2411" stroke-width="2.5" />
      <circle cx="100" cy="100" r="76" fill="none" stroke="#5a391e" stroke-width="1.6" stroke-dasharray="4 4" />
      <circle cx="100" cy="100" r="46" fill="none" stroke="#784f2b" stroke-width="1.4" opacity="0.7" />

      <!-- 16 Engraved Degree Ticks -->
      ${Array.from({ length: 16 })
        .map((_, idx) => {
          const rad = (idx * 22.5 * Math.PI) / 180;
          const major = idx % 4 === 0;
          const r1 = major ? 74 : 78;
          const r2 = 84;
          return `<line x1="${(100 + Math.sin(rad) * r1).toFixed(2)}" y1="${(100 - Math.cos(rad) * r1).toFixed(2)}" x2="${(100 + Math.sin(rad) * r2).toFixed(2)}" y2="${(100 - Math.cos(rad) * r2).toFixed(2)}" stroke="${idx === 0 ? "#991b1b" : "#3a2210"}" stroke-width="${major ? 3.2 : 1.8}" stroke-linecap="round" />`;
        })
        .join("")}

      <!-- Intercardinal Star Points (NE, SE, SW, NW) -->
      <polygon points="100,100 112,88 144,56" fill="#3b2313" />
      <polygon points="100,100 88,88 144,56" fill="url(#goldRim)" stroke="#3b2313" stroke-width="1.4" />
      <polygon points="100,100 112,112 144,144" fill="url(#goldRim)" stroke="#3b2313" stroke-width="1.4" />
      <polygon points="100,100 88,112 144,144" fill="#3b2313" />
      <polygon points="100,100 88,112 56,144" fill="#3b2313" />
      <polygon points="100,100 88,88 56,144" fill="url(#goldRim)" stroke="#3b2313" stroke-width="1.4" />
      <polygon points="100,100 88,88 56,56" fill="url(#goldRim)" stroke="#3b2313" stroke-width="1.4" />
      <polygon points="100,100 112,88 56,56" fill="#3b2313" />

      <!-- Cardinal Star Needles (N in Royal Crimson + Gold, S/E/W in Sepia + Gold) -->
      <!-- North -->
      <polygon points="100,100 85,85 100,20" fill="url(#crimsonNeedle)" stroke="#2c180c" stroke-width="1.8" />
      <polygon points="100,100 115,85 100,20" fill="#2c180c" stroke="#2c180c" stroke-width="1.8" />
      <!-- South -->
      <polygon points="100,100 115,115 100,180" fill="#2c180c" stroke="#2c180c" stroke-width="1.8" />
      <polygon points="100,100 85,115 100,180" fill="url(#goldRim)" stroke="#2c180c" stroke-width="1.8" />
      <!-- East -->
      <polygon points="100,100 115,85 178,100" fill="#2c180c" stroke="#2c180c" stroke-width="1.8" />
      <polygon points="100,100 115,115 178,100" fill="url(#goldRim)" stroke="#2c180c" stroke-width="1.8" />
      <!-- West -->
      <polygon points="100,100 85,115 22,100" fill="#2c180c" stroke="#2c180c" stroke-width="1.8" />
      <polygon points="100,100 85,85 22,100" fill="url(#goldRim)" stroke="#2c180c" stroke-width="1.8" />

      <!-- Center Brass Pivot Rivet -->
      <circle cx="100" cy="100" r="14" fill="url(#goldRim)" stroke="#2c180c" stroke-width="2.5" />
      <circle cx="100" cy="100" r="6" fill="#991b1b" stroke="#fef08a" stroke-width="1.4" />
    </g>
  </svg>`;
}

async function generate() {
  const targets = [
    { file: "icon-192x192.png", size: 192, maskable: false },
    { file: "icon-512x512.png", size: 512, maskable: false },
    { file: "icon-maskable-512x512.png", size: 512, maskable: true },
  ];

  for (const t of targets) {
    const svg = buildCompassIconSvg(t.size, t.maskable);
    const outPath = path.join(OUT_DIR, t.file);
    await sharp(Buffer.from(svg))
      .resize(t.size, t.size)
      .flatten({ background: "#1C140D" })
      .png({ compressionLevel: 9, palette: false })
      .toFile(outPath);

    const meta = await sharp(outPath).metadata();
    console.log(
      `Generated ${t.file}: ${meta.width}x${meta.height}, hasAlpha=${meta.hasAlpha}, size=${fs.statSync(outPath).size} bytes`
    );
  }
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
