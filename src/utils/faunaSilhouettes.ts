import type { MapTheme, WildlifeSilhouetteType } from "@/types/game";

interface FaunaStylePalette {
  mistOuter: string;
  mistInner: string;
  silhouetteFill: string;
  silhouetteStroke: string;
  accentFill: string;
  glowShadow: string;
}

function getFaunaPalette(
  species: WildlifeSilhouetteType,
  isParchment: boolean
): FaunaStylePalette {
  if (isParchment) {
    // RDR2 1899 sepia-ink charcoal wildlife smudge aesthetic
    if (species === "bagre") {
      return {
        mistOuter: "rgba(95, 143, 150, 0.28)",
        mistInner: "rgba(95, 143, 150, 0.44)",
        silhouetteFill: "#20393E",
        silhouetteStroke: "#F4E8D1",
        accentFill: "#8BB4BA",
        glowShadow: "rgba(32, 57, 62, 0.52)",
      };
    }
    return {
      mistOuter: "rgba(139, 30, 30, 0.14)",
      mistInner: "rgba(44, 30, 22, 0.26)",
      silhouetteFill: "#2B190E",
      silhouetteStroke: "#F4E8D1",
      accentFill: "#9C3B24",
      glowShadow: "rgba(44, 26, 14, 0.55)",
    };
  }

  switch (species) {
    case "puma":
      return {
        mistOuter: "rgba(217, 119, 6, 0.24)",
        mistInner: "rgba(245, 158, 11, 0.42)",
        silhouetteFill: "#451a03",
        silhouetteStroke: "#fcd34d",
        accentFill: "#fbbf24",
        glowShadow: "rgba(245, 158, 11, 0.85)",
      };
    case "condor":
      return {
        mistOuter: "rgba(148, 163, 184, 0.24)",
        mistInner: "rgba(226, 232, 240, 0.36)",
        silhouetteFill: "#0f172a",
        silhouetteStroke: "#e2e8f0",
        accentFill: "#f8fafc",
        glowShadow: "rgba(203, 213, 225, 0.85)",
      };
    case "tucuquere":
      return {
        mistOuter: "rgba(124, 58, 237, 0.24)",
        mistInner: "rgba(245, 158, 11, 0.32)",
        silhouetteFill: "#1e1b4b",
        silhouetteStroke: "#fde68a",
        accentFill: "#fbbf24",
        glowShadow: "rgba(251, 191, 36, 0.82)",
      };
    case "zorro":
      return {
        mistOuter: "rgba(234, 88, 12, 0.24)",
        mistInner: "rgba(251, 146, 60, 0.38)",
        silhouetteFill: "#431407",
        silhouetteStroke: "#fdba74",
        accentFill: "#fb923c",
        glowShadow: "rgba(249, 115, 22, 0.85)",
      };
    case "gato-colocolo":
      return {
        mistOuter: "rgba(161, 98, 7, 0.24)",
        mistInner: "rgba(202, 138, 4, 0.38)",
        silhouetteFill: "#292524",
        silhouetteStroke: "#fde047",
        accentFill: "#eab308",
        glowShadow: "rgba(234, 179, 8, 0.82)",
      };
    case "bagre":
      return {
        mistOuter: "rgba(14, 165, 233, 0.24)",
        mistInner: "rgba(56, 189, 248, 0.42)",
        silhouetteFill: "#082f49",
        silhouetteStroke: "#7dd3fc",
        accentFill: "#38bdf8",
        glowShadow: "rgba(56, 189, 248, 0.88)",
      };
  }
}

