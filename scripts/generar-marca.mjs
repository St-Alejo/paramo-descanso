// Genera los iconos de la marca (favicon, icon.svg, apple-icon, iconos del manifest)
// a partir de la roseta de frailejón. Uso: node scripts/generar-marca.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const TURBA = "#1b211d";
const FRAILEJON = "#d9a93a";

// Misma geometría que components/ui/Emblema.tsx.
const hoja = (largo, ancho, base) =>
  `M0,${-base} C${ancho},${-base - largo * 0.3} ${ancho * 0.8},${-base - largo * 0.75} 0,${-base - largo} C${-ancho * 0.8},${-base - largo * 0.75} ${-ancho},${-base - largo * 0.3} 0,${-base}`;
const paths = [
  ...Array.from({ length: 12 }, (_, i) => [hoja(34, 9, 10), i * 30]),
  ...Array.from({ length: 8 }, (_, i) => [hoja(18, 6, 5), i * 45 + 22.5]),
];

/** Emblema sobre fondo turba. `trazo` en unidades del viewBox (100); `margen` deja aire para máscaras. */
function svg({ trazo, radio = 22, margen = 0, simple = false }) {
  const escala = (100 - margen * 2) / 100;
  const hojas = (simple ? paths.filter((_, i) => i < 12) : paths)
    .map(([d, r]) => `<path d="${d}" transform="rotate(${r})"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100">
<rect x="-50" y="-50" width="100" height="100" rx="${radio}" fill="${TURBA}"/>
<g transform="scale(${escala})" fill="none" stroke="${FRAILEJON}" stroke-width="${trazo}" stroke-linecap="round" stroke-linejoin="round">${hojas}<circle r="4"/></g>
</svg>`;
}

const png = (s, n) => sharp(Buffer.from(s)).resize(n, n).png({ compressionLevel: 9 }).toBuffer();

/** ICO con imágenes PNG embebidas (válido en todos los navegadores actuales). */
function ico(imagenes) {
  const cab = Buffer.alloc(6 + 16 * imagenes.length);
  cab.writeUInt16LE(0, 0);
  cab.writeUInt16LE(1, 2);
  cab.writeUInt16LE(imagenes.length, 4);
  let offset = cab.length;
  imagenes.forEach(({ n, buf }, i) => {
    const o = 6 + 16 * i;
    cab.writeUInt8(n >= 256 ? 0 : n, o);
    cab.writeUInt8(n >= 256 ? 0 : n, o + 1);
    cab.writeUInt16LE(1, o + 4);
    cab.writeUInt16LE(32, o + 6);
    cab.writeUInt32LE(buf.length, o + 8);
    cab.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([cab, ...imagenes.map((x) => x.buf)]);
}

mkdirSync("public/icons", { recursive: true });
writeFileSync("app/icon.svg", svg({ trazo: 3.2 }));
// En 16/32 px la roseta completa se empasta: solo las 12 hojas exteriores y trazo grueso.
const peq = svg({ trazo: 6, simple: true, margen: 4 });
writeFileSync("app/favicon.ico", ico([
  { n: 16, buf: await png(peq, 16) },
  { n: 32, buf: await png(peq, 32) },
  { n: 48, buf: await png(svg({ trazo: 4.5, simple: true }), 48) },
]));
writeFileSync("app/apple-icon.png", await png(svg({ trazo: 2.6, radio: 0, margen: 8 }), 180));
writeFileSync("public/icons/icon-192.png", await png(svg({ trazo: 2.6 }), 192));
writeFileSync("public/icons/icon-512.png", await png(svg({ trazo: 2 }), 512));
// Máscara: zona segura del 80 %, sin esquinas redondeadas.
writeFileSync("public/icons/icon-maskable-512.png", await png(svg({ trazo: 2, radio: 0, margen: 14 }), 512));
console.log("Iconos generados.");
