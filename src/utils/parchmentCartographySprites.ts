import type * as maplibregl from "maplibre-gl";

/**
 * Generates crisp 1899 Red Dead Redemption 2-style cartographic illustrations
 * (engraved mountains, hills, tileable forest woodlands, and church/cathedral crosses)
 * onto offscreen canvases and registers them into MapLibre GL for the Parchment theme.
 */

function createCanvasImageData(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): { width: number; height: number; data: Uint8Array } {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return { width, height, data: new Uint8Array(width * height * 4) };
  }
  ctx.clearRect(0, 0, width, height);
  draw(ctx, width, height);
  const imgData = ctx.getImageData(0, 0, width, height);
  return {
    width,
    height,
    data: new Uint8Array(imgData.data.buffer),
  };
}

/** Draw a classic 19th-century hachured mountain peak (lit left slope, hatched right slope) */
function drawEngravedPeak(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  halfW: number,
  height: number,
  inkColor = "#3B2414",
  lightFill = "rgba(236, 213, 166, 0.78)",
  shadowFill = "rgba(116, 82, 46, 0.34)"
) {
  const peakY = baseY - height;
  const ridgeMidX = cx + halfW * 0.08;
  const ridgeMidY = baseY - height * 0.42;

  // Lit left slope
  ctx.beginPath();
  ctx.moveTo(cx - halfW, baseY);
  ctx.quadraticCurveTo(cx - halfW * 0.42, baseY - height * 0.48, cx, peakY);
  ctx.lineTo(ridgeMidX, ridgeMidY);
  ctx.lineTo(cx - halfW * 0.14, baseY);
  ctx.closePath();
  ctx.fillStyle = lightFill;
  ctx.fill();

  // Shaded right slope
  ctx.beginPath();
  ctx.moveTo(cx, peakY);
  ctx.quadraticCurveTo(cx + halfW * 0.45, baseY - height * 0.46, cx + halfW, baseY);
  ctx.lineTo(cx - halfW * 0.14, baseY);
  ctx.lineTo(ridgeMidX, ridgeMidY);
  ctx.closePath();
  ctx.fillStyle = shadowFill;
  ctx.fill();

  // Engraved hachure shading strokes on right face
  ctx.save();
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = 1.3;
  ctx.lineCap = "round";
  ctx.globalAlpha = 0.72;
  const hatches = 6;
  for (let i = 1; i <= hatches; i++) {
    const t = i / (hatches + 1);
    const sx = cx + (ridgeMidX - cx) * t * 1.1;
    const sy = peakY + height * t * 0.88;
    const ex = cx + halfW * (0.28 + t * 0.68);
    const ey = Math.min(baseY - 1, sy + height * 0.24);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }
  ctx.restore();

  // Main mountain ink silhouette & central ridge line
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = 2.1;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - halfW, baseY);
  ctx.quadraticCurveTo(cx - halfW * 0.42, baseY - height * 0.48, cx, peakY);
  ctx.quadraticCurveTo(cx + halfW * 0.45, baseY - height * 0.46, cx + halfW, baseY);
  ctx.stroke();

  // Central jagged ridge crest
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx, peakY);
  ctx.lineTo(ridgeMidX, ridgeMidY);
  ctx.lineTo(cx - halfW * 0.12, baseY - 2);
  ctx.stroke();

  // Subtle base contour underline
  ctx.globalAlpha = 0.48;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx - halfW * 1.06, baseY + 1);
  ctx.quadraticCurveTo(cx, baseY + 4, cx + halfW * 1.06, baseY + 1);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

