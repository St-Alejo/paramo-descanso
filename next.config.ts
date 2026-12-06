import type { NextConfig } from "next";

// Rutas en inglés: las carpetas físicas usan el segmento en español y se reescriben.
const enRewrites: Array<[string, string]> = [
  ["mattresses", "colchones"],
  ["materials", "materiales"],
  ["workshop", "taller"],
  ["faq", "preguntas"],
  ["warranty", "garantia"],
  ["privacy", "privacidad"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2400],
    imageSizes: [96, 160, 256, 384],
    qualities: [60, 70, 75],
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return enRewrites.flatMap(([en, es]) => [
      { source: `/en/${en}`, destination: `/en/${es}` },
      { source: `/en/${en}/:slug`, destination: `/en/${es}/:slug` },
    ]);
  },
  async redirects() {
    // Si alguien llega a la ruta "física" en inglés, se le lleva a la canónica.
    return enRewrites
      .filter(([en, es]) => en !== es)
      .flatMap(([en, es]) => [
        { source: `/en/${es}`, destination: `/en/${en}`, permanent: true },
        { source: `/en/${es}/:slug`, destination: `/en/${en}/:slug`, permanent: true },
      ]);
  },
  async headers() {
    return [
      {
        source: "/modelos/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
