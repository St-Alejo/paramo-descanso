// Falla si algún asset supera su presupuesto (PLAN §4 y §6).
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const KB = 1024;
const reglas = [
  { ruta: "public/modelos/colchon.glb", max: 1200 * KB },
  { ruta: "public/modelos/colchon-lod.glb", max: 350 * KB },
  ...readdirSync("public/img")
    .filter((f) => /\.(jpe?g|png|webp|avif)$/.test(f))
    // Fuentes de next/image: el navegador recibe variantes AVIF/WebP redimensionadas, no estos archivos.
    .map((f) => ({ ruta: join("public/img", f), max: (f === "grano.png" ? 40 : 600) * KB })),
];

let fallos = 0;
for (const { ruta, max } of reglas) {
  const tam = statSync(ruta).size;
  const ok = tam <= max;
  if (!ok) fallos++;
  console.log(`${ok ? "ok   " : "EXCEDE"} ${ruta.padEnd(42)} ${(tam / KB).toFixed(0).padStart(5)} KB / ${max / KB} KB`);
}
if (fallos) {
  console.error(`\n${fallos} asset(s) por encima del presupuesto`);
  process.exit(1);
}
