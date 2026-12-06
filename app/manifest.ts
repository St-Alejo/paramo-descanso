import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Páramo — casa de descanso",
    short_name: "Páramo",
    description: "Colchones de lana y látex hechos a mano en Bogotá.",
    start_url: "/es",
    display: "standalone",
    background_color: "#f2efe7",
    theme_color: "#1b211d",
    lang: "es",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