/** Draw a tiny hand-engraved 19th-century cartographic tree (deciduous or pine) */
function drawEngravedTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  isPine: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Subtle ground shadow tick
  ctx.strokeStyle = "rgba(59, 43, 24, 0.42)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-4, 5);
  ctx.lineTo(5.5, 5);
  ctx.stroke();

  if (isPine) {
    // Classic 1899 fir / Araucaria / conifer silhouette
    ctx.fillStyle = "rgba(104, 108, 62, 0.48)";
    ctx.strokeStyle = "#3E351B";
    ctx.lineWidth = 1.4;
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(5.5, -2.5);
    ctx.lineTo(2.4, -2.5);
    ctx.lineTo(6.5, 3);
    ctx.lineTo(-6.5, 3);
    ctx.lineTo(-2.4, -2.5);
    ctx.lineTo(-5.5, -2.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Trunk
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(0, 6);
    ctx.stroke();
  } else {
    // Classic rounded engraved oak/boldo tree canopy
    ctx.fillStyle = "rgba(116, 114, 64, 0.45)";
    ctx.strokeStyle = "#3F351C";
    ctx.lineWidth = 1.4;

    ctx.beginPath();
    ctx.arc(-2.5, -2.5, 4.2, 0, Math.PI * 2);
    ctx.arc(2.8, -2.2, 3.8, 0, Math.PI * 2);
    ctx.arc(0, -5.8, 4.4, 0, Math.PI * 2);
    ctx.fill();

    // Hand-drawn leafy outer contour
    ctx.beginPath();
    ctx.arc(-2.6, -2.4, 4.2, Math.PI * 0.55, Math.PI * 1.65);
    ctx.arc(0, -5.8, 4.4, Math.PI * 1.1, Math.PI * 1.9);
    ctx.arc(2.8, -2.2, 3.8, Math.PI * 1.4, Math.PI * 0.45);
    ctx.stroke();

    // Right-side canopy shading hatch
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(1.5, -5);
    ctx.lineTo(4.2, -2);
    ctx.moveTo(0.8, -2.5);
    ctx.lineTo(3.8, 0.2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Trunk
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.lineTo(0, 5.5);
    ctx.stroke();
  }

  ctx.restore();
}

export function registerParchmentCartographySprites(map: maplibregl.Map): void {
  // 1. Engraved Mountain Range / Cordillera Peak (triple peak RDR2 drawing)
  if (!map.hasImage("rdr2-mountain-peak")) {
    const img = createCanvasImageData(128, 84, (ctx) => {
      // Back flanking peaks
      drawEngravedPeak(ctx, 36, 68, 28, 34, "#4A311D");
      drawEngravedPeak(ctx, 94, 68, 26, 30, "#4A311D");
      // Hero center Andean peak
      drawEngravedPeak(ctx, 64, 72, 38, 54, "#2F1D10");
    });
    map.addImage("rdr2-mountain-peak", img, { pixelRatio: 2 });
  }

  // 2. Engraved Hill / Cerro Isla (gentler double mound for urban hills)
  if (!map.hasImage("rdr2-hill-mound")) {
    const img = createCanvasImageData(96, 64, (ctx) => {
      drawEngravedPeak(ctx, 34, 52, 22, 22, "#543922");
      drawEngravedPeak(ctx, 60, 54, 28, 30, "#3A2414");
    });
    map.addImage("rdr2-hill-mound", img, { pixelRatio: 2 });
  }

  // 3. Tileable Engraved Woodland / Forest Fill Pattern (for all real parks & woods)
  if (!map.hasImage("rdr2-forest-pattern")) {
    const img = createCanvasImageData(128, 128, (ctx, w, h) => {
      // Soft antique olive-ochre woodland wash
      ctx.fillStyle = "rgba(156, 146, 88, 0.24)";
      ctx.fillRect(0, 0, w, h);

      // Well-spaced hand-engraved trees in natural cluster rhythm
      const trees: Array<[number, number, number, boolean]> = [
        [20, 24, 1.05, false],
        [34, 30, 0.9, true],
        [78, 22, 1.0, true],
        [94, 28, 0.95, false],
        [52, 58, 1.1, false],
        [66, 64, 0.92, true],
        [18, 84, 0.96, true],
        [106, 76, 1.02, false],
        [44, 108, 0.95, false],
        [88, 110, 1.05, true],
      ];
      for (const [tx, ty, sc, pine] of trees) {
        drawEngravedTree(ctx, tx, ty, sc, pine);
      }
    });
    map.addImage("rdr2-forest-pattern", img, { pixelRatio: 2 });
  }

  // 4. Standalone Engraved Forest Cluster (for major nature reserves / bosques)
  if (!map.hasImage("rdr2-forest-cluster")) {
    const img = createCanvasImageData(96, 72, (ctx) => {
      drawEngravedTree(ctx, 26, 42, 1.25, true);
      drawEngravedTree(ctx, 48, 34, 1.4, false);
      drawEngravedTree(ctx, 70, 44, 1.2, true);
      drawEngravedTree(ctx, 38, 52, 1.15, false);
      drawEngravedTree(ctx, 60, 54, 1.15, false);
    });
    map.addImage("rdr2-forest-cluster", img, { pixelRatio: 2 });
  }

  // 5. Engraved Cartographic Church / Parish Cross (classic 19th-century topo symbol)
  if (!map.hasImage("rdr2-church-cross")) {
    const img = createCanvasImageData(64, 72, (ctx) => {
      const cx = 32;
      // Soft aged parchment halo behind symbol for crisp readability over streets
      ctx.fillStyle = "rgba(244, 232, 209, 0.88)";
      ctx.beginPath();
      ctx.arc(cx, 38, 21, 0, Math.PI * 2);
      ctx.fill();

      // Engraved solid sepia chapel dome/base + tall Latin cross on top
      ctx.strokeStyle = "#2C1E16";
      ctx.fillStyle = "#2C1E16";
      ctx.lineWidth = 3.6;
      ctx.lineCap = "round";

      // Cross vertical stem
      ctx.beginPath();
      ctx.moveTo(cx, 12);
      ctx.lineTo(cx, 44);
      ctx.stroke();

      // Cross horizontal crossbar
      ctx.beginPath();
      ctx.moveTo(cx - 11, 23);
      ctx.lineTo(cx + 11, 23);
      ctx.stroke();

      // Traditional 1899 cartographic chapel circle base
      ctx.beginPath();
      ctx.arc(cx, 47, 7.5, 0, Math.PI * 2);
      ctx.fill();

      // Crisp cream center dot inside base
      ctx.fillStyle = "#F4E8D1";
      ctx.beginPath();
      ctx.arc(cx, 47, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });
    map.addImage("rdr2-church-cross", img, { pixelRatio: 2 });
  }

  // 6. Engraved Ornate Cathedral / Basilica Cross (double-barred / crimson-sepia accent)
  if (!map.hasImage("rdr2-cathedral-cross")) {
    const img = createCanvasImageData(80, 88, (ctx) => {
      const cx = 40;
      // Warm parchment halo medallion
      ctx.fillStyle = "rgba(246, 234, 208, 0.92)";
      ctx.beginPath();
      ctx.arc(cx, 44, 28, 0, Math.PI * 2);
      ctx.fill();

      // Subtle engraved ring around cathedral emblem
      ctx.strokeStyle = "rgba(139, 30, 30, 0.62)";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([3, 2.5]);
      ctx.beginPath();
      ctx.arc(cx, 44, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Grand patriarchal/cathedral cross in deep rust-crimson & dark sepia ink
      ctx.strokeStyle = "#24140B";
      ctx.lineWidth = 4.4;
      ctx.lineCap = "round";

      // Main vertical beam
      ctx.beginPath();
      ctx.moveTo(cx, 14);
      ctx.lineTo(cx, 54);
      ctx.stroke();

      // Upper shorter crossbar
      ctx.beginPath();
      ctx.moveTo(cx - 9, 23);
      ctx.lineTo(cx + 9, 23);
      ctx.stroke();

      // Main wider crossbar
      ctx.beginPath();
      ctx.moveTo(cx - 14.5, 34);
      ctx.lineTo(cx + 14.5, 34);
      ctx.stroke();

      // Crimson-rust inner highlight on cross
      ctx.strokeStyle = "#8B1E1E";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx, 15.5);
      ctx.lineTo(cx, 52);
      ctx.moveTo(cx - 7.5, 23);
      ctx.lineTo(cx + 7.5, 23);
      ctx.moveTo(cx - 13, 34);
      ctx.lineTo(cx + 13, 34);
      ctx.stroke();

      // Cathedral stone base pedestal
      ctx.fillStyle = "#24140B";
      ctx.beginPath();
      ctx.arc(cx, 57, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F4E8D1";
      ctx.beginPath();
      ctx.arc(cx, 57, 3.6, 0, Math.PI * 2);
      ctx.fill();
    });
    map.addImage("rdr2-cathedral-cross", img, { pixelRatio: 2 });
  }
}

/** Curated regional Andean peaks, coastal ranges & cerros islas around Santiago for 1899 map drawing richness */
export function buildParchmentMountainsGeoJson() {
  const features: Array<{
    name: string;
    lng: number;
    lat: number;
    kind: "peak" | "hill";
  }> = [
    // Cordillera de los Andes (Eastern Spine)
    { name: "Cerro El Plomo", lng: -70.2125, lat: -33.2325, kind: "peak" },
    { name: "Cerro La Paloma", lng: -70.268, lat: -33.152, kind: "peak" },
    { name: "Cerro Provincia", lng: -70.435, lat: -33.428, kind: "peak" },
    { name: "Cerro San Ramón", lng: -70.448, lat: -33.495, kind: "peak" },
    { name: "Cerro Punta de Damas", lng: -70.41, lat: -33.56, kind: "peak" },
    { name: "Volcán Tupungato", lng: -69.769, lat: -33.356, kind: "peak" },
    { name: "Volcán San José", lng: -69.897, lat: -33.782, kind: "peak" },
    { name: "Cerro Mesón Alto", lng: -70.065, lat: -33.635, kind: "peak" },
    { name: "Cerro Marmolejo", lng: -69.877, lat: -33.733, kind: "peak" },
    { name: "Cerro Pochoco", lng: -70.462, lat: -33.346, kind: "peak" },
    { name: "Cordón de Chacabuco", lng: -70.71, lat: -32.97, kind: "peak" },
    { name: "Cerro Aconcagua Sur", lng: -70.18, lat: -32.92, kind: "peak" },
    { name: "Sierra de Ramón Sur", lng: -70.42, lat: -33.72, kind: "peak" },
    { name: "Altos de Cantillana", lng: -70.968, lat: -33.972, kind: "peak" },
    // Cordillera de la Costa (Western Spine)
    { name: "Cerro El Roble", lng: -71.014, lat: -32.976, kind: "peak" },
    { name: "Cerro La Campana", lng: -71.119, lat: -32.954, kind: "peak" },
    { name: "Cerro Vizcachas", lng: -71.03, lat: -33.09, kind: "peak" },
    { name: "Cuesta Lo Prado", lng: -70.94, lat: -33.47, kind: "peak" },
    { name: "Cuesta Barriga", lng: -70.95, lat: -33.57, kind: "peak" },
    { name: "Cordón de Melipilla", lng: -71.18, lat: -33.62, kind: "peak" },
    // Cerros Islas of Santiago
    { name: "Cerro Manquehue", lng: -70.579, lat: -33.351, kind: "peak" },
    { name: "Cerro San Cristóbal", lng: -70.6333, lat: -33.4253, kind: "hill" },
    { name: "Cerro Santa Lucía", lng: -70.6438, lat: -33.4402, kind: "hill" },
    { name: "Cerro Renca", lng: -70.7085, lat: -33.3945, kind: "hill" },
    { name: "Cerro Blanco", lng: -70.6462, lat: -33.4188, kind: "hill" },
    { name: "Cerro Chena", lng: -70.7425, lat: -33.6062, kind: "hill" },
    { name: "Cerro Calán", lng: -70.5364, lat: -33.3961, kind: "hill" },
    { name: "Cerro Lonquén", lng: -70.858, lat: -33.668, kind: "hill" },
  ];

  return {
    type: "FeatureCollection" as const,
    features: features.map((f) => ({
      type: "Feature" as const,
      properties: { name: f.name, kind: f.kind },
      geometry: { type: "Point" as const, coordinates: [f.lng, f.lat] },
    })),
  };
}

/** Curated major woodlands & nature parks around Santiago for mid-zoom forest clusters */
export function buildParchmentForestsGeoJson() {
  const woods: Array<{ name: string; lng: number; lat: number }> = [
    { name: "Parque Metropolitano", lng: -70.625, lat: -33.419 },
    { name: "Parque Quinta Normal", lng: -70.6825, lat: -33.4418 },
    { name: "Parque O'Higgins", lng: -70.6602, lat: -33.4648 },
    { name: "Parque Forestal", lng: -70.6415, lat: -33.4352 },
    { name: "Parque Bicentenario", lng: -70.6012, lat: -33.4014 },
    { name: "Quebrada de Macul", lng: -70.506, lat: -33.497 },
    { name: "Parque Mahuida", lng: -70.514, lat: -33.452 },
    { name: "Parque Aguas de Ramón", lng: -70.512, lat: -33.434 },
    { name: "Santuario Yerba Loca", lng: -70.338, lat: -33.318 },
    { name: "Parque Nacional Río Clarillo", lng: -70.485, lat: -33.745 },
    { name: "Reserva Altos de Cantillana", lng: -70.935, lat: -33.89 },
    { name: "Parque La Campana", lng: -71.08, lat: -32.945 },
    { name: "Bosque de Peñuelas", lng: -71.505, lat: -33.175 },
    { name: "Bosque de Pirque", lng: -70.57, lat: -33.675 },
  ];

  return {
    type: "FeatureCollection" as const,
    features: woods.map((w) => ({
      type: "Feature" as const,
      properties: { name: w.name },
      geometry: { type: "Point" as const, coordinates: [w.lng, w.lat] },
    })),
  };
}

/** Curated Cathedrals, Basilicas & Historic Parishes of Santiago so crosses appear prominently */
export function buildParchmentCathedralsGeoJson() {
  const temples: Array<{
    name: string;
    lng: number;
    lat: number;
    kind: "cathedral" | "church";
  }> = [
    { name: "Catedral Metropolitana", lng: -70.6515, lat: -33.4378, kind: "cathedral" },
    { name: "Templo Votivo de Maipú", lng: -70.7647, lat: -33.5108, kind: "cathedral" },
    { name: "Basílica de la Merced", lng: -70.6461, lat: -33.4389, kind: "cathedral" },
    { name: "Basílica del Salvador", lng: -70.6626, lat: -33.4418, kind: "cathedral" },
    { name: "Basílica de Lourdes", lng: -70.6868, lat: -33.4383, kind: "cathedral" },
    { name: "Basílica Corazón de María", lng: -70.6545, lat: -33.4573, kind: "cathedral" },
    { name: "Iglesia de San Francisco", lng: -70.6481, lat: -33.4437, kind: "cathedral" },
    { name: "Iglesia de los Sacramentinos", lng: -70.6524, lat: -33.4496, kind: "cathedral" },
    { name: "Catedral de San Bernardo", lng: -70.7042, lat: -33.5924, kind: "cathedral" },
    { name: "Catedral Castrense", lng: -70.6075, lat: -33.4216, kind: "cathedral" },
    { name: "Iglesia Santo Domingo", lng: -70.6518, lat: -33.4351, kind: "church" },
    { name: "Iglesia San Agustín", lng: -70.6477, lat: -33.4408, kind: "church" },
    { name: "Parroquia La Veracruz", lng: -70.6414, lat: -33.4387, kind: "church" },
    { name: "Parroquia San Lázaro", lng: -70.6634, lat: -33.4486, kind: "church" },
    { name: "Iglesia Recoleta Franciscana", lng: -70.6484, lat: -33.4316, kind: "church" },
    { name: "Iglesia Recoleta Dominica", lng: -70.6461, lat: -33.4264, kind: "church" },
    { name: "Iglesia San Vicente de Paul", lng: -70.6414, lat: -33.4451, kind: "church" },
    { name: "Parroquia Santa Ana", lng: -70.6606, lat: -33.4384, kind: "church" },
    { name: "Parroquia San Saturnino", lng: -70.6746, lat: -33.4409, kind: "church" },
    { name: "Iglesia La Estampa", lng: -70.6531, lat: -33.4226, kind: "church" },
    { name: "Parroquia Divina Providencia", lng: -70.6197, lat: -33.4274, kind: "church" },
    { name: "Parroquia San Ramón", lng: -70.6079, lat: -33.4293, kind: "church" },
    { name: "Parroquia El Bosque", lng: -70.5985, lat: -33.4184, kind: "church" },
    { name: "Parroquia San Pedro Las Condes", lng: -70.5484, lat: -33.4048, kind: "church" },
    { name: "Parroquia Nuestra Señora de la Victoria", lng: -70.5968, lat: -33.4539, kind: "church" },
    { name: "Parroquia Santa Rosa de Lo Barnechea", lng: -70.5174, lat: -33.3502, kind: "church" },
    { name: "Parroquia Nuestra Señora de las Mercedes", lng: -70.5762, lat: -33.6114, kind: "church" },
    { name: "Parroquia San Antonio de Padua", lng: -70.6468, lat: -33.4521, kind: "church" },
  ];

  return {
    type: "FeatureCollection" as const,
    features: temples.map((t) => ({
      type: "Feature" as const,
      properties: { name: t.name, kind: t.kind },
      geometry: { type: "Point" as const, coordinates: [t.lng, t.lat] },
    })),
  };
}
