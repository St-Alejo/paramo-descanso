// Recorta Fraunces (OFL, Google Fonts) a lo que usa el sitio: Latin-1 + tipografía española
// y el eje de peso 300–420 (los titulares usan 300–380). Fija SOFT en 100 (el valor del sitio)
// y mantiene opsz y WONK: 143 KB en lugar de 264 KB.
// Origen: github.com/google/fonts/tree/main/ofl/fraunces → assets/fuentes/Fraunces{,-Italic}-VF.ttf
// Uso: node scripts/subset-fuentes.mjs  → app/fuentes/*.woff2
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import subsetFont from "subset-font";

const latin1 = Array.from({ length: 0xff - 0x20 + 1 }, (_, i) => String.fromCharCode(0x20 + i)).join("");
const extra = "‘’‚“”„–—…•·€™ŒœŠšŸŽž†‡‰‹›";
const texto = latin1 + extra;

mkdirSync("app/fuentes", { recursive: true });
for (const [origen, destino] of [
  ["assets/fuentes/Fraunces-VF.ttf", "app/fuentes/fraunces.woff2"],
  ["assets/fuentes/Fraunces-Italic-VF.ttf", "app/fuentes/fraunces-italic.woff2"],
]) {
  const buf = await subsetFont(readFileSync(origen), texto, {
    targetFormat: "woff2",
    variationAxes: { SOFT: 100, wght: { min: 300, max: 420, default: 400 } },
  });
  writeFileSync(destino, buf);
  console.log(destino, Math.round(buf.length / 1024), "KB");
}
