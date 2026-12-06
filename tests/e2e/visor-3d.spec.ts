import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { sinTelon, vigilarConsola } from "./utils";

/** Desviación típica de luminancia: una escena vacía o plana da casi 0. */
async function variacion(buf: Buffer) {
  const { channels } = await sharp(buf).greyscale().stats();
  return channels[0].stdev;
}

test.beforeEach(async ({ page }) => sinTelon(page));

test("la portada no descarga three ni el GLB", async ({ page }) => {
  const glb: string[] = [];
  page.on("request", (r) => r.url().includes("/modelos/") && glb.push(r.url()));
  await page.goto("/es");
  await page.waitForFunction(() => document.documentElement.dataset.animaciones === "listas");
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(1500);
  expect(glb).toHaveLength(0);
  // El único lienzo de la portada es el de la secuencia 2D (película), no un contexto WebGL.
  await expect(page.locator("canvas:not([data-pelicula-lienzo])")).toHaveCount(0);
});

test("visor de producto: el 3D llega tras interactuar, gira, no queda vacío y «Ver por dentro» muestra las capas", async ({ page }) => {
  const errores = vigilarConsola(page);
  const glb: string[] = [];
  page.on("request", (r) => r.url().includes("/modelos/") && glb.push(r.url()));
  await page.goto("/es/colchones/chingaza");
  const visor = page.getByTestId("visor");
  await expect(visor).toHaveAttribute("data-modo", "3d");
  expect(glb).toHaveLength(0);
  await visor.scrollIntoViewIfNeeded();
  // three se monta tras la primera interacción con la página (aquí, mover el puntero).
  await visor.hover();
  await expect(visor).toHaveAttribute("data-listo", "true", { timeout: 20_000 });
  expect(glb.length).toBeGreaterThan(0);
  await page.waitForTimeout(800);
  expect(await variacion(await visor.locator("canvas").screenshot()), "lienzo plano").toBeGreaterThan(8);

  const caja = (await visor.boundingBox())!;
  const cx = caja.x + caja.width / 2;
  const cy = caja.y + caja.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 200, cy, { steps: 10 });
  await page.mouse.up();
  await expect.poll(() => visor.getAttribute("data-rotacion")).not.toBeNull();

  const boton = page.getByTestId("ver-por-dentro");
  const capas = page.getByTestId("visor-capas");
  await boton.click();
  await expect(visor).toHaveAttribute("data-explotado", "true");
  await expect(boton).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => capas.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.95);
  await boton.click();
  await expect(visor).toHaveAttribute("data-explotado", "false");
  await expect.poll(() => capas.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeLessThan(0.05);
  // La firmeza elegida en el configurador llega al visor.
  await page.getByRole("radio", { name: "Firme" }).first().check();
  await expect(visor).toHaveAttribute("data-firmeza", "firme");
  expect(errores).toEqual([]);
});

test("el GLB servido pesa menos de 2 MB", async ({ request }) => {
  const r = await request.get("/modelos/colchon.glb");
  expect(r.ok()).toBe(true);
  expect((await r.body()).length).toBeLessThan(2 * 1024 * 1024);
});