function getAnimalSvgPaths(
  species: WildlifeSilhouetteType,
  p: FaunaStylePalette
): string {
  switch (species) {
    case "puma":
      // Prowling Andean Puma in profile with muscular stride and long curving tail
      return `
        <path d="M10 47 C14 55, 24 55, 31 46 C34 42, 37 40, 41 42 L39 58 L45 58 L47 45 C52 44, 60 44, 65 46 L62 58 L68 58 L71 45 C74 44, 77 41, 80 37 L88 38 C91 37, 92 34, 89 32 L85 28 L87 23 L82 25 C79 25, 76 26, 73 29 C65 27, 50 28, 38 33 C31 36, 27 45, 21 49 C17 51, 13 48, 12 43 Z"
          fill="${p.silhouetteFill}" stroke="${p.silhouetteStroke}" stroke-width="2" stroke-linejoin="round" />
        <circle cx="83" cy="30.5" r="1.5" fill="${p.accentFill}" />
      `;
    case "condor":
      // Soaring Andean Condor with splayed wingtip primary feathers and white collar ruff
      return `
        <path d="M4 26 L18 22 L12 28 L25 27 L19 33 L38 33 C42 29, 45 25, 48 21 C51 25, 54 29, 58 33 L77 33 L71 27 L84 28 L78 22 L92 26 L75 41 C66 43, 58 43, 53 45 L58 61 L48 56 L38 61 L43 45 C38 43, 30 43, 21 41 Z"
          fill="${p.silhouetteFill}" stroke="${p.silhouetteStroke}" stroke-width="1.9" stroke-linejoin="round" />
        <!-- Iconic white neck collar ruff -->
        <ellipse cx="48" cy="28" rx="5.5" ry="2.6" fill="${p.accentFill}" />
      `;
    case "tucuquere":
      // Perched Great Horned Owl (Tucúquere) with distinctive ear tufts & glowing eyes
      return `
        <path d="M26 60 Q48 56 70 60" stroke="${p.silhouetteStroke}" stroke-width="2.4" stroke-linecap="round" opacity="0.7" />
        <path d="M36 57 L41 59 L45 56 L51 56 L55 59 L60 57 C62 49, 63 39, 59 31 C58 27, 57 22, 60 15 L53 19 C50 18, 46 18, 43 19 L36 15 C39 22, 38 27, 37 31 C33 39, 34 49, 36 57 Z"
          fill="${p.silhouetteFill}" stroke="${p.silhouetteStroke}" stroke-width="2" stroke-linejoin="round" />
        <circle cx="43.5" cy="25.5" r="2.4" fill="${p.accentFill}" />
        <circle cx="52.5" cy="25.5" r="2.4" fill="${p.accentFill}" />
        <polygon points="48,27.5 46,31 50,31" fill="${p.accentFill}" />
      `;
    case "zorro":
      // Alert Andean Culpeo Fox with tall pointed ears, slim muzzle & sweeping bushy tail
      return `
        <path d="M10 47 C13 38, 22 35, 32 39 C35 36, 40 33, 47 32 L45 57 L51 57 L52 45 C57 44, 62 44, 66 45 L68 57 L74 57 L72 41 C75 37, 77 33, 81 31 L91 31 L84 25 L82 17 L77 23 L74 17 L72 25 C66 27, 58 28, 47 32 C38 30, 26 29, 17 35 C12 39, 9 43, 10 47 Z"
          fill="${p.silhouetteFill}" stroke="${p.silhouetteStroke}" stroke-width="2" stroke-linejoin="round" />
        <path d="M12 45 C16 40, 21 38, 25 39" stroke="${p.accentFill}" stroke-width="2" stroke-linecap="round" opacity="0.85" />
        <circle cx="80.5" cy="27" r="1.4" fill="${p.accentFill}" />
      `;
    case "gato-colocolo":
      // Crouched stocky Gato Colo-Colo wild cat with rounded ears, striped flank & thick tail
      return `
        <path d="M14 48 C18 43, 25 41, 33 42 C37 36, 46 31, 58 31 C65 31, 70 30, 74 26 L77 21 L80 25 L84 22 L84 28 C87 30, 88 34, 85 37 L79 38 C76 42, 74 47, 75 56 L69 56 L68 46 C61 46, 52 46, 45 46 L42 56 L36 56 L38 45 C31 46, 23 51, 16 51 C13 51, 12 49, 14 48 Z"
          fill="${p.silhouetteFill}" stroke="${p.silhouetteStroke}" stroke-width="2" stroke-linejoin="round" />
        <!-- Characteristic Colo-Colo striped markings -->
        <path d="M46 35 L44 42 M54 34 L52 42 M62 34 L60 42" stroke="${p.accentFill}" stroke-width="1.8" stroke-linecap="round" opacity="0.82" />
        <circle cx="81" cy="31.5" r="1.5" fill="${p.accentFill}" />
      `;
    case "bagre":
      // Prehistoric Chilean Giant Catfish (Bagre Grande - Nematogenys inermis, living fossil) with long sensory barbels
      return `
        <!-- Long sensory whiskers / barbels -->
        <path d="M79 34 Q89 27 93 21 M81 37 Q91 37 94 42 M78 40 Q86 48 90 53"
          stroke="${p.accentFill}" stroke-width="2" stroke-linecap="round" fill="none" />
        <!-- Sinuous prehistoric catfish body & fins -->
        <path d="M11 37 C11 28, 17 24, 22 29 L29 32 C37 26, 45 21, 51 22 L49 27 C58 26, 70 28, 79 32 C84 34, 84 40, 79 42 C70 46, 57 47, 45 45 L41 51 L35 45 C29 44, 25 43, 22 45 C17 50, 11 46, 11 37 Z"
          fill="${p.silhouetteFill}" stroke="${p.silhouetteStroke}" stroke-width="2" stroke-linejoin="round" />
        <circle cx="74" cy="34.5" r="1.8" fill="${p.accentFill}" />
      `;
  }
}

