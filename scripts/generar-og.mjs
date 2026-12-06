// Genera las imágenes Open Graph (1200×630) con las fuentes reales del sitio.
// Requiere el sitio corriendo: npm run build && npx next start -p 3026
// Uso: node scripts/generar-og.mjs [http://localhost:3026]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";

const BASE = process.argv[2] ?? "http://localhost:3026";
const TEXTOS = {
  es: { titulo: "Dormir como <em>duerme</em> la montaña", pie: "Colchones de lana y látex hechos a mano · Bogotá" },
  en: { titulo: "Sleep the way the mountain <em>sleeps</em>", pie: "Handmade wool and latex mattresses · Bogotá" },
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
      <div style="position:fixed;inset:0;background:#1b211d url(${base}/img/hero-paramo.jpg) center 60%/cover;"></div>
      <div style="position:fixed;inset:0;background:linear-gradient(100deg,rgba(27,33,29,.92) 0%,rgba(27,33,29,.7) 48%,rgba(27,33,29,.15) 100%);"></div>
      <div style="position:fixed;inset:0;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;color:#f2efe7;font-family:var(--font-schibsted),sans-serif;">
        <div style="display:flex;align-items:center;gap:18px;color:#d9a93a;">
          <span style="width:52px;height:52px;display:block">${emblema}</span>
          <span style="font-family:var(--font-fraunces),serif;font-size:40px;color:#f2efe7;letter-spacing:-.01em">Páramo</span>
        </div>
        <h1 style="font-family:var(--font-fraunces),serif;font-weight:300;font-size:76px;line-height:1.02;letter-spacing:-.02em;max-width:760px;margin:0">${t.titulo}</h1>
        <p style="margin:0;font-size:22px;letter-spacing:.14em;text-transform:uppercase;color:#c8c5b6">${t.pie}</p>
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
