import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Crónicas y Misterios de Santiago",
    short_name: "Misterios Stgo",
    description:
      "Explora Santiago en tiempo real por GPS, descubre hitos históricos, leyendas urbanas, fauna nativa y colecciona cartas en tu Grimorio.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#1C140D",
    theme_color: "#2C1E16",
    lang: "es-CL",
    dir: "ltr",
    categories: ["games", "education", "travel"],
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