export function buildBlurredFaunaMarkerHtml(
  treasureId: string,
  species: WildlifeSilhouetteType,
  isUnlocked: boolean,
  isSelected: boolean,
  inRange: boolean,
  mapTheme: MapTheme
): string {
  const isParchment = mapTheme === "parchment";
  const palette = getFaunaPalette(species, isParchment);
  const auraPx = isSelected ? 108 : inRange ? 100 : 90;
  const svgW = isSelected ? 78 : inRange ? 72 : 66;
  const svgH = Math.round(svgW * 0.72);
  const paths = getAnimalSvgPaths(species, palette);

  const activeRing = isSelected
    ? `<div style="position:absolute;width:68px;height:68px;border-radius:9999px;border:2px dashed ${isParchment ? "#8B1E1E" : palette.silhouetteStroke};box-shadow:0 0 18px ${palette.glowShadow};pointer-events:none;"></div>`
    : isUnlocked
      ? `<div style="position:absolute;width:60px;height:60px;border-radius:9999px;border:1.5px solid ${isParchment ? "rgba(44,30,22,0.55)" : "rgba(52,211,153,0.65)"};pointer-events:none;"></div>`
      : "";

  return `
    <div
      data-category-dot="Fauna Silvestre de Santiago"
      data-fauna-species="${species}"
      data-fauna-marker="${treasureId}"
      style="position:relative;width:${auraPx}px;height:${auraPx}px;display:flex;align-items:center;justify-content:center;"
    >
      <!-- Softly blurred natural habitat aura -->
      <div
        style="position:absolute;inset:0;border-radius:9999px;background:radial-gradient(circle, ${palette.mistInner} 0%, ${palette.mistOuter} 48%, rgba(0,0,0,0) 76%);filter:blur(8px);pointer-events:none;"
      ></div>
      ${activeRing}
      <svg
        data-testid="fauna-silhouette-${treasureId}"
        width="${svgW}"
        height="${svgH}"
        viewBox="0 0 96 68"
        fill="none"
        style="position:relative;z-index:2;opacity:0.9;filter:blur(1.1px) drop-shadow(0 0 9px ${palette.glowShadow});user-select:none;"
      >
        ${paths}
      </svg>
    </div>
  `;
}
