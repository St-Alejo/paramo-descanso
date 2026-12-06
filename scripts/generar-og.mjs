// Genera las imágenes Open Graph (1200×630) con las fuentes reales del sitio.
// Requiere el sitio corriendo: npm run build && npx next start -p 3026
// Uso: node scripts/generar-og.mjs [http://localhost:3026]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";

const BASE = process.argv[2] ?? "http://localhost:3026";
const TEXTOS = {
  es: { titulo: "Duerme como la <em>montaña</em>", pie: "Colchones de lana y látex hechos a mano en Bogotá" },
  en: { titulo: "Sleep like the <em>mountain</em>", pie: "Handmade wool and latex mattresses from Bogotá" },
};

mkdirSync("public/og", { recursive: true });
const navegador = await chromium.launch({ channel: "chrome" });
for (const [lang, t] of Object.entries(TEXTOS)) {
  const page = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  // Sin telón de entrada: la composición sustituye el body cuando la página ya está quieta.
  await page.addInitScript(() => sessionStorage.setItem("paramo-telon", "1"));
  await page.goto(`${BASE}/${lang}?estatico=1`);
  await page.waitForLoadState("networkidle");
  await page.evaluate(({ t, base }) => {
    const emblema = document.querySelector("header svg")?.outerHTML ?? "";
    document.documentElement.className += " og";
    document.body.innerHTML = `
      <div style="position:fixed;inset:0;background:#2b2119 url(${base}/img/v2/hero-dormitorio.webp) 60% 60%/cover;"></div>
      <div style="position:fixed;inset:0;background:linear-gradient(100deg,rgba(43,33,25,.9) 0%,rgba(43,33,25,.62) 46%,rgba(43,33,25,.05) 100%);"></div>
      <div style="position:fixed;inset:0;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;color:#ece5d8;font-family:var(--font-schibsted),sans-serif;">
        <div style="display:flex;align-items:center;gap:18px;color:#d9a93a;">
          <span style="width:52px;height:52px;display:block">${emblema}</span>
          <span style="font-family:var(--font-fraunces),serif;font-size:40px;color:#ece5d8;letter-spacing:-.01em">Páramo</span>
        </div>
        <h1 style="font-family:var(--font-fraunces),serif;font-weight:300;font-size:76px;line-height:1.02;letter-spacing:-.02em;max-width:760px;margin:0">${t.titulo}</h1>
        <p style="margin:0;font-size:26px;color:#cbbda6">${t.pie}</p>
      </div>`;
    document.querySelectorAll("em").forEach((e) => (e.style.cssText = "font-style:italic;color:#d9a93a"));
    document.querySelectorAll("span svg").forEach((s) => s.setAttribute("style", "width:100%;height:100%"));
  }, { t, base: BASE });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  const buf = await page.screenshot({ type: "png" });
  await sharp(buf).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/og/og-${lang}.jpg`);
  await page.close();
}
await navegador.close();
console.log("OG generadas en public/og/.");
