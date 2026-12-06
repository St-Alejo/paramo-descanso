import { expect, test } from "@playwright/test";
import { rutasEN, rutasES, sinTelon, vigilarConsola } from "./utils";

test.beforeEach(async ({ page }) => sinTelon(page));

test("/ redirige según el idioma del navegador", async ({ page, browser }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/es$/);
  const ctx = await browser.newContext({ locale: "en-US", extraHTTPHeaders: { "Accept-Language": "en-US,en;q=0.9" } });
  const p2 = await ctx.newPage();
  await p2.goto("/");
  await expect(p2).toHaveURL(/\/en$/);
  await ctx.close();
});

for (const [lang, rutas] of [["es", rutasES], ["en", rutasEN]] as const) {
  test(`todas las rutas ${lang} responden 200 con lang y un único h1`, async ({ page }) => {
    for (const r of rutas) {
      const res = await page.goto(r);
      expect(res?.status(), r).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1"), r).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
    }
  });
}

test("404 personalizada", async ({ page }) => {
  const res = await page.goto("/es/no-existe");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("niebla");
  const res2 = await page.goto("/de");
  expect(res2?.status()).toBe(404);
});

test("el inicio carga sin errores de consola", async ({ page }) => {
  const errores = vigilarConsola(page);
  await page.goto("/es", { waitUntil: "networkidle" });
  const alto = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < alto; y += 700) {
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(50);
  }
  await page.waitForTimeout(500);
  expect(errores).toEqual([]);
});
