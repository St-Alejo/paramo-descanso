import { expect, test } from "@playwright/test";
import { rutasEN, rutasES } from "./utils";

// Estas pruebas leen HTML y archivos; no dependen del viewport.
test.beforeEach(({}, info) => test.skip(info.project.name !== "chromium-desktop", "solo en escritorio"));

test("título y descripción únicos por página e idioma, con OG y Twitter", async ({ request }) => {
  const titulos = new Set<string>();
  const descripciones = new Set<string>();
  for (const r of [...rutasES, ...rutasEN]) {
    const html = await (await request.get(r)).text();
    const titulo = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    expect(titulo, r).toBeTruthy();
    expect(desc, r).toBeTruthy();
    expect(titulos.has(titulo!), `título repetido en ${r}: ${titulo}`).toBe(false);
    titulos.add(titulo!);
    descripciones.add(desc!);
    expect(html, r).toMatch(/<meta property="og:image" content="https?:\/\/[^"]+\/og\/og-(es|en)\.jpg"/);
    expect(html, r).toContain('<meta property="og:image:width" content="1200"');
    expect(html, r).toContain('<meta name="twitter:card" content="summary_large_image"');
    expect(html, r).toMatch(/<link rel="canonical" href="[^"]+"/);
  }
  // Las descripciones pueden compartirse entre páginas legales, pero no ser todas iguales.
  expect(descripciones.size).toBeGreaterThan(titulos.size / 2);
});

test("las imágenes OG existen y miden 1200×630", async ({ request }) => {
  for (const lang of ["es", "en"]) {
    const r = await request.get(`/og/og-${lang}.jpg`);
    expect(r.ok()).toBe(true);
    const buf = await r.body();
    // Marcador SOF0/SOF2 de JPEG: alto y ancho en big-endian.
    let i = 2;
    let dims: [number, number] | null = null;
    while (i < buf.length) {
      const marcador = buf[i + 1];
      const largo = buf.readUInt16BE(i + 2);
      if (marcador >= 0xc0 && marcador <= 0xc2) {
        dims = [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
        break;
      }
      i += 2 + largo;
    }
    expect(dims).toEqual([1200, 630]);
  }
});

test("sitemap.xml lista ambas lenguas y las fichas", async ({ request }) => {
  const r = await request.get("/sitemap.xml");
  expect(r.ok()).toBe(true);
  const xml = await r.text();
  for (const ruta of ["/es", "/es/colchones/chingaza", "/es/showroom"]) expect(xml).toContain(`${ruta}</loc>`);
  for (const ruta of ["/en/mattresses/chingaza", "/en/workshop", "/en/faq"]) expect(xml).toMatch(new RegExp(`hreflang="en" href="[^"]+${ruta}"`));
  expect((xml.match(/<url>/g) ?? []).length).toBe(rutasES.length);
});

test("robots.txt válido apunta al sitemap", async ({ request }) => {
  const txt = await (await request.get("/robots.txt")).text();
  expect(txt).toMatch(/User-Agent: \*/i);
  expect(txt).toMatch(/Allow: \//);
  expect(txt).toMatch(/Sitemap: https?:\/\/\S+\/sitemap\.xml/);
});

test("manifest, favicon e iconos responden", async ({ page, request }) => {
  const m = await (await request.get("/manifest.webmanifest")).json();
  expect(m.icons.length).toBeGreaterThanOrEqual(2);
  for (const i of m.icons) expect((await request.get(i.src)).ok(), i.src).toBe(true);
  for (const r of ["/favicon.ico", "/icon.svg", "/apple-icon.png"]) expect((await request.get(r)).ok(), r).toBe(true);
  await page.goto("/es");
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
});
